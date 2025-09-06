#!/usr/bin/env python
# coding: utf-8

# In[32]:


import yaml
from difflib import SequenceMatcher
import re


# In[33]:


# Load yaml

def load_queries(file_path="data/queries/master_duplicate.yaml"):
    with open(file_path, "r", encoding="utf-8") as f:
        data = yaml.safe_load(f)
    return data["queries"]


# In[34]:


# Find links by step

def find_links_by_step(queries, step):
    results = []
    for q in queries:
        step_field = q.get("step", "")

        # Si es un string, lo comparamos directo
        if isinstance(step_field, str):
            if step_field.lower() == step.lower():
                results.extend(q.get("source_information_links", []))

        # Si es lista, verificamos si 'step' está dentro de ella
        elif isinstance(step_field, list):
            if any(s.lower() == step.lower() for s in step_field):
                results.extend(q.get("source_information_links", []))

    return results


# In[35]:


# Find links by keywords

def find_links_by_keyword(queries, keyword):
    results = []
    for q in queries:
        if keyword.lower() in q.get("question", "").lower():
            results.extend(q.get("source_information_links", []))
    return results


# In[47]:


# Find links by tag

def find_links_by_tag(queries, keyword):
    results = []
    for q in queries:
        tags = [t.lower() for t in q.get("tags", [])]
        if keyword.lower() in tags:
            results.extend(q.get("source_information_links", []))
    return results


# In[49]:


# Interactive main function

def main():
    queries = load_queries()

    print("Judged Prototype")
    print("What are you searching? (ej: 'bail', 'rights', 'inmate search')")
    print("Write 'exit' to exit.\n")

    while True:
        user_input = input("What do you want to search?: ").strip()
        if user_input.lower() == "exit":
            print("Bye!")
            break

        # Search by step
        links = find_links_by_step(queries, user_input)

        # If not in step, search by keyword
        if not links:
            links = find_links_by_keyword(queries, user_input)

        # If not, search by tags
        if not links:
            links = find_links_by_tag(queries, user_input)

        # Show results
        if links:
            print("\nRelevant links:")
            for l in links:
                print(f"   - {l}")
        else:
            print("No information found.\n")


# In[51]:


if __name__ == "__main__":
    main()


# In[ ]:




