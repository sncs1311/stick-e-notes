# Stick-e-notes

Sticky notes on an endless canvas, right in your browser. Put every idea somewhere, then find it where you left it.

## What it can do
- **Endless canvas:** pan and zoom with no edges, plus a minimap and a Back to centre button.
- **Notes you can shape:** colors, fonts, sizes, highlights, lists and checkboxes. Click once to select a note, again to open and edit it.
- **Shapes and arrows:** boxes, stars, speech bubbles and straight, curved or elbow arrows you can bend and rotate.
- **Travel points and outline:** save places on the canvas and glide back to them. A hover sidebar lists every note by its first line, grouped by travel point.
- **Tidy by design:** select many items with a box (or Ctrl+drag, or press and hold on touch), then move or recolor them together. Snap guides show pixel gaps.
- **Your way:** view and edit modes, dark mode, a color wheel for the canvas, undo and redo, and a first-run tutorial.
- **Yours to keep:** boards save to your account, with templates, search, and export and open as files.

## Run it
It's plain HTML, CSS and JavaScript with no build step. Run locally with `npx serve .`.
Without Supabase keys it runs in demo mode: any email works and boards stay in that browser.

## Files
- `index.html`, `signup.html`: home page, sign in and the dashboard
- `canvas.html` and `extra.js`: the board
- `dash.js`: home page and dashboard extras
- `store.js`: saving and loading, `config.js`: your keys, `schema.sql`: the database
- `site.css`, `icon.svg`

## Set up accounts (Supabase)
1. Create a project and run `schema.sql` in the SQL Editor.
2. Put the project URL and the publishable key in `config.js`. Never use the secret key.
3. Under Authentication, set your site URL and turn on Google and GitHub if you want them.

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel, choose the "Other" preset and deploy.

Tip: Alt skips snapping while you drag, and Esc clears a selection.