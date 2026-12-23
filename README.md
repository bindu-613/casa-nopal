# Casa Nopal

A multi-page website for a fictional Mexican restaurant and mezcalería in Jubilee Hills, Hyderabad. It is built with plain HTML, CSS and JavaScript, with no framework and no build step.

**Live demo:** <https://casa-nopal.onrender.com>

![Casa Nopal home page](docs/home.png)

> **Portfolio demo.** Casa Nopal is not a real restaurant. Bookings, orders and enquiries are saved only in the visitor's browser and are never sent anywhere.

## Features

- **25 pages:** home, menu, 14 dish pages, reservations, catering, journal with 4 articles, about and contact, and a 404 page
- **Reservation flow:** party size, date, time and seating, then a confirmation with a calendar file to download
- **Menu filters:** vegetarian, vegan and gluten free
- **Motion:** smooth scrolling, scroll-driven scenes, a hero image trail and page reveals, all reduced for visitors who prefer less motion
- **Live opening status:** "Open now" follows Hyderabad time
- **Cookie preferences:** a working consent panel that remembers the visitor's choice
- **Responsive layout:** designed for desktop and mobile
- **Local assets:** images, fonts and scripts are all served from this repo

## Tech

| Part | Used |
|---|---|
| Markup | HTML with schema.org structured data |
| Styling | CSS custom properties, one shared stylesheet |
| Behaviour | Vanilla JavaScript |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis), bundled locally |
| Fonts | Fraunces and Archivo, self-hosted |

## Run it locally

You need Python 3, or any other static file server.

```bash
git clone https://github.com/bindu-613/casa-nopal.git
cd casa-nopal
python -m http.server 8000
```

Open <http://localhost:8000>. Opening `index.html` directly will not work, because links start from the site root.

## Project structure

```
casa-nopal/
├── index.html            Home
├── 404.html
├── about/                Story, hours, map and contact form
├── menu/                 Menu, plus one folder per dish
├── reservations/         Booking flow
├── catering/             Packages, FAQ and enquiry form
├── blog/                 Journal, plus one folder per article
├── assets/
│   ├── css/site.css      All styles
│   ├── js/site.js        Navigation, motion, filters and forms
│   ├── js/booking.js     Reservation flow
│   ├── js/lenis.min.js   Smooth scrolling
│   ├── fonts/fonts.css   Font definitions
│   └── *.webp, *.woff2   Images and font files
├── docs/                 README screenshot
├── robots.txt
└── sitemap.xml
```

## Deploy

On Render, create a **Static Site** with these settings:

| Setting | Value |
|---|---|
| Branch | `main` |
| Build Command | leave blank |
| Publish Directory | `.` |

The site must be served from the root of a domain, not from a subfolder.

## Limitations

- There is no backend, so no booking, order, email or payment is real.
- The booking times shown as full are simulated.
- The phone number and email addresses are placeholders.
- Every page is marked `noindex`, so search engines are asked not to list the demo.
- The interactive map and outbound links need an internet connection.

## Credits

The original design, code and AI-generated photography come from a Casa Nopal website template by [UiChemy](https://uichemy.com). This version moves the restaurant to Hyderabad, with updated copy, address, map, structured data and time zone handling.
