# Import libraries
import os
import pandas as pd
import difflib
from difflib import get_close_matches

# Load csv's
contact_path = os.path.join('data', 'florida_counties_contact', 'contact_data.csv')
contact_df = pd.read_csv(contact_path, sep=';', encoding='utf-8')
contact_df.columns = [col.strip().lower().replace(" ", "_") for col in contact_df.columns]

juvenile_path = os.path.join('data', 'florida_counties_contact', 'juvenile_jails.csv')
juvenile_df = pd.read_csv(juvenile_path, sep=';', encoding='utf-8')
juvenile_df.columns = [col.strip().lower().replace(" ", "_") for col in juvenile_df.columns]

# Clean column names
contact_df.columns = [col.strip().lower().replace(' ', '_') for col in contact_df.columns]
juvenile_df.columns = [col.strip().lower().replace(' ', '_') for col in juvenile_df.columns]

# Dictionary of Florida cities
with open("florida_cities.json", "r", encoding="utf-8") as f:
    cities_data = json.load(f)

# Create dictionary {city: county}
florida_cities = {entry["city"]: entry["county"] for entry in cities_data}

# County confirm
def confirm_county(county_name):
    while True:
        confirm = input(f"Did you mean '{county_name}' county? (yes/no): ").strip().lower()
        if confirm in ['yes', 'y']:
            return True
        elif confirm in ['no', 'n']:
            return False
        else:
            print("Please answer 'yes' or 'no'.")

# Search
def get_city_and_county_from_input(location_input, florida_cities, florida_counties):
    location_title = location_input.title()

    # County
    if location_title in florida_counties:
        return None, location_title

    # County Match
    close_county_matches = difflib.get_close_matches(location_title, florida_counties, n=1, cutoff=0.6)
    if close_county_matches:
        while True:
            confirm = input(f"Did you mean '{close_county_matches[0]}' county? (yes/no): ").strip().lower()
            if confirm in ['yes', 'y']:
                return None, close_county_matches[0]
            elif confirm in ['no', 'n']:
                break
            else:
                print("Please answer 'yes' or 'no'.")

    # City
    if location_title in florida_cities:
        county = florida_cities[location_title]
        return location_title, county

    # City Match
    close_city_matches = difflib.get_close_matches(location_title, florida_cities.keys(), n=1, cutoff=0.6)
    if close_city_matches:
        while True:
            confirm = input(f"Did you mean '{close_city_matches[0]}'? (yes/no): ").strip().lower()
            if confirm in ['yes', 'y']:
                county = florida_cities[close_city_matches[0]]
                return close_city_matches[0], county
            elif confirm in ['no', 'n']:
                break
            else:
                print("Please answer 'yes' or 'no'.")

    print("Location not found. Please try again.")
    return None, None


# Filter
def contact_search_engine(contact_df, juvenile_df, location, filters=None, include_juvenile=False, is_minor=False):
    results = pd.DataFrame()

    contact_mask = (
        contact_df['county_name'].str.lower().str.contains(location.lower()) |
        contact_df.get('city', pd.Series([''] * len(contact_df))).str.lower().str.contains(location.lower())
    )
    contact_subset = contact_df[contact_mask]

    if filters:
        pattern = '|'.join(filters)
        filtered = contact_subset[contact_subset['facility_type'].str.lower().str.contains(pattern, na=False)]
    else:
        if is_minor:
            filtered = contact_subset[~contact_subset['facility_type'].str.lower().str.contains('jail|prison', na=False)]
        else:
            filtered = contact_subset

    juvenile_mask = juvenile_df['county_name'].str.lower().str.contains(location.lower())
    juvenile_subset = juvenile_df[juvenile_mask] if include_juvenile else pd.DataFrame()

    if is_minor and include_juvenile and filters is None:
        results = pd.concat([juvenile_subset, filtered], ignore_index=True)
    else:
        results = pd.concat([filtered, juvenile_subset], ignore_index=True)

    return results


