#!/usr/bin/env python
# coding: utf-8

# In[176]:


# import libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import classification_report, accuracy_score
import matplotlib.pyplot as plt
import numpy as np


# In[178]:


# Load csv
df = pd.read_csv("data/arrest_records.csv")


# In[180]:


# Map numeric sex values to text labels if needed
if df["sex"].dropna().astype(str).isin(["0", "1"]).all():
    df["sex"] = df["sex"].map({0: "Male", 1: "Female"})


# In[182]:


# Keep only relevant columns
df = df[["age", "sex", "county", "crime"]].copy()


# In[184]:


# Drop rows with missing values
df = df.dropna(subset=["age", "sex", "county", "crime"])


# In[186]:


# Convert age to number
df["age"] = pd.to_numeric(df["age"], errors="coerce")
df = df.dropna(subset=["age"])


# In[188]:


# Clean and normalize 'sex' column
df["sex"] = df["sex"].astype(str).str.lower()
sex_map = {
    "m": "Male", "male": "Male", "0": "Male",
    "f": "Female", "female": "Female", "1": "Female"
}
df["sex"] = df["sex"].map(sex_map)
df = df.dropna(subset=["sex"])  # Drop unmapped values


# In[142]:


# Normalize 'county' column
df["county"] = df["county"].astype(str).str.title()


# In[192]:


# Encode variables
le_sex = LabelEncoder()
df["sex"] = le_sex.fit_transform(df["sex"].astype(str))
print(le_sex.classes_)

le_county = LabelEncoder()
df["county"] = le_county.fit_transform(df["county"])
#print(le_county.classes_)

le_crime = LabelEncoder()
df["crime"] = le_crime.fit_transform(df["crime"].astype(str))
#print(le_crime.classes_)


# In[194]:


# Select relevant columns (and use copies to avoid error message!!)
X = df[["age", "sex", "county"]].copy()   # features
y = df["crime"].copy()                    # target


# In[196]:


# Split train/test
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# In[198]:


# Train model
clf = KNeighborsClassifier(n_neighbors=5)
clf.fit(X_train, y_train)


# In[200]:


# Evaluate
y_pred = clf.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred, target_names=le_crime.classes_, zero_division=0))


# In[202]:


# Specify labels in y_test
labels = np.unique(y_test)
print(classification_report(
    y_test, y_pred, 
    labels=labels, 
    target_names=le_crime.inverse_transform(labels),
    zero_division=0
))


# In[204]:


# Normalize sex input for prediction
def normalize_sex(sex_input):
    sex_map = {
        "m": "Male", "male": "Male", "0": "Male",
        "f": "Female", "female": "Female", "1": "Female"
    }
    return sex_map.get(sex_input.lower(), sex_input)


# In[206]:


# Prediction Sample
def predict_crime(age, sex, county):
    # Normalize inputs
    sex = normalize_sex(sex)
    county_norm = county.title()

    # Validate sex
    if sex not in le_sex.classes_:
        raise ValueError(f"Sex '{sex}' not found in training data. Known: {list(le_sex.classes_)}")

    # Validate county
    if county_norm not in le_county.classes_:
        matches = [c for c in le_county.classes_ if c.lower() == county.lower()]
        if matches:
            county_norm = matches[0]
        else:
            raise ValueError(f"County '{county}' not found in training data. Known: {list(le_county.classes_)}")

    # Encode inputs
    sex_encoded = le_sex.transform([sex])[0]
    county_encoded = le_county.transform([county_norm])[0]

    # Create input DataFrame
    features = pd.DataFrame([{
        "age": age,
        "sex": sex_encoded,
        "county": county_encoded
    }])

    # Predict
    pred = clf.predict(features)
    pred_proba = clf.predict_proba(features)

    predicted_crime = le_crime.inverse_transform(pred)[0]

    # Build probability dictionary
    proba_dict = {
        le_crime.classes_[i]: round(prob * 100, 2)
        for i, prob in enumerate(pred_proba[0])
        if prob > 0
    }

    # Sort and select top 4
    proba_sorted = dict(sorted(proba_dict.items(), key=lambda item: item[1], reverse=True)[:4])
    return predicted_crime, proba_sorted


# In[212]:


# Sample input: Female, 25 yo, Miami-Dade
predicted, probabilities = predict_crime(25, "F", "Miami-Dade")
print("Most probable crime:", predicted)
print("Probabilities (sorted):")
for crime, prob in probabilities.items():
    print(f"{crime}: {prob}%")


# In[214]:


# Data for graphic
labels = list(probabilities.keys())
sizes = list(probabilities.values())


# In[216]:


# Create piechart
plt.figure(figsize=(8, 8))
plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=140)
plt.title(f"Predicted Crimes\nMost probable: {predicted}")
plt.axis('equal')  # Perfectly round
plt.tight_layout()
plt.show()


# In[ ]:




