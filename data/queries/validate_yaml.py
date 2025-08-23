#!/usr/bin/env python
# coding: utf-8

# In[6]:


import yaml

def validate_yaml(file_path: str):
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = yaml.safe_load(f)

        if not isinstance(data, dict) or "queries" not in data:
            print("YAML file missing 'queries'.")
            return False

        errors = []
        for q in data["queries"]:
            # Validate mandatory fields
            for field in ["id", "question", "step", "tags", "action", "source_information_links"]:
                if field not in q:
                    errors.append(f"Falta el campo '{field}' en la query con id {q.get('id')}")
            
            # Validate links
            links = q.get("source_information_links", [])
            if not isinstance(links, list):
                errors.append(f"'source_information_links' debe ser una lista en la query con id {q.get('id')}")
            else:
                for link in links:
                    if not isinstance(link, str) or not link.startswith("http"):
                        errors.append(f"Link inválido en query con id {q.get('id')}: {link}")

        if errors:
            print("Errors in YAML:")
            for e in errors:
                print("   -", e)
            return False

        print("Valid YAML.")
        return True

    except yaml.YAMLError as e:
        print("Sintax error in YAML:")
        print(e)
        return False


if __name__ == "__main__":
    validate_yaml("master_duplicate.yaml")


# In[ ]:




