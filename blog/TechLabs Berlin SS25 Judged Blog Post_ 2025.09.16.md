## Project Overview

Our team developed a comprehensive legal information platform designed to help individuals navigate complex legal processes during high-stress situations. The primary challenge we addressed was the fragmented and difficult-to-access nature of basic but critical legal information.
Our targeted user base were families experiencing the arrest of a loved one who struggle to find help having basic understanding of their rights, court procedure, as well as contacts and resources available to them.
For early development and prototyping, we focused on residents of the American state of Florida.

Our solution provides a streamlined, user-friendly interface that guides users through relevant legal questions and connects them with location-specific contacts and resources. The platform serves as a digital bridge between citizens and the legal system, offering immediate access to essential information about rights, procedures, and professional legal assistance when time is most critical.

## Team Structure & Challenges

**Original Team:**
- UX Design: 2 members
- Web Development: 2 members (frontend and backend)
- Data Science: 2 members
- Deep Learning: 2 members

**Final Team:**
- David Bienvenue (UX Design)
- YunRong Jhan (UX Design)
- Emmanuel Ajimati (Web Development - Backend)
- Matias Haddad (Data Science)
- Rashmi Carol Dsouza (Mentor: DS)
- Etoniru "Elroy" Chibueze (Mentor: UX)

**Impact Statement:**

The departure of half our team members, including frontend developers and deep learning specialists, significantly affected our planned AI-powered features and required us to focus on core functionality and future scalable architecture. However, the remaining team adapted by prioritizing essential user experience elements and backend infrastructure, ensuring we could deliver a functional prototype that meets primary user needs.

## Problem Definition & Research

Our research identified a critical gap in accessible legal information during emergency situations. Users facing legal challenges often struggle with:
- Fragmented information across multiple government and legal websites
- Complex legal terminology that's difficult to understand under stress
- Lack of location-specific contact information and procedures
- Time-sensitive decision-making without adequate guidance

The platform addresses these pain points by consolidating essential legal information into a stepped, user-friendly interface optimized for mobile access in times of personal crisis.

## Solution Architecture

Our MVP focuses on a query-based system where users answer relevant questions about their legal situation and receive customized information and contacts. The architecture integrates three main components:

1. **User Input System:** Guided questionnaire to understand user's circumstances, specifically the county of arrest and whether the arrested individual is an adult or minor
2. **Information Retrieval:** Backend database with organized legal queries and location-specific responses
3. **Contact Directory (Prototype Only):** Comprehensive database of legal contacts including jails, courts, public defenders, and legal aid organizations

---

## Track Deep Dives

### UX Design Track

**User Research Methodology:**

Our user research focused on individuals facing immediate legal challenges, particularly those needing emergency contacts and rights information after arrest. We developed personas representing users in high-stress legal situations who require quick access to accurate, location-specific information.

**User Personas & Journey Mapping:**

