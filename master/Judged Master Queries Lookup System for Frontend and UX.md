# Judged Master Queries Lookup System for Frontend and UX

Version: 2025.08.26

Description: Complementary Overview for Lookup Reference for UX and Frontend Teams

Note: Please see bottom of document for preliminary reference dictionaries for faster front-end implementation

## ARREST & BAIL

***Combined User Default, Optional Filter Not Engaged***

### Priority  1 - Start with This:
> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Selects "01 Start with This".

> matching indexes of `corresponding_steps: [arrest | bail]` and `corresponding_steps_priority_levels: [1]` (anticipating conflicts for flagging)

- query_id_stepped_10101: "What are our rights?"
- query_id_stepped_10201: "How do I find out where my family member is?"
- query_id_stepped_10301: "How do I contact my family member in jail?"
- query_id_stepped_10601: "Do I need a lawyer?"

### Priority  2 - Do this next:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Selects "02 Do This Next".

> matching indexes of `corresponding_steps: [arrest | bail]` and `corresponding_steps_priority_levels: [2]` (anticipating conflicts for flagging)

- query_id_stepped_10501: "What is my family member charged with?"
- query_id_stepped_10701: "How do I find out if a public defender can be assigned?"
- query_id_stepped_11001: "How does bail work?"
- query_id_stepped_11101: "What's the timeline before our trial?"
- query_id_stepped_11201: "What happens after someone is arrested?"

### Priority  3 - Good to Know:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Selects "03 Good To Know".

> matching indexes of `corresponding_steps: [arrest | bail]` and `corresponding_steps_priority_levels: [3]` (anticipating conflicts for flagging)

- query_id_stepped_10801: "How do we find a lawyer if we have limited financial means?"
- query_id_stepped_10901: "How do I find a lawyer that we can afford?"
- query_id_stepped_11801: "What are the possible outcomes for these charges?"
- query_id_stepped_11601: "What do we do if my family member does not fluently speak English?"
- query_id_stepped_11502: "How do I get updates about our case?"

### Priority  4 - Frequently Asked:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Selects "04 Frequently Asked Questions".

> matching indexes of `corresponding_steps: [arrest | bail]` and `corresponding_steps_priority_levels: [4]` (anticipating conflicts for flagging)

- query_id_stepped_10401: "Can I contact the jail where my family member is held?"
- query_id_stepped_11302: "What happens after someone is released on bail?"
- query_id_stepped_20101: "Are there local organizations near me that can help?"
- query_id_stepped_20201: "Can I come back to this page to get more information?"
- query_id_stepped_20301: "How can I share this page with a family member?"
- query_id_stepped_20401: "How do I know that your website is accurate and up-to-date?"
- query_id_stepped_20501: "What other languages is your site offered in?"

---

## ARREST ONLY

***Applying Arrest and Bail's Optional Top Filter "ARREST ONLY"***


### Priority  1 - Start with This:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "ARREST ONLY".

> User Then Selects "01 Start with This".

> matching indexes of `corresponding_steps: [arrest]` and `corresponding_steps_priority_levels: [1]`


- query_id_stepped_10101: "What are our rights?"
- query_id_stepped_10201: "How do I find out where my family member is?"
- query_id_stepped_10301: "How do I contact my family member in jail?"
- query_id_stepped_10601: "Do I need a lawyer?"

### Priority  2 - Do this next: # UPDATED: 2025.08.29


> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "ARREST ONLY".

> User Then Selects "02 Do This Next".

> matching indexes of `corresponding_steps: [arrest]` and `corresponding_steps_priority_levels: [2]`

- query_id_stepped_10501: "What is my family member charged with?"
- query_id_stepped_10701: "How do I find out if a public defender can be assigned?"
- query_id_stepped_11001: "How does bail work?"
- **MOVED AFTER** query_id_stepped_11101: "What's the timeline before our trial?" # UPDATED: 2025.08.29
- query_id_stepped_11201: "What happens after someone is arrested?"

### Priority  3 - Good to Know: # UPDATED: 2025.08.29

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "ARREST ONLY".

> User Then Selects "03 Good to Know".

> matching indexes of `corresponding_steps: [arrest]` and `corresponding_steps_priority_levels: [3]`

