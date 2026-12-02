# IIT Bro Sessions

A free learning hub for **IIT Bro** where students watch full recorded and live programming sessions (C++, Python, DSA) with notes, quizzes and the **Ask BRO** doubt solver right beside the video, so they learn on iitbro.com instead of leaving for YouTube.

**Live preview:** https://iitbro-sessions.vercel.app/
**Repository:** https://github.com/nirmit01/iitbro-sessions

![Sessions home](docs/home.png)

---

## Why this exists

IIT Bro's students mostly find programming sessions on YouTube, so the traffic and the relationship stay there. This page moves the viewing onto the IIT Bro website and turns it into lead generation:

1. **Pull traffic:** every session gets its own indexable page (title, description, transcript, video structured data) so Google sends students to iitbro.com.
2. **Capture leads softly:** the first 2 sessions of every course are free with no login. Notes, quiz and code unlock with one sign-in, and later sessions need an account.
3. **Keep students inside the product:** Ask BRO, coins, live classes and the WhatsApp community sit next to the video.

## Features

| Area | What it does |
| --- | --- |
| Sessions home | Hero with live stats, "Start here" shortcut, course cards with code previews, highlighted next live class |
| Course filter | All / C++ / Python / DSA filter placed beside the Courses heading |
| Session page | Video player, session title and meta, Ask BRO / Notes / Quiz / Code tabs, full course playlist, "Up next" card |
| Soft sign-up gate | Guests see locked Notes, Quiz and Code tabs and locked later sessions; signing in unlocks them |
| Coins | Earn-coins card on the session page (sign-in prompt for guests, balance for students) |
| WhatsApp community | "Join community" button in the left navbar, plus "Get notified" on the next live class |
| Sidebar | IIT Bro navigation with a new **Sessions** entry, collapsible on desktop, a scrolling top strip on phones |
| Glass UI | Blurred translucent panels, soft glows and gradient text, matching the latest IIT Bro look |
| SEO basics | Per-page title, description, canonical, Open Graph tags, favicon and `VideoObject` structured data |
| Accessibility | Skip link, visible keyboard focus, semantic landmarks, reduced-motion support |

## Screenshots

| Session page (desktop) | Session page (phone) |
| --- | --- |
| ![Session page](docs/session.png) | ![Mobile session page](docs/mobile.png) |

## Tech stack

- **HTML5, CSS3 and vanilla JavaScript.** No framework and no build step, so it can be reviewed and deployed in seconds.
- **CSS custom properties** for the theme, `backdrop-filter` for the glass effect, CSS Grid and Flexbox for layout.
- **SVG icon sprite** (`icons.svg`) shared by both pages.
- **Inter** from Google Fonts.
- **Vercel** for hosting (static deploy, automatic redeploy on every push to GitHub).

## Project structure

```
iitbro-sessions/
├── index.html      # Sessions home: hero, start here, courses + filter, next live class
├── session.html    # Session page: player, tabs, playlist, up next, coins
├── styles.css      # Theme tokens, glass components, layout, responsive rules
├── app.js          # Sign-in demo, sidebar collapse, course filter, tabs, session playlist
├── icons.svg       # SVG icon sprite
├── docs/           # README screenshots
└── README.md
```

## Run locally

Use a local web server. Opening the files by double-click will not load the icons.

```bash
git clone https://github.com/nirmit01/iitbro-sessions.git
cd iitbro-sessions

npx serve .
# or
python -m http.server 8000
```

Open the address it prints (for example `http://localhost:3000/index.html`).

## Deploy

The site is static, so any static host works. With Vercel, import the GitHub repo and click **Deploy**; every `git push` then redeploys automatically and every branch gets its own preview link.

## How it works

**Guest and signed-in states.** A single `guest` class on `<body>` controls what is locked. CSS shows or hides the sign-in prompts, the locked tabs and the lock icons from that one class, so connecting real authentication only means toggling it.

**Session pages.** `session.html?s=3` opens session 3. `app.js` holds the session list and fills in the title, number, duration, playlist state and "Up next" card. The first 2 sessions are free; tapping a locked one as a guest triggers sign-in.

**Responsive layout.** On desktop the video, the Ask BRO card and the right-hand column share the same top and bottom edges, and the playlist scrolls inside its card to fill the space. On phones the sidebar becomes a horizontal strip so the video appears on the first screen.

## Status

This is a **front-end prototype** built for team review. The layout, interactions and styling are complete. These parts are placeholders:

- [ ] Real video embeds (the player shows a placeholder)
- [ ] Real Google sign-in (the current sign-in is a browser-only demo toggle in `app.js`)
- [ ] Real session titles and durations (sessions 5 to 12 are placeholders)
- [ ] Ask BRO connected to the live backend
- [ ] Notes, Quiz and Code content and links
- [ ] WhatsApp community invite link (currently `https://chat.whatsapp.com/`)
- [ ] Per-session transcripts, titles and descriptions for SEO
- [ ] Analytics events: visit, sign-up click, session started, WhatsApp join

## Roadmap

1. **Launch:** real videos and sign-in, transcripts and per-session SEO, analytics.
2. **Engagement:** Ask BRO beside the video, quizzes, live-class reminders on WhatsApp or email, coins for learning.
3. **Depth:** run code in the browser, certificates, cross-links to MentorX and College Predictor, topic requests from students.

## Design process

The page was designed from a written feature plan, then a wireframe, then built and refined from the team's supervisor feedback: filter beside the courses, coins inside the session page, WhatsApp in the navbar, the next live class highlighted under the courses, aligned video and cards, and the glass UI.

## Author

**Nirmit** ([@nirmit01](https://github.com/nirmit01)), built for the IIT Bro team.

---

*Prototype for IIT Bro (Upskill Leverage Private Limited). Brand names and logos belong to their owners.*
