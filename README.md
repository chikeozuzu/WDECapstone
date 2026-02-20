CP 328 (Capstone Project) — The Holiday Kitchen

Overview
--------
The Holiday Kitchen is a five-page front-end web application built with standard HTML, CSS, Bootstrap, and vanilla JavaScript (ES6). The site is a small, polished demonstration of front-end best practices, DOM manipulation, reusable JS functions, responsive layout, and accessible UI components.

Pages
-----
- `home.html` — Landing page with a festive banner and two content sections: "Welcome to the Holiday Kitchen" and "About the Holiday Kitchen."
- `recipe.html` — "Holiday Recipe Collections" with category cards and a dynamic recipe selection form that populates recipes by category and displays selected recipe details.
- `lab.html` — "The Holiday Power Lab," an experimental page with a scrollable table of common kitchen disasters and a tips & science column. Includes animations and transitions.
- `resources.html` — Policies and a "Request Resources" form allowing users to request PDF guides, videos, ingredient lists, equipment recommendations, and more; submissions are saved to `localStorage` for demo purposes.
- `contact.html` — Centralized contact form for feedback or information requests; submissions are validated and stored to `localStorage`.

Features & Implementation Notes
------------------------------
- Responsive layout using Bootstrap's grid and utility classes.
- Shared navigation, banner, and footer applied across all pages for consistent UX.
- ES6 JavaScript (arrow functions, const/let, template strings, modules style export) used in `index.js` and inline scripts to:
	- Highlight active navigation links.
	- Populate recipe options dynamically and handle form submission on `recipe.html`.
	- Store form submissions in `localStorage` on `resources.html` and `contact.html` (simulates a backend for demo purposes).
- Reusable CSS in `home.css` with theme variables, responsive rules, and animations/transitions for visual polish.
- Client-side validation and basic error handling in all forms; try/catch blocks protect against runtime failures in browsers that block localStorage.

Files of Interest
-----------------
- `home.html`, `recipe.html`, `lab.html`, `resources.html`, `contact.html` — pages of the application.
- `home.css` — shared CSS for layout, theme, and animations.
- `index.js` — site-wide JavaScript for navigation and simple utilities.
- `images/` — contains `contact.jpg`, `cozy-cabin.jpg`, and `north-pole.jpg` used in the banner and contact button.

How to Run Locally
------------------
1. From the project root, start a simple HTTP server to avoid cross-origin issues with modules/local files (Python example):

```bash
python -m http.server 8000
```

2. Open a browser and navigate to `http://localhost:8000/home.html`.

Testing the Forms
-----------------
- `recipe.html` — select a category and pick a recipe, set servings and dietary checkbox, then submit to see the result displayed on the page.
- `resources.html` — fill and submit the Request Resources form; entries are stored in `localStorage` under the key `resourceRequests` and a success message is shown.
- `contact.html` — submit the Contact Us form; entries are stored under `contactMessages` in `localStorage` and a success message is shown.

Notes & Next Steps
------------------
- Submissions are stored client-side for demo purposes; integrate a backend API to persist requests if needed.
- Accessibility could be improved further (ARIA attributes, focus management on dialog messages, keyboard navigation tests).
- If you want, I can add unit tests for JS utilities or migrate the storage to an API mock for more realistic testing.

Author
------
Chikezie Ozuzu — Project author and owner of the Holiday Kitchen demo.


