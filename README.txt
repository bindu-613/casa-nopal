# Casa Nopal static website design

Serve this folder as the site root: python3 -m http.server 8000
Open http://localhost:8000, not index.html via file://.

This is the frontend design only. Booking, table-order, contact, catering and newsletter interactions are browser-only demonstrations. They do not create real reservations, send emails, reach a kitchen or take payment. Stored demo data stays in this browser. The WordPress prompt provides the operational backend separately.

All images, fonts and motion code are local. Assembly downloads need internet once. External navigation links (map, social, mail and telephone) need the appropriate service; the optional map iframe needs internet only after Load map is clicked. The rest of the site renders offline when served locally.

Fictional restaurant details and AI-generated photography. Preserve 25 HTML pages and all included styles/scripts. CSS and JS are shared, and each dish and article has its own URL.

