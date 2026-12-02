# 🎮 Budsin Games

A browser game portal with a console-style UI: 90+ games you can play instantly, with no downloads and no installs.

**Live site: <https://games.budsin.dev>**

![Version](https://img.shields.io/badge/version-7.6-purple)
![Frontend](https://img.shields.io/badge/frontend-React%2018-orange)
![Languages](https://img.shields.io/badge/UI-ES%20%7C%20EN%20%7C%20PT-blue)
![Status](https://img.shields.io/badge/status-active-brightgreen)

<p align="center"><img src="Snapshot18-1.jpg" alt="Budsin Games home screen" width="800" /></p>

## Features

- **90+ games** in the browser: action, idle/clicker, multiplayer and classics, including WebAssembly ports of larger titles.
- **Console-style home**: cover art, keyboard / gamepad navigation, favorites, recents, random pick and real-time search.
- **Three languages**: Spanish, English and Portuguese.
- **Favorites** and **"most played"** ranking (anonymous click counters in Firestore).
- **Budsin Pro** (optional): Google sign-in, no ads, cloud saves, themes. Billing runs through PayPal subscriptions.
- **Cover mode** (`public/classroom-hotkey.js`): hotkey or gesture that swaps the page for a configurable "work" look. Settings live at `/#/settings`.

### Companion apps

| App | Path | Code |
|---|---|---|
| **Budsin Music**: streaming client with lyrics, EQ, playlists and **DJ Juanjo**, an AI radio host that talks between songs | `/musica/` | `server/music/` |
| **Budsin Chat**: real-time chat (global, game rooms, class groups, DMs) with moderation | `/chat/` | `server/chat/` |
| **Budsin Proxy**: web proxy (InvisiProxy LTS) | `proxy.budsin.dev` | external |
| **PayPal service**: subscription status and webhooks | `/api/paypal/*` | `server/paypal/` |

## Tech stack

- **Frontend:** React 18, React Router 6 (hash routing), Vite 5. The build is written straight into `public/` and the home page is prerendered.
- **Games:** static HTML pages and folders under `public/` (flat layout, no `/games` directory).
- **Auth / data:** Firebase Auth (Google only) and Firestore.
- **Backends:** Bun/TypeScript (`server/music`, `server/chat`) and Python (`server/paypal`), behind Caddy on a VPS.
- **Hosting:** static files on GitHub Pages / Firebase Hosting, with Cloudflare in front.

## Getting started

Requirements: Node 20+.

```bash
git clone https://github.com/Juanjo3222/budsin-games-web.git
cd budsin-games-web/app
npm install
npm run dev      # Vite dev server for the React portal
```

Production build (writes to `../public/`):

```bash
mkdir -p /tmp/opencode
npm run build
```

Preview the result by serving `public/` with any static server (for example `npx serve ../public`). The games are plain static pages, so most of the site works without any backend.

### Running a backend service

Each service has its own `install.sh`, `env.example`, systemd unit and Caddy snippet:

```bash
cd server/music/app && bun install && bun test    # Budsin Music API
cd server/chat/app  && bun test                   # Budsin Chat server
python3 -I -m unittest discover -s server/paypal/tests
```

Secrets (API keys, PayPal secret, etc.) live only in `/etc/*.env` on the server and never in this repository.

## Project structure

```text
.
├── app/                 React source (Vite)
│   ├── src/             components, context, data (games.js), pages, styles
│   └── scripts/         prebuild / postbuild, game sync helpers
├── public/              deploy root: built portal, every game, covers, service worker
│   ├── react-assets/    generated JS/CSS
│   ├── musica/          Budsin Music web app
│   ├── chat/            Budsin Chat page + admin
│   └── <game>.html      one page (or folder) per game
├── server/              music, chat and paypal backends
├── docs/NOTES.es.md     detailed technical notes and full changelog (Spanish)
└── AGENTS.md            contributor / AI-agent rules for this repo
```

## Adding a game

1. Put the game in `public/<game-name>.html` (or a folder). It must be self-contained.
2. Add a cover image under `public/` (or `public/portadas/`).
3. Add an entry to `app/src/data/games.js` (`id`, `name`, `title`, `href`, `cover`, `type`, localized `category` / `label` / `desc`).
4. Rebuild the portal (see above) and update the changelog (below and `app/src/data/changelog.js`).

Read [`AGENTS.md`](AGENTS.md) first: it lists the rules every game page must follow (analytics, favicon, hotkey script, etc.).

## Documentation

The long-form notes (architecture, every service, deployment commands, legal and moderation decisions, per-version technical details) are in **[`docs/NOTES.es.md`](docs/NOTES.es.md)**, in Spanish.

## Changelog

Full history: [`docs/NOTES.es.md`](docs/NOTES.es.md#-changelog). The in-site "What's new" popup comes from `app/src/data/changelog.js`.

### v7.6
- **Geometry Dash, complete**: the real game (2.2091) via the Ale7208 web port, with official levels, level editor, online levels and saved progress. It opens fullscreen inside the site.
- **New games**: **Gamer's Mod** (Garry's Mod-style sandbox, not the official GMod) and **GTA Vice City** (card that opens a third-party port in a new tab, demo mode).
- **Fixes**: **Cuphead** works again and has a loading bar (about 1.3 GB on first load); **Rocket Goal** now uses nitro.car; **Budsin AI** has a new logo and points to `aif.budsin.dev`.
- **Cover mode rewrite**: several disguises (Docs, Classroom, Drive, Slides, Desmos, Khan Academy, GeoGebra or a custom URL), a panic key that jumps to another page, hide-on-tab-switch and gesture shortcuts. Configure it in Settings.
- **Easter egg**: a hidden entry shows up when you search for exactly "GTA VI".
- Small improvements to **Budsin Music** and **Budsin Chat**.

### v7.5
- Two new wasm.rip ports: **Meccha Chameleon** and **The Stanley Parable: Ultra Deluxe**.

## Disclaimer

Budsin Games is an access portal for web games. Every game belongs to its respective creators. Several titles are third-party ports hosted by their authors or mirrored under their own licenses; if you own one and want it removed, please get in touch.

## Contributing

Ideas and bug reports: <https://forms.gle/bUHTy8Lt6Kz1qkAx8>. Pull requests are welcome; please read [`AGENTS.md`](AGENTS.md) first.

## License

Site code is released under the MIT license. Third-party games and libraries keep their own licenses (the Budsin Music backend is AGPL-3.0, see `server/music/app/LICENSE`).

Made by **Budsin** · ⭐ star the repo if you like it.
