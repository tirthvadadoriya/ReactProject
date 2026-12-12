
# Creative Agency Portfolio

A responsive creative-agency portfolio built with React. It features a full-screen animated navigation, project showcases, and scroll-driven visuals on the agency page.

## Features

- Home page with background video and links to the main sections
- Agency page with a scroll-pinned team photo
- Projects page with animated project cards
- Full-screen navigation with animated hover effects
- Responsive layouts for different screen sizes

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- GSAP and `@gsap/react`
- React Router

## Getting Started

You will need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/agence` | Agency |
| `/projects` | Projects |

## Assets

The background video and fonts are served from `public/`. Project and team photos are loaded from remote URLs, so an internet connection is needed to display them.
