# Jason Dhaki's portfolio

My developer portfolio, in English and French: **[jasondhaki-dev.vercel.app](https://jasondhaki-dev.vercel.app)**

The hero is a 4-axis robot arm that solves its own joint angles to reach your cursor. Further down, a wiring map connects each skill to the projects that use it.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js with React Three Fiber, Resend and Vercel BotID.

## Run it

```bash
npm install
npm run dev
```

The contact form needs a [Resend](https://resend.com) key in `.env.local`:

```
RESEND_API_KEY=your-key
```

Before pushing:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

## Where things are

| Path | What it holds |
|---|---|
| `data/content.ts` | All page copy, in both languages. A missing translation is a type error. |
| `data/projects.ts` | Projects, their links, and the skills each one uses |
| `data/skills.ts` | Skills on the wiring map |
| `data/personal.ts` | Name, email, profile links and the site URL |
| `components/RobotArm.tsx` | The arm: inverse kinematics, gripper and idle routine |
| `components/SkillWires.tsx` | The wiring map |
| `app/(en)`, `app/(fr)/fr` | One root layout per language, so `<html lang>` is right |
| `app/api/send/route.ts` | Contact form endpoint: validation, rate limit and bot check |
| `app/globals.css` | Design tokens (Tailwind 4 reads its theme from here) |

To add a project, add an entry to `data/projects.ts`. Its wires on the skills map come from its `skills` list.

## Notes

- Both pages are static. Everything except the arm is in the HTML before any JavaScript runs.
- The arm stops rendering when it's off screen and holds still if the visitor prefers reduced motion.
- The Content Security Policy is in `next.config.ts`, with the reason it doesn't use nonces.