- query_id_stepped_10801: "How do we find a lawyer if we have limited financial means?"
- query_id_stepped_10901: "How do I find a lawyer that we can afford?"
- **MOVED BEFORE** ~~query_id_stepped_11101~~ # UPDATED: 2025.08.29
- query_id_stepped_11801: "What are the possible outcomes for these charges?"
- query_id_stepped_11601: "What do we do if my family member does not fluently speak English?"

### Priority  4 - Frequently Asked:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "ARREST ONLY".

> User Then Selects "04 Frequently Asked Questions".

> matching indexes of `corresponding_steps: [arrest]` and `corresponding_steps_priority_levels: [4]`

- query_id_stepped_10401: "Can I contact the jail where my family member is held?"
- query_id_stepped_11302: "What happens after someone is released on bail?"
- query_id_stepped_20101: "Are there local organizations near me that can help?"
- query_id_stepped_20201: "Can I come back to this page to get more information?"
- query_id_stepped_20301: "How can I share this page with a family member?"
- query_id_stepped_20401: "How do I know that your website is accurate and up-to-date?"
- query_id_stepped_20501: "What other languages is your site offered in?"

---

## BAIL ONLY

***Applying Arrest and Bail's Optional Top Filter "BAIL ONLY"***

### Priority  1 - Start with This:

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "BAIL ONLY".

> User Then Selects "01 Start With This".

> matching indexes of `corresponding_steps: [bail]` and `corresponding_steps_priority_levels: [1]`

- query_id_stepped_10102: "What are our rights?"
- query_id_stepped_10201: "How do I find out where my family member is?"
- query_id_stepped_10301: "How do I contact my family member in jail?"
- query_id_stepped_10602: "When should I get a lawyer?"

### Priority  2 - Do this next: # UPDATED: 2025.08.29

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "BAIL ONLY".

> User Then Selects "02 Do This Next".

> matching indexes of `corresponding_steps: [bail]` and `corresponding_steps_priority_levels: [2]`

- query_id_stepped_10701: "How do I find out if a public defender can be assigned?"
- **MOVED AFTER** query_id_stepped_11201: "What happens after someone is arrested?" # UPDATED: 2025.08.29
- query_id_stepped_11001: "How does bail work?"
- query_id_stepped_11101: "What's the timeline before our trial?"
- **DELETED** ~~query_id_stepped_11403~~ # UPDATED: 2025.08.29

### Priority  3 - Good to Know: # UPDATED: 2025.08.29

> On the Legal Procedure Overview page, user selects "Arrest and Bail".

> User Then Applies the "Arrest and Bail" Top Filter to Choose "BAIL ONLY".

> User Then Selects "03 Good to Know".

> matching indexes of `corresponding_steps: [bail]` and `corresponding_steps_priority_levels: [3]`

- **DELETED** ~~query_id_stepped_10501~~ # UPDATED: 2025.08.29
- query_id_stepped_10801: "How do we find a lawyer if we have limited financial means?"
- query_id_stepped_10901: "How do I find a lawyer that we can afford?"
- query_id_stepped_11801: "What are the possible outcomes for these charges?"
- query_id_stepped_11602: "What do we do if my family member does not fluently speak English?"
- query_id_stepped_11502: "How do I get updates about our case?"

### Priority  4 - Frequently Asked: # UPDATED: 2025.08.29


> User Then Applies the "Arrest and Bail" Top Filter to Choose "BAIL ONLY".

> User Then Selects "04 Good to Know".

> matching indexes of `corresponding_steps: [bail]` and `corresponding_steps_priority_levels: [4]`

- **MOVED BEFORE** ~~query_id_stepped_11201~~ # UPDATED: 2025.08.29
- query_id_stepped_11302: "What happens after someone is released on bail?"
- query_id_stepped_20101: "Are there local organizations near me that can help?"
- query_id_stepped_20201: "Can I come back to this page to get more information?"
- query_id_stepped_20301: "How can I share this page with a family member?"
- query_id_stepped_20401: "How do I know that your website is accurate and up-to-date?"
- query_id_stepped_20501: "What other languages is your site offered in?"

---

## APPEAR

### Priority  1 - Start with This:

> On the Legal Procedure Overview page, user selects "First Court Appearance".

> User Then Selects "01 Start with This".

> matching indexes of `corresponding_steps: [appear]` and `corresponding_steps_priority_levels: [1]`

