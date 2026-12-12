# Girls' Night Jeopardy — Christmas Edition

An interactive, single-page Jeopardy board for a one-night party. Built with
Next.js + Tailwind CSS, designed to match the original PDF/PPTX design.
No accounts, no database — all game state lives in the browser and resets on
refresh (which is fine, it's meant for one night).

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## How the game works

- **Start game** → **Pick a clue** board (5 categories × 100–600 points).
- Click a point value to open that clue. Click **Reveal answer** to flip the
  card over in 3D and show the answer. Click **Back to board**.
- Once a clue has been opened, its point-value button greys out on the board
  automatically — the host doesn't need to track which clues are used.
- **Final Jeopardy** button (bottom-right of the board) works the same way,
  with "MAKE A WAGER" / "UPDATE SCORES" badges instead of a point value.
- The host still keeps score themselves (phone/paper), same as the original.

## Editing the clues

All game content lives in one file: [`lib/gameData.ts`](lib/gameData.ts).
Each category has a `name`, a `color` (`"maroon"` or `"green"` — this drives
the alternating header colors), and 6 `clues`, each with a `value`,
`question`, and `answer`. Edit the text there and save — no other file needs
to change.

## Design notes

- Colors, fonts (Playfair Display for headlines, Inter for UI text), and
  layout are hardcoded in `tailwind.config.ts` and the components to match
  the reference PDF/PPTX in this folder.
- The start screen's right-hand photo panel is currently a placeholder
  gradient block (`components/StartScreen.tsx`) — drop a real photo in
  `public/` and swap it in if you want a picture there instead.
- The clue→answer reveal is a real 3D CSS flip (see `.flip-card` rules in
  `app/globals.css` and `components/CluePanel.tsx`).

## Pushing to GitHub

```bash
git init                      # if not already a git repo
git add -A
git commit -m "Initial commit"
```

Then create a new **empty** repository on GitHub (no README/license, since
this repo already has one), and:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## Deploying on Vercel

1. Go to https://vercel.com → **Add New Project**.
2. Import the GitHub repo you just pushed.
3. Leave all settings on their Next.js defaults (no environment variables,
   no custom build command needed) → **Deploy**.
4. Vercel gives you a production URL (e.g. `your-project.vercel.app`).

## Night-of checklist

1. Open the Vercel production URL in **Safari** on the iPhone/iPad you'll be
   AirPlaying from.
2. Start AirPlay mirroring to the TV.
3. Rotate to landscape for the best fit.
4. Do one test click-through (a clue, the flip, back to board) before guests
   arrive to confirm everything looks good on the big screen.
