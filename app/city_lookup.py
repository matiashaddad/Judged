from pathlib import Path
import json
import difflib

def project_root():
    return Path(__file__).resolve().parents[1]

def load_florida_cities(json_path: Path = None):
    # Load florida_cities.json
    if json_path is None:
        json_path = project_root() / "data" / "florida_cities.json"
    with open(json_path, "r", encoding="utf-8") as f:
        cities_data = json.load(f)
    # Dictionary
    florida_cities = {entry["city"].title(): entry["county"].title() for entry in cities_data}
    return florida_cities

def confirm_yesno(prompt: str):
    while True:
        resp = input(prompt + " (yes/no): ").strip().lower()
        if resp in ["yes", "y"]: return True
        if resp in ["no", "n"]: return False
        print("Please answer 'yes' or 'no'.")

def get_city_and_county_from_input(location_input: str, florida_cities: dict, florida_counties: set):
    # Matches
    location_title = location_input.title()

    # County exact
    if location_title in florida_counties:
        return None, location_title

    # County approx
    close_county_matches = difflib.get_close_matches(location_title, list(florida_counties), n=1, cutoff=0.6)
    if close_county_matches:
        if confirm_yesno(f"Did you mean '{close_county_matches[0]}' county?"):
            return None, close_county_matches[0]

    # City exact
    if location_title in florida_cities:
        return location_title, florida_cities[location_title]

    # City approx
    close_city_matches = difflib.get_close_matches(location_title, list(florida_cities.keys()), n=1, cutoff=0.6)
    if close_city_matches:
        if confirm_yesno(f"Did you mean '{close_city_matches[0]}'?"):
            county = florida_cities[close_city_matches[0]]
            return close_city_matches[0], county

    print("Location not found. Please try again.")
    return None, None
