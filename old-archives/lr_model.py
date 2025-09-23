#!/usr/bin/env python
# coding: utf-8

# In[2]:


# Import libraries
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
import matplotlib.pyplot as plt


# In[36]:


# Load CSV
df = pd.read_csv("data/arrest_records.csv")


# In[38]:


# Convert numeric sex values to text labels if needed
if df["sex"].dropna().astype(str).isin(["0", "1"]).all():
    df["sex"] = df["sex"].astype(int).map({0: "Male", 1: "Female"})


# In[40]:


# Keep only relevant columns
df = df[["age", "sex", "county", "crime"]].copy()


# In[42]:


# Drop rows with missing values
df = df.dropna(subset=["age", "sex", "county", "crime"])


# In[44]:


# Convert age to number
df["age"] = pd.to_numeric(df["age"], errors="coerce")
df = df.dropna(subset=["age"])


# In[46]:


# Normalize 'sex' column
df["sex"] = df["sex"].astype(str).str.lower()
sex_map = {
    "m": "Male", "male": "Male", "0": "Male",
    "f": "Female", "female": "Female", "1": "Female"
}
df["sex"] = df["sex"].map(sex_map)
df = df.dropna(subset=["sex"])  # Drop unmapped values


# In[48]:


# Normalize 'county' column
df["county"] = df["county"].astype(str).str.title()


# In[50]:


# Encode variables
le_sex = LabelEncoder()
df["sex"] = le_sex.fit_transform(df["sex"])

le_county = LabelEncoder()
df["county"] = le_county.fit_transform(df["county"])

le_crime = LabelEncoder()
df["crime"] = le_crime.fit_transform(df["crime"].astype(str))


# In[54]:


# Split features and target
X = df[["age", "sex", "county"]].copy()
y = df["crime"].copy()


# In[56]:


# Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# In[58]:


# Train Logistic Regression model
clf = LogisticRegression(max_iter=1000)
clf.fit(X_train, y_train)


# In[59]:


# Evaluate model
y_pred = clf.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))

target_names = [str(c) for c in le_crime.classes_]
print(classification_report(y_test, y_pred, target_names=target_names, zero_division=0))

labels = np.unique(y_test)
print(classification_report(
    y_test, y_pred,
    labels=labels,
    target_names=le_crime.inverse_transform(labels),
    zero_division=0
))


# In[62]:


# Normalize sex input
def normalize_sex(sex_input):
    sex_map = {
        "m": "Male", "male": "Male", "0": "Male",
        "f": "Female", "female": "Female", "1": "Female"
    }
    return sex_map.get(sex_input.lower(), sex_input)


# In[64]:


# Predict crime
def predict_crime(age, sex, county):
    sex = normalize_sex(sex)
    county_norm = county.title()

    if sex not in le_sex.classes_:
        raise ValueError(f"Sex '{sex}' not found. Known: {list(le_sex.classes_)}")

    if county_norm not in le_county.classes_:
        matches = [c for c in le_county.classes_ if c.lower() == county.lower()]
        if matches:
            county_norm = matches[0]
        else:
            raise ValueError(f"County '{county}' not found. Known: {list(le_county.classes_)}")

    sex_encoded = le_sex.transform([sex])[0]
    county_encoded = le_county.transform([county_norm])[0]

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


# In[66]:


# Sample prediction
predicted, probabilities = predict_crime(25, "F", "Miami-Dade")
print("Most probable crime:", predicted)
print("Probabilities (sorted):")
for crime, prob in probabilities.items():
    print(f"{crime}: {prob}%")


# In[68]:


# Piechart
labels = list(probabilities.keys())
sizes = list(probabilities.values())

plt.figure(figsize=(8, 8))
plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=140)
plt.title(f"Predicted Crimes\nMost probable: {predicted}")
plt.axis('equal')
plt.tight_layout()
plt.show()


# In[ ]:




