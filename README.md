# ByteCraft Virtual Hackathon

Countdown and launch page for a three-day online hackathon by ByteCraft Club.
Stack: React, TypeScript, Vite, Tailwind CSS, Motion, Lucide.

## Run locally (Node 20.19+ or 22.12+)
    npm install
    npm run dev       # development server
    npm run build     # type check and production build in dist/
    npm run preview   # serve the build

## Structure
`src/config.ts` content, `src/countdown.ts` time logic, `src/components/` UI, `tests/` logic checks (`npm test`, Node 22.6+).

## Design
Charcoal violet surfaces, electric violet actions, cyan for progress and focus. Unbounded for headings and digits, Sora for text.
The signature element is the hour track: one tick per hackathon hour.

## Countdown
"Start the hackathon" begins the 72-hour countdown and "Reset countdown" returns it to 3 days.
The start is saved in the browser where the button was pressed. It does not reach other visitors.
To show the same countdown to everyone, set `startsAt` in `src/config.ts` and redeploy
(the start button is then hidden).

## Change the event
Edit `src/config.ts`. `startsAt` needs an offset (`2027-02-05T18:00:00+01:00`);
without one it is treated as not announced. To open registration, set
`registrationOpen: true` and fill `registrationUrl`.
To test the live or ended states, set `startsAt` to a past date, then restore it.

Social previews use `public/og.png` (a snapshot taken before a date was set; replace it if you like).

## Deploy on Vercel
Push to GitHub, then on vercel.com choose Add New > Project and import the repo.
The Vite preset is detected (build `npm run build`, output `dist`). No environment variables.

## Team
- Bakhouche Mohamed Qamar Eddine