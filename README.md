# Two Homes

A calm little app for kids who split time between two homes. Everything a kid enters lives
**on their own device** — no accounts, no server, nothing sent anywhere.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for Vercel: `npm run build` (output in `dist/`). It's a plain static site.

## What's built so far

The full onboarding slice and app shell, all sharing one on-device store:

- **Welcome** → **Pick Your Buddy** → **Colors** → **Meet your buddy** → **Your two homes** →
  **Review (with edit pencils)** → **All set** → **Home**
- **Home** hub with the three rooms + a settings gear
- **Settings / My Stuff** — change your buddy, colors, name, and homes anytime; gentle buddy
  hand-off greeting; and **Delete everything** (a real reset)
- **Back** remembers your place and choices; **Next** always works (gentle default buddy = Shelly)

## Stubbed (built next)

`Pack`, `Calendar`, and `Feelings` are friendly placeholders for now. Design notes:

- **Calendar** — spec is ready (kid's-eye view: tap a day → which home → done; named holidays;
  buddy narrates changes). Path A: local edits only, no two-parent server sync.
- **Feelings** — the most sensitive screen. Design it *before* building: on-device only, no
  crisis-detection or AI chat, always a gentle "talk to a trusted grown-up" off-ramp. Puffy's
  weather metaphor lives here.
- **Pack** — the packing ritual (the heart of the whole app).

## How it's wired

- `src/store.js` — the single source of truth. The **only** file that touches storage. Everything
  reads/writes through here. Versioned so future updates won't corrupt saved data.
- `src/StuffContext.jsx` — shares one store instance with every screen (`useMyStuff()`).
- `src/buddies.js` — the three companions: names, colors, and each one's voice lines.
- `src/App.jsx` — tiny flow controller (route + Back history + return-to-review editing).
- `src/screens/*` — one file per screen.
- `src/components/BuddyArt.jsx` — shows the character art, falls back to emoji if art isn't added yet.

## Add your art

Put `shelly.png`, `puffy.png`, `pip.png` in `public/buddies/`. See the note file there.

## Before you ship (privacy)

- Self-host the two fonts (currently loaded from Google's CDN in `index.html`) so nothing about
  the user leaves the app.
- Open DevTools → Network, use the app, and confirm there are **no** outbound requests carrying
  anything about the kid. That clean Network tab is your privacy proof.
