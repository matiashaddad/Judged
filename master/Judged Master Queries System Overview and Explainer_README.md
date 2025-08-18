# Judged Master Questions System Overview

The corresponding resource (`Judged Master Questions for All Teams Organization.yaml`) contains the **MASTER_QUERY document**, which is the **single source of truth** for all user-facing legal Q&A content.

The data structure defines **questions, their variations, related steps, tags (search terms), and conditional logic** (e.g., county-specific answers, third-party links).

* * * * *

## Core Concepts

### MASTER_QUERY_xxx
Each entry (`MASTER_QUERY_101`, `MASTER_QUERY_102`, etc.) represents a **user query topic**.
Within each, there may be multiple **stepped sub-queries** (`query_id_stepped_XXXXX`) for specific stages (e.g., arrest, bail, court appearance).

* * * * *

### Steps (Process Stages)
The legal process is broken into **three main stages**:

1. **Arrest and Bail** → `["arrest", "bail"]`
2. **First Court Appearance** → `["appear"]`
3. **Prepare for Trial** → `["prepare"]`

These values are stored in `corresponding_steps` and define where a query applies.

* * * * *

### Priority Levels
Each query has a **priority level** inside its step.

The `corresponding_steps_priority_levels` **match the order of `corresponding_steps`**.

They tell the frontend how to **group and sort queries** when loading questions and answers.

- `01` → **Start with This**
- `02` → **Do this next**
- `03` → **Good to Know**
- `04` → **Frequently Asked**


**Example:**
```json
{
  "corresponding_steps": ["arrest", "bail", "appear"],
  "corresponding_steps_priority_levels": [01, 01, 02]
}

```

-   For **arrest** and **bail**, this query is in *Start with This*.

-   For **appear**, this query is in *Do this next*.

* * * * *

### Tags (Search Terms)

-   Keywords/synonyms that allow the frontend **search bar** to match user input with the correct queries.

-   Example: `"rights in court"`, `"defendant rights"`, `"constitutional rights"`.

* * * * *

### Conditional Flags

-   **`county_change_answer`** → The answer differs by county (the frontend has gathered this info when the user entered their info on the landing page).

-   **`step_change_question_wording`** → The question text changes depending on the step.

-   **`step_change_answer`** → The answer text changes depending on the step.

-   **user_directed_to_third_party** → Answer requires providing the user with a link to an external resource.

* * * * *

## User Journey (Wireframe Flow)

1.  On the user input page, the user enters their city → the input prompts the frontend to determine the corresponding county.

2. The system prompts the user to confirm the city and **corresponding county**.

3.  **The Legal Procedure Overview Page loads** → user selects where in the process they need help:

    -   01 Arrest and Bail → `["arrest", "bail"]`

    -   02 First Court Appearance → `["appear"]`

    -   03 Prepare for Trial → `["prepare"]`

4.  **Frontend fetches queries** for that step.

5.  **Queries are grouped by priority level**:

    -   01 Start with This

    -   02 Do this next

    -   03 Good to Know

    -   04 Frequently Asked

* * * * *

## Project Responsibilities Overview


### Frontend Responsibilities

1.  **Always fetch Q&A dynamically** from backend (never hardcode text).

2.  **Pass parameters** in every API call, including county information:

    -   Step (page user is on)

    -   Search term(s) (from search bar, mapped to `tags_for_query`)

    -   County

3.  **Render conditionally**:

    -   Include county-specific info if `county_change_answer = true`.

    -   Load third-party resource box if `user_directed_to_third_party = true`.

    -   Use `corresponding_steps_priority_levels` to group & sort answers.


* * * * *

### Backend Responsibilities

1.  **Load & Store MASTER_QUERY** in a database.

2.  **API Endpoints**

    -   `GET /api/questions`\
        **Parameters:**

        -   `step` (e.g., `appear`)

        -   `tags` (comma-separated, e.g., `rights`)

        -   `county` (where applicable)

    **Example:**

    ```
    GET /api/questions?step=appear&tags=rights
    ```

3.  **Filtering Logic**

    -   Match queries where:

        -   `corresponding_steps` includes the step

        -   AND at least one `tags_for_query` matches the search terms

    -   Apply conditional flags before returning.

4.  **Response Format**

    ```
    {
      "id": "10103",
      "question": "What are our rights in court?",
      "answer": "In Florida court, you have the right to...",
      "tags": ["constitutional rights", "rights in court", "courtroom rights"],
      "priority": 1
    }
    ```



* * * * *

### Data Science Responsibilities

**Organize & update the answer database** in coordination with Backend.

1.  **Data Organization**

    -   Store answers in a structured format (general, county-specific, third-party links).

    -   Match everything to `query_id_stepped_xxxxx`.

2.  **Data Updates**

    -   Build simple update mechanisms with backend.

    -   Add or replace county-specific answers where rules differ.

    -   Check that `source_links` and `third_party_links` are working.

3.  **Support Backend**

    -   Provide clean data files/tables for backend load.


4.  **Quality Checks**

    -   Ensure every question has at least one answer.

    -   Flag missing answers, broken links, outdated county info.

    -   Coordinate fixes with backend before publishing.

5.  **Search Improvements** (*Post-MVP / Optional*)

    -   Review `tags_for_query` coverage.

    -   Add new tags as needed.

    -   Confirm search tags integrate correctly with backend logic.

* * * * *

### UX Responsibilities

**Keep Master Query Document and this document updated** in communication and coordination with all teams.

1.  **Balanced, User-Friendly Site Structure**

    -   Ensure that the `corresponding_steps` and `corresponding_steps_priority_levels` are accurate and integrate into a balanced, consistent user experience

    -   Match everything to `query_id_stepped_xxxxx`.

2.  **User-Friendly Questions and Answers**

    -   Provide guidance, clarification, and assistance to Data Science ensuring that generated responses contribute to a ***consistent, simple, and reassuring*** experience in all use-case scenarios.

3.  **Additional Wireframing and Prototyping**

    -   Explore and clearly define how current wireframe pages `Contact Directory`, `Your Rights`, and `Finding A Lawyer` can be simplified for all teams by leveraging answers prepared for corresponding `query_id_stepped_###` (MASTER_QUERIES 101 - 109, 115, 116-117 201)


* * * * *

## Example Flow (*Preliminary*)

**User is on "First Court Appearance" step and searches "rights".**

1.  Frontend sends:

    ```
    GET /api/questions?step=appear&tags=rights
    ```

2.  Backend filters `MASTER_QUERY_101 → query_id_stepped_10103`.

3.  Flags applied:

    -   **step_change_question_wording = true** → Use `"What are our rights in court?"`

    -   **step_change_answer = true** → Use step-specific "court rights" answer.

4.  Backend returns JSON:

    ```
    {
      "id": "10103",
      "question": "What are our rights in court?",
      "answer": "In Florida court, you have the right to...",
      "tags": ["constitutional rights", "rights in court", "courtroom rights"],
      "priority": 1
    }
    ```


* * * * *

## Dev Guidelines


-   **Backend**: treat MASTER_QUERY as a **lookup table**. No full-text search required.

-   **Frontend**: never store text locally; always use backend responses.

-   **Team Rule**: If MASTER_QUERY changes, frontend reflects updates automatically.
