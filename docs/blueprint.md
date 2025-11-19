# **App Name**: World Adventure Holidays

## Core Features:

- Destination Search & Filtering: Allows users to search for destinations and filter based on categories, ratings, duration, and languages via the GetYourGuide API.
- Tour Package Display: Displays tour packages with images, titles sourced via the GetYourGuide API. Users can then click on a specific tour package in order to access a description of it.
- Tour Details: Fetches and displays complete details for a selected tour (from the GetYourGuide API), including highlights, inclusions, meeting point, languages, photos, and ratings.
- AI-Powered Itinerary Builder: Generates daily travel plans based on user inputs (destination, dates, interests, budget). Leverages an LLM tool to produce a structured itinerary including GetYourGuide tour suggestions. Users can edit, save, export, and share these itineraries.
- Enquiry Form: Allows users to submit enquiries via a contact form, including their name, email, phone, destination, desired dates, and message. Submitted enquiries are stored in Firestore.
- Admin Dashboard for Bookings and Enquiries: Provides a dashboard for administrators to manage bookings and enquiries, assign owners, set priority, and convert enquiries to bookings.
- Admin Tour Catalog Browser: Lets the administrator browse and book tours on behalf of the customer

## Style Guidelines:

- Primary color: Saturated blue (#99cd00), evokes feelings of trust and travel.
- Background color: Light blue (#E8EAF6), is visibly of the same hue as the primary color, but heavily desaturated. The result provides visual rest.
- Accent color: Purple (#508705), is analogous to the primary color. However, with much greater contrast, calls the eye.
- Body and headline font: 'PT Sans', a modern, clean, humanist sans-serif that supports a professional and inviting interface.
- Use consistent, clear icons to represent destinations, activities, and categories. Use filled icons for active states.
- Maintain a clean and structured layout across all pages. Use a grid system for consistent spacing and alignment.
- Use subtle animations and transitions to enhance user experience, such as loading indicators and smooth scrolling.