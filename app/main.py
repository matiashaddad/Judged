# Run from root: python -m app.main

from pathlib import Path
from .data_utils import load_contact_df, load_juvenile_df, contact_search_engine, display_results
from .city_lookup import load_florida_cities, get_city_and_county_from_input
from .ml_model import train_random_forest, load_model, predict_crime
import difflib
import matplotlib.pyplot as plt

from app.ml_model import model_path, train_random_forest, load_model

mp = model_path()
if not mp.exists() or mp.stat().st_size == 0:
    print("Model not found or corrupted. Regenerating...")
    train_random_forest()

bundle = load_model(mp)

def main():
    contact_df = load_contact_df()
    juvenile_df = load_juvenile_df()
    florida_cities = load_florida_cities()
    # Set of counties from contact_df
    county_col_candidates = [c for c in contact_df.columns if 'county' in c]
    county_col = county_col_candidates[0] if county_col_candidates else 'county_name'
    florida_counties = set(contact_df[county_col].dropna().unique())

    print("Welcome to the Florida Facility Lookup Tool!")
    print("(Type 'exit' anytime to quit)\n")

    # State check
    while True:
        state_input = input("Which state do you live in? (Use 'FL' or 'Florida'): ").strip()
        if state_input.lower() == 'exit':
            print("Goodbye!")
            return None, None, None
        if state_input.lower() in ['fl', 'florida']:
            break
        close = difflib.get_close_matches(state_input.title(), ['Florida'], n=1, cutoff=0.6)
        if close:
            confirm = input(f"Did you mean '{close[0]}'? (yes/no): ").strip().lower()
            if confirm in ['yes', 'y']:
                break
            else:
                print("Sorry, this tool currently supports only Florida.")
                return None, None, None
        else:
            print("Sorry, this tool currently supports only Florida.")
            return None, None, None

    # Location input
    while True:
        location_input = input("In which City or County did the arrest take place? ").strip()
        if location_input.lower() == 'exit':
            print("Goodbye!")
            return None, None, None

        city, county = get_city_and_county_from_input(location_input, florida_cities, florida_counties)
        if city is not None or county is not None:
            break

    # Age
    while True:
        age_input = input("Is the person arrested older than 18? (yes/no): ").strip().lower()
        if age_input == 'exit':
            print("Goodbye!")
            return None, None, None
        if age_input in ['yes','y','no','n']:
            is_minor = age_input in ['no','n']
            break
        print("Please answer 'yes' or 'no'.")

    # Gender
    while True:
        gender_input = input("What is the person's gender? (1 for Male, 2 for Female): ").strip()
        if gender_input == 'exit':
            print("Goodbye!")
            return None, None, None
        if gender_input in ['1','2']:
            gender = 'M' if gender_input == '1' else 'F'
            break
        print("Please enter '1' for Male or '2' for Female.")

    # Confirm
    while True:
        confirm = input(f"Please confirm: City: {city or 'N/A'}, County: {county or 'N/A'}, Age: {'Minor' if is_minor else 'Adult'}, Gender: {'Male' if gender=='M' else 'Female'} (yes/no): ").strip().lower()
        if confirm in ['yes','y']:
            break
        elif confirm in ['no','n']:
            print("Let's try again.\n")
            return main()
        else:
            print("Please answer 'yes' or 'no'.")

    # Facility type menu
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
        if choice in ['1','2','3','4']:
            break
        print("Please enter a valid option (1-4) or 'exit'.")

    if choice == '1':
        filters = ['juvenile'] if is_minor else ['jail', 'prison']
    elif choice == '2':
        filters = ['public defender']
    elif choice == '3':
        filters = ['clerk']
    else:
        filters = None

    include_juvenile = is_minor and choice in ['1','4']
    search_location = county if county else (city if city else '')

    results = contact_search_engine(contact_df, juvenile_df, search_location, filters, include_juvenile, is_minor)
    display_results(results)

    # ML
    expand = input("Do you want to expand the search with a crime-prediction model? (yes/no): ").strip().lower()
    if expand in ['yes','y']:
        # Ensure model exists (if not, ask to train)
        mp = Path(__file__).resolve().parents[1] / "models" / "random_forest.pkl"
        if not mp.exists():
            train_now = input("No trained model found. Train a new model now? (this may take a while) (yes/no): ").strip().lower()
            if train_now in ['yes','y']:
                print("Training model (this can take a minute)...")
                bundle = train_random_forest()
                print("Model trained and saved.")
            else:
                print("Skipping ML.")
                return search_location, is_minor, gender
        else:
            bundle = load_model(mp)

        # get age for prediction
        while True:
            try:
                age = int(input("How old is the person? ").strip())
                break
            except ValueError:
                print("Please enter a valid number.")

        sex = gender  # 'M' or 'F'
        # Predict
        try:
            predicted, probabilities = predict_crime(bundle, age, sex, search_location)
            print(f"\nMost probable crime for age {age}, {'Male' if sex=='M' else 'Female'}, in {search_location}: {predicted}")
            print("Probabilities sorted by percentage:")
            for crime, prob in probabilities.items():
                print(f"{crime}: {prob}%")
            # Pie chart
            labels = list(probabilities.keys())
            sizes = list(probabilities.values())
            if sizes:
                plt.figure(figsize=(7,7))
                plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=140)
                plt.title(f"Predicted Crimes\nMost probable: {predicted}")
                plt.axis('equal')
                plt.tight_layout()
                plt.show()
        except Exception as e:
            print("ML prediction unavailable:", str(e))

    else:
        print("Search finished.")

    return search_location, is_minor, gender

if __name__ == "__main__":
    main()