- query_id_stepped_10103: "What are our rights in court?"
- query_id_stepped_10602: "When should I get a lawyer?"
- query_id_stepped_10701: "How do I find out if a public defender can be assigned?"
- query_id_stepped_11403: "What happens at a first court appearance?"

### Priority  2 - Do this next:

> On the Legal Procedure Overview page, user selects "First Court Appearance".

> User Then Selects "02 Do This Next".

> matching indexes of `corresponding_steps: [appear]` and `corresponding_steps_priority_levels: [2]`

- query_id_stepped_10201: "How do I find out where my family member is?"
- query_id_stepped_10303: "How do I contact my family member during trial?"
- query_id_stepped_11001: "How does bail work?"
- **NEW** query_id_stepped_11101: "What's the timeline before our trial?"
- query_id_stepped_11503: "How do I get updates about our case?"

### Priority  3 - Good to Know:

> On the Legal Procedure Overview page, user selects "First Court Appearance".

> User Then Selects "03 Good To Know".

> matching indexes of `corresponding_steps: [appear]` and `corresponding_steps_priority_levels: [3]`

- query_id_stepped_10501: "What is my family member charged with?"
- query_id_stepped_10801: "How do we find a lawyer if we have limited financial means?"
- query_id_stepped_10901: "How do I find a lawyer that we can afford?"
- query_id_stepped_11101: "What's the timeline before our trial?"
- query_id_stepped_11801: "What are the possible outcomes for these charges?"
- query_id_stepped_11603: "What do we do if my family member does not fluently speak English?"
- query_id_stepped_11903: "How can I support my family member as they prepare for court?"

### Priority  4 - Frequently Asked:

> On the Legal Procedure Overview page, user selects "First Court Appearance".

> User Then Selects "04 Frequently Asked Questions".

> matching indexes of `corresponding_steps: [appear]` and `corresponding_steps_priority_levels: [4]`

- query_id_stepped_11703: "What if my family member can't understand what's happening in court?"
- query_id_stepped_20103: "Are there local organizations near me that can help?"
- query_id_stepped_20201: "Can I come back to this page to get more information?"
- query_id_stepped_20301: "How can I share this page with a family member?"
- query_id_stepped_20401: "How do I know that your website is accurate and up-to-date?"
- query_id_stepped_20501: "What other languages is your site offered in?"

---

## PREPARE

### Priority  1 - Start with This:

> On the Legal Procedure Overview page, user selects "Prepare for Trial".

> User Then Selects "01 Start with This".

> matching indexes of `corresponding_steps: [prepare]` and `corresponding_steps_priority_levels: [1]`


- query_id_stepped_10104: "What are our rights during trial?"
- query_id_stepped_10602: "When should I get a lawyer?"
- query_id_stepped_11101: "What's the timeline before our trial?"
- query_id_stepped_11504: "How do I get updates about our case?"

### Priority  2 - Do this next:

> On the Legal Procedure Overview page, user selects "Prepare for Trial".

> User Then Selects "02 Do This Next".

> matching indexes of `corresponding_steps: [prepare]` and `corresponding_steps_priority_levels: [2]`

- query_id_stepped_10701: "How do I find out if a public defender can be assigned?"
- query_id_stepped_11801: "What are the possible outcomes for these charges?"
- query_id_stepped_11604: "What do we do if my family member does not fluently speak English?"

### Priority  3 - Good to Know: # UPDATED: 2025.08.29

> On the Legal Procedure Overview page, user selects "Prepare for Trial".

> User Then Selects "03 Good To Know".

> matching indexes of `corresponding_steps: [prepare]` and `corresponding_steps_priority_levels: [3]`

- query_id_stepped_10201: "How do I find out where my family member is?"
- query_id_stepped_10303: "How do I contact my family member during trial?"
- query_id_stepped_10501: "What is my family member charged with?"
- query_id_stepped_10801: "How do we find a lawyer if we have limited financial means?"
- **DELETED** ~~query_id_stepped_10901~~ # UPDATED: 2025.08.29
- query_id_stepped_11903: "How can I support my family member as they prepare for court?"
- query_id_stepped_20103: "Are there local organizations near me that can help?"

### Priority  4 - Frequently Asked:

> On the Legal Procedure Overview page, user selects "Prepare for Trial".

> User Then Selects "04 Frequently Asked Questions".

> matching indexes of `corresponding_steps: [prepare]` and `corresponding_steps_priority_levels: [4]`

