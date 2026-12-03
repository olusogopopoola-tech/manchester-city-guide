# Discover Manchester - Weeks 1-4 course-aligned website

## Start
Open `index.html` through VS Code Live Preview. The navigation connects Home, Attractions,
My Places, About, Contact and Details. `photo-credits.html` records image licensing.

## IMPORTANT: seven REAL photographs
The webpage first tries these local filenames inside `media/`: `cathedral.jpeg`, `museum.jpeg`,
`park.jpeg`, `gallery.jpeg`, `library.jpeg`, `quays.jpeg`, `manchester-skyline.jpeg`.
If you have already downloaded real Manchester JPG photos, COPY all seven here with these filenames.
If the local files are absent, the code automatically attempts the previously chosen real photographs
from Wikimedia Commons **online**. An internet connection is needed for that fallback.
If online access also fails, the original local SVG illustrations are displayed. This ZIP does not
claim to contain original JPEG photographs: they are not part of the provided source archive.
Keep `photo-credits.html` with the website to preserve photographer attribution and licences.

## Project files
- `index.html` Home and rotating photographs
- `attractions.html` search and category filters
- `favourites.html` add/remove saved places; saved in browser storage
- `about.html` city background, list, definition list, visitor table and photographs
- `contact.html` labelled form with front-end validation
- `details.html` longer attraction information
- `css/mobile.css` base mobile-first, Box Model, typography, layout, forms and cards
- `css/desktop.css` media queries for wider layouts
- `js/data.js` array of six attraction objects and their photo sources
- `js/main.js` beginner-friendly DOM code and event listeners

## What is working
Search as you type, category filters, show/hide information, save/remove favourites, live count,
mobile menu, basic form validation and image rotation all run in plain JavaScript.
The contact form validates locally; **it does not send enquiries or store them on a server**.
A real messaging service would need an approved server-side service and suitable privacy safeguards.

## Teaching alignment
Week 1: HTML headings, paragraphs, images, links, ordered/unordered lists, table, form structure, semantic tags.
Week 2: CSS selectors, classes, box model, flexbox, spacing, colours, table and list styling.
Week 3: mobile-first CSS, viewport, media queries, responsive images, keyboard-friendly navigation.
Week 4 Session 1: getElementById(), querySelectorAll(), textContent, setAttribute(), DOM elements/events.
Week 4 Session 2: addEventListener(), event object, preventDefault(), arrays, filter(), forEach(),
currentIndex++, if statements and setInterval(). Browser storage is the one optional added technique.

## Test in Chrome
Try search `museum`, choose `Park`, reset to `All`, save two attractions, navigate to
My Places, remove one, expand information, submit invalid/valid forms, resize to phone width,
click the slideshow button. Use F12 > Console to check for errors.

## Academic integrity
This is a lecturer-owned teaching reference. Students should develop, personalise and explain
individual original assessed submissions consistent with the module brief.