# Display
def display_results(df):
    if df.empty:
        print("No matching facilities found.")
        return
    for _, row in df.iterrows():
        print()
        name = row.get('facility_name') or row.get('detention_center') or "Unknown Facility"
        type_ = row.get('facility_type')
        if pd.isna(type_):
            if 'juvenile' in str(name).lower():
                type_ = 'Juvenile Detention Center'
            else:
                type_ = 'Unknown'

        address = row.get('address', '')
        city = row.get('city', '')
        zip_code = row.get('zip_code', '')
        phone = row.get('phone') or row.get('phone_number') or 'No phone'
        website = row.get('website') or row.get('webpage') or 'N/A'

        address = address if pd.notna(address) else ''
        city = city if pd.notna(city) else ''
        zip_code = zip_code if pd.notna(zip_code) else ''
        phone = phone if pd.notna(phone) else 'No phone'
        website = website if pd.notna(website) else 'N/A'

        print(f"{name} ({type_})")
        print(f"{address}, {city}, FL {zip_code}")
        print(f"Phone: {phone}")
        print(f"Website: {website}")
        print("-" * 40)


# Main
def main():
    florida_counties = set(contact_df['county_name'].dropna().unique())

    print("Welcome to the Florida Facility Lookup Tool!")
    print("(Type 'exit' anytime to quit)\n")

    while True:
        state_input = input("Which state do you live in? (Use 'FL' or 'Florida'): ").strip()
        if state_input.lower() == 'exit':
            print("Goodbye!")
            return None, None, None

        valid_states = ['fl', 'florida']
        if state_input.lower() in valid_states:
            break
        else:
            close_state_matches = difflib.get_close_matches(state_input.title(), ['Florida'], n=1, cutoff=0.6)
            if close_state_matches:
                while True:
                    confirm = input(f"Did you mean '{close_state_matches[0]}'? (yes/no): ").strip().lower()
                    if confirm in ['yes', 'y']:
                        break
                    elif confirm in ['no', 'n']:
                        print("Sorry, this tool currently supports only Florida.")
                        return None, None, None
                    else:
                        print("Please answer 'yes' or 'no'.")
                break
            else:
                print("Sorry, this tool currently supports only Florida.")
                return None, None, None

    while True:
        location_input = input("In which City or County did the arrest take place? ").strip()
        if location_input.lower() == 'exit':
            print("Goodbye!")
            return None, None, None

        city, county = get_city_and_county_from_input(location_input, florida_cities, florida_counties)
        if city is not None or county is not None:
            break

    while True:
        age_input = input("Is the person arrested older than 18? (yes/no): ").strip().lower()
        if age_input == 'exit':
            print("Goodbye!")
            return None, None, None
        if age_input in ['yes', 'y', 'no', 'n']:
            is_minor = age_input in ['no', 'n']
            break
        else:
            print("Please answer 'yes' or 'no'.")

    # Gender input
    while True:
        gender_input = input("What is the person's gender? (1 for Male, 2 for Female): ").strip()
        if gender_input == 'exit':
            print("Goodbye!")
            return None, None, None
        if gender_input in ['1', '2']:
            gender = 'M' if gender_input == '1' else 'F'
            break
        else:
            print("Please enter '1' for Male or '2' for Female.")

    while True:
        confirm = input(f"Please confirm: City: {city or 'N/A'}, County: {county or 'N/A'}, Age: {'Minor' if is_minor else 'Adult'}, Gender: {'Male' if gender=='M' else 'Female'} (yes/no): ").strip().lower()
        if confirm in ['yes', 'y']:
            break
        elif confirm in ['no', 'n']:
            print("Let's try again.\n")
            return main()
        else:
            print("Please answer 'yes' or 'no'.")

    print("\nWhat type of facility information are you looking for?")
    print("1. Juvenile Detention Center" if is_minor else "1. Jail or Prison")
    print("2. Public Defender’s Office")
    print("3. Clerk’s Office")
    print("4. I’m not sure / Show everything")

    while True:
        choice = input("Enter a number (1-4): ").strip().lower()
        if choice == 'exit':
            print("Goodbye!")
            return None, None, None
        if choice in ['1', '2', '3', '4']:
            break
        else:
            print("Please enter a valid option (1-4) or 'exit'.")

    if choice == '1':
        filters = ['juvenile'] if is_minor else ['jail', 'prison']
    elif choice == '2':
        filters = ['public defender']
    elif choice == '3':
        filters = ['clerk']
    else:
        filters = None

    include_juvenile = is_minor and choice in ['1', '4']
    search_location = county if county else (city if city else '')

    results = contact_search_engine(contact_df, juvenile_df, search_location, filters, include_juvenile, is_minor)
    display_results(results)

    return search_location, is_minor, gender


# Run main and save values
search_location, is_minor, gender = main()


###################################
# ML model
##################################