- query_id_stepped_11704: "What if my family member can't understand what's happening in court?"
- query_id_stepped_20201: "Can I come back to this page to get more information?"
- query_id_stepped_20301: "How can I share this page with a family member?"
- query_id_stepped_20401: "How do I know that your website is accurate and up-to-date?"
- query_id_stepped_20501: "What other languages is your site offered in?"


## Reference Dictionaries for Faster Front-End Implementation # UPDATED: 2025.08.29

Here are the dictionaries for each legal step with priorities and their corresponding query_id_stepped lists:

``` markdown
legal_steps_queries = {
    "ARREST_AND_BAIL": {
        1: ["query_id_stepped_10101", "query_id_stepped_10201", "query_id_stepped_10301", "query_id_stepped_10601"],
        2: ["query_id_stepped_10501", "query_id_stepped_10701", "query_id_stepped_11001", "query_id_stepped_11101", "query_id_stepped_11201"],
        3: ["query_id_stepped_10801", "query_id_stepped_10901", "query_id_stepped_11801", "query_id_stepped_11601", "query_id_stepped_11502"],
        4: ["query_id_stepped_10401", "query_id_stepped_11302", "query_id_stepped_20101", "query_id_stepped_20201", "query_id_stepped_20301", "query_id_stepped_20401", "query_id_stepped_20501"]
    },

    "ARREST_ONLY": { # UPDATED: 2025.08.29
        1: ["query_id_stepped_10101", "query_id_stepped_10201", "query_id_stepped_10301", "query_id_stepped_10601"],
        2: ["query_id_stepped_10501", "query_id_stepped_10701", "query_id_stepped_11001", MOVED AFTER: "query_id_stepped_11101", "query_id_stepped_11201"],
        3: ["query_id_stepped_10801", "query_id_stepped_10901", MOVED BEFORE: 11101, "query_id_stepped_11801", "query_id_stepped_11601"],
        4: ["query_id_stepped_10401", "query_id_stepped_11302", "query_id_stepped_20101", "query_id_stepped_20201", "query_id_stepped_20301", "query_id_stepped_20401", "query_id_stepped_20501"]
    },

    "BAIL_ONLY": { # UPDATED: 2025.08.29
        1: ["query_id_stepped_10102", "query_id_stepped_10201", "query_id_stepped_10301", "query_id_stepped_10602"],
        2: ["query_id_stepped_10701", MOVED AFTER: "query_id_stepped_11201", "query_id_stepped_11001", "query_id_stepped_11101", DELETED: 11403],
        3: [DELETED: "query_id_stepped_10501", "query_id_stepped_10801", "query_id_stepped_10901", "query_id_stepped_11801", "query_id_stepped_11602", "query_id_stepped_11502"],
        4: [MOVED BEFORE: 11201, "query_id_stepped_11302", "query_id_stepped_20101", "query_id_stepped_20201", "query_id_stepped_20301", "query_id_stepped_20401", "query_id_stepped_20501"]
    },

    "APPEAR": {
        1: ["query_id_stepped_10103", "query_id_stepped_10602", "query_id_stepped_10701", "query_id_stepped_11403"],
        2: ["query_id_stepped_10201", "query_id_stepped_10303", "query_id_stepped_11001", "query_id_stepped_11503"],
        3: ["query_id_stepped_10501", "query_id_stepped_10801", "query_id_stepped_10901", "query_id_stepped_11101", "query_id_stepped_11801", "query_id_stepped_11603", "query_id_stepped_11903"],
        4: ["query_id_stepped_11703", "query_id_stepped_20103", "query_id_stepped_20201", "query_id_stepped_20301", "query_id_stepped_20401", "query_id_stepped_20501"]
    },

    "PREPARE": { # UPDATED: 2025.08.29
        1: ["query_id_stepped_10104", "query_id_stepped_10602", "query_id_stepped_11101", "query_id_stepped_11504"],
        2: ["query_id_stepped_10701", "query_id_stepped_11801", "query_id_stepped_11604"],
        3: ["query_id_stepped_10201", "query_id_stepped_10303", "query_id_stepped_10501", "query_id_stepped_10801", DELETED: 10901, "query_id_stepped_11903", "query_id_stepped_20103"],
        4: ["query_id_stepped_11704", "query_id_stepped_20201", "query_id_stepped_20301", "query_id_stepped_20401", "query_id_stepped_20501"]
    }
}
```
