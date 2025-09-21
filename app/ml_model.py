from pathlib import Path
import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
import joblib

def project_root() -> Path:
    return Path(__file__).resolve().parents[1]

def model_path() -> Path:
    return project_root() / "models" / "random_forest.pkl"

def train_random_forest(arrest_csv_path: Path = None, save_path: Path = None, n_estimators: int = 200, random_state: int = 42):
    if arrest_csv_path is None:
        arrest_csv_path = project_root() / "data" / "arrest_records.csv"
    if save_path is None:
        save_path = model_path()

    df = pd.read_csv(arrest_csv_path)
    # Keep relevant cols and drop NA rows
    df = df[['age', 'sex', 'county', 'crime']].dropna()
    # Convert age to numeric
    df['age'] = pd.to_numeric(df['age'], errors='coerce')
    df = df.dropna(subset=['age'])

    X = df[['age', 'sex', 'county']].copy()
    y = df['crime'].copy()

    le_sex = LabelEncoder()
    X['sex'] = le_sex.fit_transform(X['sex'].astype(str))

    le_county = LabelEncoder()
    X['county'] = le_county.fit_transform(X['county'].astype(str))

    le_crime = LabelEncoder()
    y_enc = le_crime.fit_transform(y.astype(str))

    clf = RandomForestClassifier(n_estimators=n_estimators, random_state=random_state)
    clf.fit(X, y_enc)

    bundle = {
        "model": clf,
        "le_sex": le_sex,
        "le_county": le_county,
        "le_crime": le_crime
    }

    save_path.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(bundle, save_path)
    return bundle

def load_model(path: Path = None):
    if path is None:
        path = model_path()
    return joblib.load(path)

def _normalize_gender_for_encoder(input_gender: str, le_sex: LabelEncoder):
    # M/F
    g = input_gender
    if g in le_sex.classes_:
        return g
    # common mappings
    map_try = {
        'm': 'M',
        'f': 'F',
        'male': 'Male',
        'female': 'Female',
    }
    low = g.lower()
    if low in map_try and map_try[low] in le_sex.classes_:
        return map_try[low]
    # Try case-insensitive match
    for cls in le_sex.classes_:
        if cls.lower() == low:
            return cls
    return None

def predict_crime(bundle, age: int, sex: str, county: str):
    le_sex = bundle['le_sex']
    le_county = bundle['le_county']
    le_crime = bundle['le_crime']
    clf = bundle['model']

    # Normalize inputs
    sex_norm = _normalize_gender_for_encoder(sex, le_sex)
    if sex_norm is None:
        raise ValueError(f"Gender '{sex}' not present in training labels: {list(le_sex.classes_)}")

    # county: try title-case and exact
    cnt_try = county
    if county not in le_county.classes_:
        # try Title case
        cnt_try = str(county).title()
        if cnt_try not in le_county.classes_:
            # try lowercase compare
            matches = [c for c in le_county.classes_ if c.lower() == str(county).lower()]
            if matches:
                cnt_try = matches[0]
            else:
                raise ValueError(f"County '{county}' not present in training labels. Known counties: sample {list(le_county.classes_)[:10]} ...")

    # Encode features
    import pandas as pd
    sex_enc = int(le_sex.transform([sex_norm])[0])
    county_enc = int(le_county.transform([cnt_try])[0])

    features = pd.DataFrame([{"age": int(age), "sex": sex_enc, "county": county_enc}])
    pred = clf.predict(features)
    proba = clf.predict_proba(features)[0]

    predicted = le_crime.inverse_transform(pred)[0]

    proba_dict = {le_crime.classes_[i]: round(p * 100, 2) for i, p in enumerate(proba) if p > 0}
    proba_sorted = dict(sorted(proba_dict.items(), key=lambda item: item[1], reverse=True)[:4])

    return predicted, proba_sorted

if __name__ == "__main__":
    print("Training...")
    train_random_forest()
