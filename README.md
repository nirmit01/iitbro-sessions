# IIT Bro Sessions page (prototype v3)

Static site: HTML, CSS and a little JS. No build step.
Files: index.html, session.html, styles.css, app.js, icons.svg

## Run locally (use a local server, not double-click: icons load from icons.svg)
    npx serve .
    # or: python -m http.server 8000   -> http://localhost:8000/index.html

## Deploy
Push to GitHub; Vercel redeploys automatically.

## Changes in v3 (supervisor feedback)
- Course filter now sits at the right of the "Courses" heading
- Coins card moved into the session (course) page
- "Join community" (WhatsApp) is in the left navbar
- "Next live class" is a highlighted card under the courses
- Session page: video, Ask BRO card and right column share the same top and bottom edges
- Glass UI (blur, translucent cards, soft glow) on the shell, hero and cards

## Before launch
- [ ] Replace https://chat.whatsapp.com/ with the real community invite link (index.html, session.html)
- [ ] Put the real video embed inside .player in session.html
- [ ] Replace the demo sign-in in app.js (setSigned) with real Google sign-in
- [ ] Replace SESSIONS placeholder data in app.js (titles, durations) with real data
- [ ] Per-session titles, descriptions, canonical URLs, transcripts for SEO
- [ ] Connect Ask BRO and the Notes / Quiz / Code links
- [ ] Analytics events: visit, sign-up click, session started, WhatsApp join