# Import libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score
import matplotlib.pyplot as plt
import numpy as np

# IF the data was valid, then the ML algorithm is executed
if search_location:
    # Load csv
    df = pd.read_csv("data/arrest_records.csv")

    # Select relevant columns (and use copies to avoid error message!!)
    X = df[["age", "sex", "county"]].copy()   # features
    y = df["crime"].copy()                    # target

    # Convert categoric variables into numbers
    le_sex = LabelEncoder()
    X["sex"] = le_sex.fit_transform(X["sex"])

    le_county = LabelEncoder()
    X["county"] = le_county.fit_transform(X["county"])

    le_crime = LabelEncoder()
    y = le_crime.fit_transform(y)

    # Split train/test
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Train model
    clf = RandomForestClassifier(n_estimators=200, random_state=42)
    clf.fit(X_train, y_train)

    # Evaluate
    #y_pred = clf.predict(X_test)
    #print("Accuracy:", accuracy_score(y_test, y_pred))
    #print(classification_report(y_test, y_pred, target_names=le_crime.classes_))

    # Specify labels in y_test
    #labels = np.unique(y_test)
    #print(classification_report(
    #    y_test, y_pred,
    #    labels=labels,
    #    target_names=le_crime.inverse_transform(labels)
    #))

    # Prediction Sample
    def predict_crime(age, sex, county):
        sex_encoded = le_sex.transform([sex])[0]
        county_encoded = le_county.transform([county])[0]

        # DataFrame to avoid warning
        features = pd.DataFrame([{
            "age": age,
            "sex": sex_encoded,
            "county": county_encoded
        }])

        pred = clf.predict(features)
        pred_proba = clf.predict_proba(features)

        predicted_crime = le_crime.inverse_transform(pred)[0]

        # Create dictionary and ordenar by probability - descending
        proba_dict = {
            le_crime.classes_[i]: round(prob * 100, 2)
            for i, prob in enumerate(pred_proba[0])
            if prob > 0
        }

        # Order dictionary + Show top 4 most probable
        proba_sorted = dict(sorted(proba_dict.items(), key=lambda item: item[1], reverse=True)[:4])

        return predicted_crime, proba_sorted

    # Expand to ML
    expand = input("Do you want to expand the search? (yes/no): ").strip().lower()
    if expand in ['yes', 'y']:
        while True:
            try:
                age = int(input("How old is the person? ").strip())
                break
            except ValueError:
                print("Please enter a valid number.")

        # Use gender from main() input instead of asking again
        sex = gender  # already 'M' or 'F' from main()
        sex_str = 'Male' if sex == 'M' else 'Female'

        # Sample input
        predicted, probabilities = predict_crime(age, sex, search_location)
        print(f"Most probable crime for age {age}, {sex_str}, in {search_location}: {predicted}")
        print("Probabilities sorted by percentage:")
        for crime, prob in probabilities.items():
            print(f"{crime}: {prob}%")

        # Data for graphic
        labels = list(probabilities.keys())
        sizes = list(probabilities.values())

        # Piechart
        plt.figure(figsize=(8, 8))
        plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=140)
        plt.title(f"Predicted Crimes\nMost probable: {predicted}")
        plt.axis('equal')
        plt.tight_layout()
        plt.show()
    else:
        print("Search finished.")
<<<<<<< HEAD