[The completed user personas represent users helping a family member navigate the criminal justice system in Florida](https://github.com/TechLabs-Berlin/SS25-Judged/tree/main/ux/ux_b_making_personas/personas). These personas guided our design decisions around information hierarchy and interaction patterns, ensuring the most critical information appears first in user flows.

**Wireframing Process:**

We developed comprehensive wireframes addressing both content organization and mobile usability concerns.

Key wireframing decisions included:

- Prioritizing question order based on context-determined importance rather than user preference
- Addressing information length and readability on mobile devices
- Creating consistent navigation patterns across all page types
- Establishing reusable component structures for scalability

**Interactive Figma Prototype:**

Our interactive prototype features full user flow functionality from initial questions through contact discovery. The prototype includes:

- Complete user input flows with branching logic
- Integrated content for [all legal questions and corresponding answers](https://github.com/TechLabs-Berlin/SS25-Judged/blob/main/master/Judged%20Master%20Questions%20for%20All%20Teams%20Organization.yaml)
- Consistent design system with standardized spacing, titles, and navigation elements
- Mobile-optimized layouts for accessibility during crisis situations

**Usability Testing Results:**

We implemented unmoderated usability testing with a focus on users' ability to find contact information through the directory system. The testing plan was documented in a comprehensive Figma board, and we started to recruit participants for the unmoderated testing phase.
Testing aims to ensure clear navigation and consistent interaction patterns across different information categories.

**Design System & Components:**

Developed reusable component library including:

- Hamburger menu component for mobile navigation
- Standardized submit and share button components
- Consistent back button and search functionality across all pages
- Variable content templates for different contact types (jail, court, legal aid)

**Iteration & Refinement:**

Our design process included systematic iteration based on team feedback and prototype testing:

- Resolved collaboration challenges by establishing clear communication protocols
- Refined content organization and question categorization for improved comprehension
- Conducted comprehensive prototype debugging across 9 pages with multiple interaction points
- Aligned design elements and standardized spacing across the entire user interface


### Web Development Track

**Backend Architecture:**
Emmanuel established the database structure and Node.js/Express API system framework to support the query-based legal information system. The backend focuses on organizing legal queries and reference data with unique identifiers that correspond to specific user situations and location-based responses.

**Database Schema:**

The Mongoose ODM system uses a query-based architecture where "queries" represent umbrella terms for general legal questions, with "query IDs" representing specific steps or variations within each query. This structure allows the frontend to communicate effectively with the backend to retrieve appropriate legal information based on user input and selection.

**Integration Challenges:**

The team addressed the challenge of county-specific legal information by developing a flexible data structure that can accommodate location-based variations in legal procedures and contact information.

### Data Science Track

**Data Collection & Preparation:**

Collected and organized arrest records (CSV) and Florida city-county mappings (JSON), cleaned datasets by removing unused rows and handling missing values, and conducted web research to populate the master query-response document.

**Search Engine Development:**

Built a structured search system where user inputs (city or county) automatically retrieve related institutions or counties, enabling systematic delivery of organized legal query responses to the backend.

**Machine Learning Implementation:**

Developed a Random Forest classifier to predict crime categories from arrest data, including feature encoding, train/test data splitting, and model evaluation using accuracy scores and classification reports.

---

## Development Process & Methodology

The team adapted to significant member departures during scheduled weekly check-ins.

We used Slack huddles for coordination, with documented meeting notes tracking progress and action items. Our workflow emphasized:

- Weekly progress reviews focusing on core track requirements
- Flexible task distribution based on available team members
- Cross-track collaboration through shared documentation and GitHub integration
- Regular prototype iterations with systematic bug tracking

## Technical Challenges & Solutions

**1. Content Management Across Multiple Pages:**

Challenge: Maintaining consistent information and navigation across different legal information categories.

Solution: Developed a templating system with variable content sections while maintaining consistent navigation elements.

**2. Mobile Optimization for Crisis Situations:**

Challenge: Ensuring usability on mobile devices during high-stress legal situations.

Solution: Prioritized content hierarchy, simplified navigation, and focused on essential information accessibility.

**3. Team Coordination with Reduced Capacity:**

Challenge: Maintaining project momentum with 50% team member departure.

Solution: Focused on core deliverables, and adapted scope to ensure functional prototype completion.

## Key Learnings & Insights

**Technical Skills Gained:**

- Advanced Figma prototyping with complex user flows
- Cross-functional collaboration between UX, backend, and data science
- Component-based design system development
- Systematic usability testing implementation

**Collaboration Lessons:**

- Critical importance of establishing clear communication protocols
- Value of regular check-ins for maintaining project momentum
- Effective adaptation strategies when team composition changes
- Documentation practices that support continuity despite member departures

**Process Improvements Identified:**

- More frequent integration testing between tracks
- Structured feedback collection and implementation processes
- Earlier establishment of version control workflows

## Demo & Results

Our functional prototype successfully demonstrates the complete user journey from initial legal question input through contact information discovery. The system provides accurate, location-specific legal contacts and information for Orange County, Florida.

**Current Functionality:**

- Complete user input flow with legal situation assessment
- Dynamic contact directory with specialized information categories
- Consistent navigation and sharing functionality across all pages
- Mobile-optimized interface for accessibility during crisis situations

## Future Development

**UX Track:**

Complete usability testing and build high-fidelity prototype, sharpen visual design skills, and develop comprehensive case study for portfolio presentation.

**Web Development Backend:**

Deepen expertise in backend scalability and microservices architecture, contribute to open-source Node.js projects and backend communities, advance MongoDB skills (aggregation pipelines, indexing strategies), and pursue backend leadership opportunities.

**Data Science Track:**

Continue learning data science and machine learning through additional projects, experiment with real datasets, and gradually transition to more advanced ML models and applications.

**Project Scaling Considerations:**

- Database expansion for multi-state legal information
- API development for third-party integrations
- Advanced filtering options for specialized legal situations
- Multi-language support for diverse user populations

---

## Individual Contributions

### David Bienvenue - UX Design Lead
- Conducted [preliminary research to identify unique value proposition](https://github.com/TechLabs-Berlin/SS25-Judged/tree/main/ux/ux_a_researching_users/preliminary%20research)
- Managed [content organization and information architecture decisions](https://github.com/TechLabs-Berlin/SS25-Judged/blob/main/master/Judged%20Master%20Queries%20System%20Overview%20and%20Explainer_README.md)
- Developed design system standards
- Resolved collaboration challenges and established team communication protocols
- Collaborated on design consistency and mobile optimization

### YunRong Jhan - UX Design
- Led [wireframing and prototype development across all major page types](https://github.com/TechLabs-Berlin/SS25-Judged/tree/main/ux/ux_c_building_wireframes)
- Created user personas
- Developed interactive prototype components (menu, dropdowns, buttons)
- Coordinated usability testing logistics and participant recruitment
- Provided systematic prototype testing and feedback documentation

### Emmanuel - Backend Development
- Established [database structure and API framework](https://github.com/TechLabs-Berlin/SS25-Judged/tree/main/backend)
- Developed query-based information retrieval system
- Created integration protocols between frontend and backend systems

### Matias Haddad - Data Science
- Organized [legal query database and categorization system](https://github.com/TechLabs-Berlin/SS25-Judged/tree/main/data)
- Focused on core data science requirements despite team capacity changes
