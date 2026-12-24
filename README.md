# Jason Dhaki's Portfolio

My personal site, designed as a "digital workshop": a 3D hero scene, an interactive map of my skills and a showroom of my projects, in English and French.

**Live site:** [jasondhaki-dev.vercel.app](https://jasondhaki-dev.vercel.app)

## Features

- 3D wireframe hero that follows the cursor
- Skill map laid out like a circuit board, where hovering over a skill lights up related ones
- Project showroom and a timeline of my education and experience
- English and French versions
- Contact form with bot detection, rate limiting and input checks
- Sitemap, robots file and link previews for search and sharing
- A hidden debug mode

## Tech stack

| Part | Tool |
| --- | --- |
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| 3D and motion | React Three Fiber, Drei, Framer Motion |
| Contact form | Resend, Vercel BotID |
| Hosting | Vercel |

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/jasondhaki/jasondhaki_portfolio.git
cd jasondhaki_portfolio
npm install
npm run dev
```

Open `http://localhost:3000`. The contact form needs `RESEND_API_KEY` in `.env.local`.

## Project structure

```
app/          Pages, contact form route, sitemap and robots file
components/   Hero scene, skill map, showroom, timeline and terminal
context/      Language switching
data/         My details, skills and projects
```

All the site's content lives in `data/`, so most updates don't touch a component.