# In[ ]:
'''

#!/usr/bin/env python
# coding: utf-8

from fastapi import FastAPI, Query
from pydantic import BaseModel
from typing import Optional
import os
import pandas as pd
import difflib
import json
from difflib import get_close_matches

# Init FastAPI
app = FastAPI()


# Load Data
contact_path = os.path.join('data', 'florida_counties_contact', 'contact_data.csv')
contact_df = pd.read_csv(contact_path, sep=';', encoding='utf-8')
contact_df.columns = [col.strip().lower().replace(" ", "_") for col in contact_df.columns]

juvenile_path = os.path.join('data', 'florida_counties_contact', 'juvenile_jails.csv')
juvenile_df = pd.read_csv(juvenile_path, sep=';', encoding='utf-8')
juvenile_df.columns = [col.strip().lower().replace(" ", "_") for col in juvenile_df.columns]

# Clean column names
contact_df.columns = [col.strip().lower().replace(' ', '_') for col in contact_df.columns]
juvenile_df.columns = [col.strip().lower().replace(' ', '_') for col in juvenile_df.columns]

# Load Florida cities from JSON
with open("florida_cities.json", "r", encoding="utf-8") as f:
    cities_data = json.load(f)

# Create dictionary city: county
florida_cities = {entry["city"]: entry["county"] for entry in cities_data}

# Helper Functions
def get_city_and_county_from_input(location_input, florida_cities, florida_counties):
    #Find city or county
    location_title = location_input.title()

    # County
    if location_title in florida_counties:
        return None, location_title

    # County Match
    close_county_matches = difflib.get_close_matches(location_title, florida_counties, n=1, cutoff=0.6)
    if close_county_matches:
        return None, close_county_matches[0]

    # City
    if location_title in florida_cities:
        county = florida_cities[location_title]
        return location_title, county

    # City Match
    close_city_matches = difflib.get_close_matches(location_title, florida_cities.keys(), n=1, cutoff=0.6)
    if close_city_matches:
        county = florida_cities[close_city_matches[0]]
        return close_city_matches[0], county

    return None, None


def contact_search_engine(contact_df, juvenile_df, location, filters=None, include_juvenile=False, is_minor=False):
    #Search facilities
    results = pd.DataFrame()

    contact_mask = (
        contact_df['county_name'].str.lower().str.contains(location.lower()) |
        contact_df.get('city', pd.Series([''] * len(contact_df))).str.lower().str.contains(location.lower())
    )
    contact_subset = contact_df[contact_mask]

    if filters:
        pattern = '|'.join(filters)
        filtered = contact_subset[contact_subset['facility_type'].str.lower().str.contains(pattern, na=False)]
    else:
        if is_minor:
            filtered = contact_subset[~contact_subset['facility_type'].str.lower().str.contains('jail|prison', na=False)]
        else:
            filtered = contact_subset

    juvenile_mask = juvenile_df['county_name'].str.lower().str.contains(location.lower())
    juvenile_subset = juvenile_df[juvenile_mask] if include_juvenile else pd.DataFrame()

    if is_minor and include_juvenile and filters is None:
        results = pd.concat([juvenile_subset, filtered], ignore_index=True)
    else:
        results = pd.concat([filtered, juvenile_subset], ignore_index=True)

    return results




# Machine Learning Model
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv("data/arrest_records.csv")

X = df[["age", "sex", "county"]].copy()
y = df["crime"].copy()

le_sex = LabelEncoder()
X["sex"] = le_sex.fit_transform(X["sex"])

le_county = LabelEncoder()
X["county"] = le_county.fit_transform(X["county"])

le_crime = LabelEncoder()
y = le_crime.fit_transform(y)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

clf = RandomForestClassifier(n_estimators=200, random_state=42)
clf.fit(X_train, y_train)


def predict_crime(age, sex, county):
    #Predict crime based on age, sex and county
    sex_encoded = le_sex.transform([sex])[0]
    county_encoded = le_county.transform([county])[0]

    features = pd.DataFrame([{
        "age": age,
        "sex": sex_encoded,
        "county": county_encoded
    }])

    pred = clf.predict(features)
    pred_proba = clf.predict_proba(features)

    predicted_crime = le_crime.inverse_transform(pred)[0]

    proba_dict = {
        le_crime.classes_[i]: round(prob * 100, 2)
        for i, prob in enumerate(pred_proba[0])
        if prob > 0
    }

    proba_sorted = dict(sorted(proba_dict.items(), key=lambda item: item[1], reverse=True)[:4])
    return predicted_crime, proba_sorted



# FastAPI Endpoints
class PredictRequest(BaseModel):
    age: int
    sex: str  # "M" or "F"
    county: str


@app.get("/search")
def search(location: str, is_minor: Optional[bool] = False, include_juvenile: Optional[bool] = False):
    florida_counties = set(contact_df['county_name'].dropna().unique())
    city, county = get_city_and_county_from_input(location, florida_cities, florida_counties)

    search_location = county if county else (city if city else "")
    if not search_location:
        return {"error": "Location not found"}

    results = contact_search_engine(contact_df, juvenile_df, search_location, None, include_juvenile, is_minor)
    return results.to_dict(orient="records")


@app.post("/predict")
def predict(data: PredictRequest):
    predicted, probabilities = predict_crime(data.age, data.sex, data.county)
    return {"predicted": predicted, "probabilities": probabilities}



# Run locally with Uvicorn: uvicorn main:app --reload
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
=======
>>>>>>> flask
