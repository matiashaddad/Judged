# SS25-Judged
SS25 Project | Judged
SS25-Judged: Arrest Information & Legal Help Tool

A simple and fast tool to help people in crisis navigate the aftermath of a loved one’s arrest, with clarity, speed, and empathy.

Slide Deck Presentation Link:
https://docs.google.com/presentation/d/153bpowM4C4RGGNIaIOjZk_Xe4Ia7fvNwRmLTZ23Ygow/edit?usp=sharing

⸻

Project Structure

1. Home Page (Landing Page)
	•	Goal: Offer a quick overview with the essential help a user needs.
	•	Features:
	•	Headline: “My brother has just been arrested. What am I asking Google?”
	•	Simple Input: Ask the user for their location (State) or case type.
	•	Start Button: “Help Me Understand This Situation”.
	•	Call-to-Action: “Find Answers” button that leads to questions or a legal search engine.
	•	Emergency Help: A visible link for urgent help, with contact info for local helplines, lawyers, and pro bono services.

2. Results Page (Where the Answers Appear)
	•	Goal: Provide clear, digestible answers.
	•	Features:
	•	Simple Filtering Engine: Users can filter case information by:
	•	Case Type (e.g., misdemeanor, felony, etc.)
	•	State/District (with a dropdown to select state)
	•	Year
	•	Keywords (e.g., “bail”, “fines”, “sentencing”)
	•	Case Outcome: Display possible outcomes for the arrest (based on location and case type).
	•	Suggested Legal Help: A section that shows available lawyers and legal aid resources, specifically in their region.
	•	What’s Next?: List steps after the arrest, from initial hearings to possible sentencing.

3. Chatbot Interface (Optional Feature)
	•	Goal: Create a conversational flow to guide users through their crisis with empathy.
	•	Features:
	•	A friendly chatbot that:
	•	Asks for the user’s location and case details.
	•	Suggests next steps.
	•	Provides simplified legal terms for common questions (e.g., “What is bail?” “What is a plea?”).
	•	Suggests resources like public defenders or pro bono services based on location.
	•	Chat Flow Example:
	1.	“I can help you find the next steps. Where are you located?”
	2.	“I can help you find a lawyer in your area, please provide your district.”
	3.	“Here are some steps you can take right now…”

⸻

Core Features for MVP (Must Have)
	•	Search and Filtering Engine:
	•	Filters for case outcomes (e.g., “sentencing”, “bail”, “fines”) based on:
	•	Case Type
	•	State/District
	•	Year (helps with precedent cases)
	•	Keywords (to find specific details like fines, court dates, etc.)
	•	Lawyer Finder:
	•	Suggest local legal aid, public defenders, and pro bono lawyers based on location and income.
	•	Clear Case Outcomes:
	•	Provide clarity on possible case outcomes, steps, fines, and procedures.
	•	Breakdown of processes for family members to follow after the arrest.

⸻

Features for Future (Should Have & Nice to Have)

Should Have:
	•	Case Timelines: Show how long cases typically take based on case type, state, and district.
	•	FAQ Section: Include the most commonly asked questions regarding arrests, bail, court procedures, etc.
	•	Cost Breakdown: Estimate potential bail costs, court fees, and attorney fees based on case type.

Nice to Have:
	•	Emotionally Supportive Content: Provide brief, compassionate messages for people going through a crisis.
	•	Additional Legal Resources: List more resources like non-profit legal help or legal clinics that provide free consultations.

⸻

UX/UI Considerations:
	1.	Minimal Design: Clean, clear, with easy navigation.
	2.	Empathy First: Use reassuring, non-technical language.
	3.	Fast Responses: Users are in crisis mode and need answers fast—ensure the app runs smoothly and the search results are immediate.
	4.	Accessibility: Large text, easy-to-read design, and simple language for easy access by everyone.

⸻

Tools/Tech Stack:
	1.	Frontend: HTML, CSS, JavaScript (React for dynamic behavior).
	2.	Search Engine: ElasticSearch for fast querying/filtering.
	3.	Chatbot: Implement with DialogFlow or Rasa for chatbot conversations.
	4.	Design: Figma for UI/UX wireframes, Material-UI for components.
	5.	Legal Data: Use open data sources or legal APIs (like Justia) for case information.

Next Steps:
	1.	Define data sources (case law, lawyer listings).
	2.	Create prototype using Figma or simple HTML/CSS templates.
	3.	Develop MVP: Focus on core features—filtering engine and lawyer finder.
	4.	User Testing: With a focus group to test empathy and clarity.
