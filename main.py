'''
#!/usr/bin/env python
# coding: utf-8

from fastapi import FastAPI, Query

app = FastAPI()

@app.get("/search")
def search(q: str = Query(..., description="Search term")):
    # mock
    return {"query": q, "results": [f"Results for {q}"]}

# In[68]:


# Import libraries
import os
import pandas as pd
import difflib
from difflib import get_close_matches


# In[69]:


# Load csv's
contact_path = os.path.join('data', 'florida_counties_contact', 'contact_data.csv')
contact_df = pd.read_csv(contact_path, sep=';', encoding='utf-8')
contact_df.columns = [col.strip().lower().replace(" ", "_") for col in contact_df.columns]

juvenile_path = os.path.join('data', 'florida_counties_contact', 'juvenile_jails.csv')
juvenile_df = pd.read_csv(juvenile_path, sep=';', encoding='utf-8')
juvenile_df.columns = [col.strip().lower().replace(" ", "_") for col in juvenile_df.columns]


# In[70]:


# Clean column names
contact_df.columns = [col.strip().lower().replace(' ', '_') for col in contact_df.columns]
juvenile_df.columns = [col.strip().lower().replace(' ', '_') for col in juvenile_df.columns]


# In[71]:


# Dictionary of Florida cities

florida_cities = {
  "Alachua": "Alachua",
  "Archer": "Alachua",
  "Gainesville": "Alachua",
  "High Springs": "Alachua",
  "LaCrosse": "Alachua",
  "Micanopy": "Alachua",
  "Newberry": "Alachua",
  "Waldo": "Alachua",
  "Glen St. Mary": "Baker",
  "Macclenny": "Baker",
  "Callaway": "Bay",
  "Lynn Haven": "Bay",
  "Mexico Beach": "Bay",
  "Panama City": "Bay",
  "Parker": "Bay",
  "Springfield": "Bay",
  "Brooker": "Bradford",
  "Starke": "Bradford",
  "Cape Canaveral": "Brevard",
  "Cocoa": "Brevard",
  "Cocoa Beach": "Brevard",
  "Indian Harbour Beach": "Brevard",
  "Malabar": "Brevard",
  "Melbourne": "Brevard",
  "Palm Bay": "Brevard",
  "Rockledge": "Brevard",
  "Satellite Beach": "Brevard",
  "Titusville": "Brevard",
  "West Melbourne": "Brevard",
  "Coral Springs": "Broward",
  "Dania Beach": "Broward",
  "Deerfield Beach": "Broward",
  "Fort Lauderdale": "Broward",
  "Hallandale Beach": "Broward",
  "Hollywood": "Broward",
  "Lauderdale Lakes": "Broward",
  "Lauderhill": "Broward",
  "Lighthouse Point": "Broward",
  "Margate": "Broward",
  "Miramar": "Broward",
  "North Lauderdale": "Broward",
  "Oakland Park": "Broward",
  "Pembroke Pines": "Broward",
  "Plantation": "Broward",
  "Pompano Beach": "Broward",
  "Sunrise": "Broward",
  "Tamarac": "Broward",
  "West Park": "Broward",
  "Weston": "Broward",
  "Wilton Manors": "Broward",
  "Blountstown": "Calhoun",
  "Punta Gorda": "Charlotte",
  "Port Charlotte": "Charlotte",
  "Crystal River": "Citrus",
  "Inverness": "Citrus",
  "Green Cove Springs": "Clay",
  "Keystone Heights": "Clay",
  "Orange Park": "Clay",
  "Penney Farms": "Clay",
  "Everglades City": "Collier",
  "Marco Island": "Collier",
  "Naples": "Collier",
  "Fort White": "Columbia",
  "Lake City": "Columbia",
  "Arcadia": "DeSoto",
  "Cross City": "Dixie",
  "Atlantic Beach": "Duval",
  "Baldwin": "Duval",
  "Jacksonville": "Duval",
  "Jacksonville Beach": "Duval",
  "Neptune Beach": "Duval",
  "Cantonment": "Escambia",
  "Century": "Escambia",
  "Pensacola": "Escambia",
  "Bunnell": "Flagler",
  "Flagler Beach": "Flagler",
  "Palm Coast": "Flagler",
  "Apalachicola": "Franklin",
  "Carrabelle": "Franklin",
  "Chattahoochee": "Gadsden",
  "Gretna": "Gadsden",
  "Havana": "Gadsden",
  "Quincy": "Gadsden",
  "Trenton": "Gilchrist",
  "Moore Haven": "Glades",
  "Port St. Joe": "Gulf",
  "Wewahitchka": "Gulf",
  "Jasper": "Hamilton",
  "White Springs": "Hamilton",
  "Bowling Green": "Hardee",
  "Wauchula": "Hardee",
  "Clewiston": "Hendry",
  "LaBelle": "Hendry",
  "Brooksville": "Hernando",
  "Weeki Wachee": "Hernando",
  "Avon Park": "Highlands",
  "Lake Placid": "Highlands",
  "Sebring": "Highlands",
  "Plant City": "Hillsborough",
  "Tampa": "Hillsborough",
  "Temple Terrace": "Hillsborough",
  "Bonifay": "Holmes",
  "Esto": "Holmes",
  "Fellsmere": "Indian River",
  "Sebastian": "Indian River",
  "Vero Beach": "Indian River",
  "Graceville": "Jackson",
  "Marianna": "Jackson",
  "Malone": "Jackson",
  "Sneads": "Jackson",
  "Lloyd": "Jefferson",
  "Monticello": "Jefferson",
  "Mayo": "Lafayette",
  "Astatula": "Lake",
  "Clermont": "Lake",
  "Eustis": "Lake",
  "Fruitland Park": "Lake",
  "Groveland": "Lake",
  "Howey-in-the-Hills": "Lake",
  "Lady Lake": "Lake",
  "Leesburg": "Lake",
  "Mascotte": "Lake",
  "Minneola": "Lake",
  "Mount Dora": "Lake",
  "Tavares": "Lake",
  "Umatilla": "Lake",
  "Bonita Springs": "Lee",
  "Cape Coral": "Lee",
  "Estero": "Lee",
  "Fort Myers": "Lee",
  "Fort Myers Beach": "Lee",
  "Sanibel": "Lee",
  "Tallahassee": "Leon",
  "Bronson": "Levy",
  "Cedar Key": "Levy",
  "Chiefland": "Levy",
  "Fanning Springs": "Levy",
  "Williston": "Levy",
  "Bristol": "Liberty",
  "Madison": "Madison",
  "Anna Maria": "Manatee",
  "Bradenton": "Manatee",
  "Holmes Beach": "Manatee",
  "Longboat Key": "Manatee",
  "Palmetto": "Manatee",
  "Belleview": "Marion",
  "Dunnellon": "Marion",
  "Ocala": "Marion",
  "Jupiter Island": "Martin",
  "Ocean Breeze": "Martin",
  "Sewall's Point": "Martin",
  "Stuart": "Martin",
  "Aventura": "Miami-Dade",
  "Bal Harbour": "Miami-Dade",
  "Bay Harbor Islands": "Miami-Dade",
  "Biscayne Park": "Miami-Dade",
  "Coral Gables": "Miami-Dade",
  "Cutler Bay": "Miami-Dade",
  "Doral": "Miami-Dade",
  "El Portal": "Miami-Dade",
  "Florida City": "Miami-Dade",
  "Golden Beach": "Miami-Dade",
  "Hialeah": "Miami-Dade",
  "Hialeah Gardens": "Miami-Dade",
  "Homestead": "Miami-Dade",
  "Indian Creek": "Miami-Dade",
  "Key Biscayne": "Miami-Dade",
  "Medley": "Miami-Dade",
  "Miami": "Miami-Dade",
  "Miami Beach": "Miami-Dade",
  "Miami Gardens": "Miami-Dade",
  "Miami Shores": "Miami-Dade",
  "Miami Springs": "Miami-Dade",
  "North Bay Village": "Miami-Dade",
  "North Miami": "Miami-Dade",
  "North Miami Beach": "Miami-Dade",
  "Opa-locka": "Miami-Dade",
  "Pinecrest": "Miami-Dade",
  "South Miami": "Miami-Dade",
  "Sunny Isles Beach": "Miami-Dade",
  "Surfside": "Miami-Dade",
  "Sweetwater": "Miami-Dade",
  "Virginia Gardens": "Miami-Dade",
  "West Miami": "Miami-Dade",
  "Islamorada": "Monroe",
  "Key Colony Beach": "Monroe",
  "Key West": "Monroe",
  "Layton": "Monroe",
  "Marathon": "Monroe",
  "Callahan": "Nassau",
  "Fernandina Beach": "Nassau",
  "Hilliard": "Nassau",
  "Cinco Bayou": "Okaloosa",
  "Crestview": "Okaloosa",
  "Destin": "Okaloosa",
  "Fort Walton Beach": "Okaloosa",
  "Laurel Hill": "Okaloosa",
  "Mary Esther": "Okaloosa",
  "Niceville": "Okaloosa",
  "Shalimar": "Okaloosa",
  "Okeechobee": "Okeechobee",
  "Apopka": "Orange",
  "Bay Lake": "Orange",
  "Belle Isle": "Orange",
  "Eatonville": "Orange",
  "Edgewood": "Orange",
  "Lake Buena Vista": "Orange",
  "Maitland": "Orange",
  "Ocoee": "Orange",
  "Orlando": "Orange",
  "Winter Garden": "Orange",
  "Winter Park": "Orange",
  "Kissimmee": "Osceola",
  "St. Cloud": "Osceola",
  "Atlantis": "Palm Beach",
  "Belle Glade": "Palm Beach",
  "Boca Raton": "Palm Beach",
  "Boynton Beach": "Palm Beach",
  "Briny Breezes": "Palm Beach",
  "Delray Beach": "Palm Beach",
  "Glen Ridge": "Palm Beach",
  "Greenacres": "Palm Beach",
  "Gulf Stream": "Palm Beach",
  "Haverhill": "Palm Beach",
  "Highland Beach": "Palm Beach",
  "Juno Beach": "Palm Beach",
  "Jupiter": "Palm Beach",
  "Lake Clarke Shores": "Palm Beach",
  "Lake Worth": "Palm Beach",
  "Lantana": "Palm Beach",
  "Manalapan": "Palm Beach",
  "North Palm Beach": "Palm Beach",
  "Ocean Ridge": "Palm Beach",
  "Pahokee": "Palm Beach",
  "Palm Beach": "Palm Beach",
  "Palm Beach Gardens": "Palm Beach",
  "Palm Beach Shores": "Palm Beach",
  "Palm Springs": "Palm Beach",
  "Riviera Beach": "Palm Beach",
  "Royal Palm Beach": "Palm Beach",
  "South Bay": "Palm Beach",
  "South Palm Beach": "Palm Beach",
  "Tequesta": "Palm Beach",
  "Wellington": "Palm Beach",
  "West Palm Beach": "Palm Beach",
  "Dade City": "Pasco",
  "New Port Richey": "Pasco",
  "Port Richey": "Pasco",
  "San Antonio": "Pasco",
  "St. Leo": "Pasco",
  "Zephyrhills": "Pasco",
  "Belleair": "Pinellas",
  "Belleair Beach": "Pinellas",
  "Belleair Bluffs": "Pinellas",
  "Belleair Shore": "Pinellas",
  "Clearwater": "Pinellas",
  "Dunedin": "Pinellas",
  "Gulfport": "Pinellas",
  "Indian Rocks Beach": "Pinellas",
  "Kenneth City": "Pinellas",
  "Largo": "Pinellas",
  "Madeira Beach": "Pinellas",
  "North Redington Beach": "Pinellas",
  "Oldsmar": "Pinellas",
  "Pinellas Park": "Pinellas",
  "Redington Beach": "Pinellas",
  "Redington Shores": "Pinellas",
  "Safety Harbor": "Pinellas",
  "Seminole": "Pinellas",
  "South Pasadena": "Pinellas",
  "St. Pete Beach": "Pinellas",
  "St. Petersburg": "Pinellas",
  "Tarpon Springs": "Pinellas",
  "Treasure Island": "Pinellas",
  "Auburndale": "Polk",
  "Bartow": "Polk",
  "Davenport": "Polk",
  "Dundee": "Polk",
  "Eagle Lake": "Polk",
  "Fort Meade": "Polk",
  "Frostproof": "Polk",
  "Haines City": "Polk",
  "Highland Park": "Polk",
  "Hillcrest Heights": "Polk",
  "Lake Alfred": "Polk",
  "Lake Hamilton": "Polk",
  "Lake Wales": "Polk",
  "Lakeland": "Polk",
  "Mulberry": "Polk",
  "Polk City": "Polk",
  "Winter Haven": "Polk",
  "Crescent City": "Putnam",
  "Palatka": "Putnam",
  "Pomona Park": "Putnam",
  "Welaka": "Putnam",
  "Gulf Breeze": "Santa Rosa",
  "Jay": "Santa Rosa",
  "Milton": "Santa Rosa",
  "Longboat Key": "Sarasota",
  "North Port": "Sarasota",
  "Sarasota": "Sarasota",
  "Venice": "Sarasota",
  "Altamonte Springs": "Seminole",
  "Casselberry": "Seminole",
  "Lake Mary": "Seminole",
  "Longwood": "Seminole",
  "Oviedo": "Seminole",
  "Sanford": "Seminole",
  "Winter Springs": "Seminole",
  "Hastings": "St. Johns",
  "St. Augustine": "St. Johns",
  "St. Augustine Beach": "St. Johns",
  "Fort Pierce": "St. Lucie",
  "Port St. Lucie": "St. Lucie",
  "St. Lucie Village": "St. Lucie",
  "Bushnell": "Sumter",
  "Center Hill": "Sumter",
  "Coleman": "Sumter",
  "Webster": "Sumter",
  "Wildwood": "Sumter",
  "Branford": "Suwannee",
  "Live Oak": "Suwannee",
  "Perry": "Taylor",
  "Steinhatchee": "Taylor",
  "Lake Butler": "Union",
  "Raiford": "Union",
  "Daytona Beach": "Volusia",
  "Daytona Beach Shores": "Volusia",
  "DeLand": "Volusia",
  "Edgewater": "Volusia",
  "Flagler Beach": "Volusia",
  "Holly Hill": "Volusia",
  "Lake Helen": "Volusia",
  "New Smyrna Beach": "Volusia",
  "Oak Hill": "Volusia",
  "Ormond Beach": "Volusia",
  "Osteen": "Volusia",
  "Pierson": "Volusia",
  "Ponce Inlet": "Volusia",
  "Port Orange": "Volusia",
  "South Daytona": "Volusia",
  "Crawfordville": "Wakulla",
  "DeFuniak Springs": "Walton",
  "Freeport": "Walton",
  "Paxton": "Walton",
  "Chipley": "Washington",
  "Vernon": "Washington"
}


# In[72]:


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


# In[73]:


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


# In[74]:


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


# In[75]:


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


# In[76]:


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


# In[77]:


# Run main and save values
search_location, is_minor, gender = main()


# In[ ]:





# In[78]:


# ML model


# In[79]:


# Import libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score
import matplotlib.pyplot as plt
import numpy as np


# In[80]:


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
