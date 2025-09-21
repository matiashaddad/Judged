from pathlib import Path
import pandas as pd

def project_root() -> Path:
    # Root 2 levels above
    return Path(__file__).resolve().parents[1]

def _clean_columns(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df.columns = [str(col).strip().lower().replace(" ", "_") for col in df.columns]
    return df

def load_contact_df() -> pd.DataFrame:
    p = project_root() / "data" / "florida_counties_contact" / "contact_data.csv"
    df = pd.read_csv(p, sep=";", encoding="utf-8", dtype=str)
    return _clean_columns(df)

def load_juvenile_df() -> pd.DataFrame:
    p = project_root() / "data" / "florida_counties_contact" / "juvenile_jails.csv"
    df = pd.read_csv(p, sep=";", encoding="utf-8", dtype=str)
    return _clean_columns(df)

def load_arrest_records() -> pd.DataFrame:
    p = project_root() / "data" / "arrest_records.csv"
    df = pd.read_csv(p, encoding="utf-8")
    return _clean_columns(df)

def contact_search_engine(contact_df, juvenile_df, location, filters=None, include_juvenile=False, is_minor=False):
    # Match county or city from contact_df and juvenile_df
    import pandas as pd
    results = pd.DataFrame()

    loc = (location or "").strip().lower()

    # Get fields
    county_col = contact_df.columns[ contact_df.columns.str.contains('county') ][0] if any(contact_df.columns.str.contains('county')) else 'county_name'
    city_col = None
    if any(contact_df.columns.str.contains('city')):
        city_col = contact_df.columns[ contact_df.columns.str.contains('city') ][0]

    # Build mask
    masks = []
    if county_col in contact_df.columns:
        masks.append(contact_df[county_col].astype(str).str.lower().str.contains(loc, na=False))
    if city_col and city_col in contact_df.columns:
        masks.append(contact_df[city_col].astype(str).str.lower().str.contains(loc, na=False))

    if masks:
        combined_mask = masks[0]
        for m in masks[1:]:
            combined_mask = combined_mask | m
    else:
        combined_mask = pd.Series([False]*len(contact_df))

    contact_subset = contact_df[combined_mask]

    # Apply filters on facility_type if available
    if filters and 'facility_type' in contact_df.columns:
        pattern = '|'.join(filters)
        filtered = contact_subset[contact_subset['facility_type'].astype(str).str.lower().str.contains(pattern, na=False)]
    else:
        if is_minor and 'facility_type' in contact_df.columns:
            filtered = contact_subset[~contact_subset['facility_type'].astype(str).str.lower().str.contains('jail|prison', na=False)]
        else:
            filtered = contact_subset

    # Juvenile
    juvenile_mask = False
    if 'county_name' in juvenile_df.columns:
        juvenile_mask = juvenile_df['county_name'].astype(str).str.lower().str.contains(loc, na=False)
    juvenile_subset = juvenile_df[juvenile_mask] if include_juvenile else pd.DataFrame()

    if is_minor and include_juvenile and not filters:
        results = pd.concat([juvenile_subset, filtered], ignore_index=True)
    else:
        results = pd.concat([filtered, juvenile_subset], ignore_index=True)

    return results

def display_results(df):
    import pandas as pd
    if df is None or df.empty:
        print("No matching facilities found.")
        return
    for _, row in df.iterrows():
        print()
        name = row.get('facility_name') or row.get('detention_center') or row.get('name') or "Unknown Facility"
        type_ = row.get('facility_type')
        if pd.isna(type_) or not type_:
            if 'juvenile' in str(name).lower():
                type_ = 'Juvenile Detention Center'
            else:
                type_ = 'Unknown'

        address = row.get('address', '')
        city = row.get('city', '')
        zip_code = row.get('zip_code', row.get('zipcode', ''))
        phone = row.get('phone') or row.get('phone_number') or 'No phone'
        website = row.get('website') or row.get('webpage') or 'N/A'

        def safe(x): return x if pd.notna(x) else ''
        address = safe(address); city = safe(city); zip_code = safe(zip_code)
        phone = phone if pd.notna(phone) else 'No phone'
        website = website if pd.notna(website) else 'N/A'

        print(f"{name} ({type_})")
        print(f"{address}, {city}, FL {zip_code}")
        print(f"Phone: {phone}")
        print(f"Website: {website}")
        print("-" * 40)
