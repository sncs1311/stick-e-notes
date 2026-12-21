# Stick-e-notes
Sticky notes on an endless canvas, in your browser.

## Features
- Pan, zoom (10–400%), minimap, back to centre, named travel points
- Colored notes with fonts, sizes, bold, italic, underline, strike, highlight, lists, alignment
- Over 20 shapes, straight, curved and elbow arrows, images, rotation
- View and Edit modes, undo and redo, first-run tutorial
- Templates, canvas search, autosave
- Email, Google and GitHub sign-in

## Tech
Plain HTML, CSS and JavaScript (no build step), Supabase for accounts and data, Vercel for hosting.

## Files
`index.html` home and projects, `signup.html` new accounts, `canvas.html` + `extra.js` the board, `dash.js` home extras, `store.js` data, `config.js` keys, `schema.sql` database.

## Setup
1. Run `schema.sql` in the Supabase SQL editor.
2. Put the project URL and publishable key in `config.js` (never the secret key).
3. Set your site URL and enable providers under Supabase Authentication.
4. Import the repo in Vercel with the "Other" preset.

Run locally with `npx serve .`