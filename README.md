# Stick-e-notes

Sticky notes on an endless canvas, right in your browser. Put every idea somewhere, then find it where you left it.

## What it can do
- **Endless canvas:** pan and zoom with no edges, plus a minimap and a Back to centre button.
- **Notes you can shape:** colors, fonts, sizes, highlights, lists and checkboxes. Click once to select a note, again to open and edit it.
- **Code blocks:** dark Roboto Mono blocks with six themes, language colors for about 20 languages, line numbers and a copy button.
- **Diagrams:** about 100 labelled shapes for flowcharts, ERD, UML, sequence diagrams, BPMN, network and cloud, plus database tables and UML classes, and arrows with crow's foot, diamond and triangle ends that attach anywhere along a shape's edge.
- **Shapes and arrows:** boxes, stars, speech bubbles and straight, curved or elbow arrows you can bend and rotate.
- **Travel points and outline:** save places on the canvas and glide back to them. A hover sidebar lists every note by its first line, grouped by travel point.
- **Tidy by design:** select many items with a box (or Ctrl+drag, or press and hold on touch), then move or recolor them together. Snap guides show pixel gaps.
- **Your way:** view and edit modes, dark mode, a color wheel for the canvas, undo and redo, and a first-run tutorial.
- **Yours to keep:** boards save to your account, with templates, search, and export as vector SVG, vector PDF or a canvas file. Open canvas files from the dashboard.

## Run it
It's plain HTML, CSS and JavaScript with no build step. Run locally with `npx serve .`.
Without Supabase keys it runs in demo mode: any email works and boards stay in that browser.

## Files
- `index.html`, `signup.html`, `home.css`, `dash.js`: home page, sign in and the dashboard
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

## Security
- `config.js` holds only the **publishable** key. It is public by design. Your data is protected by Row Level Security in Supabase, so a person can only read or change their own boards.
- Never put the `service_role` or secret key, or your database password, in this repo.
- Run `schema.sql`, `storage.sql` and `security.sql` once. `security.sql` removes access for signed-out visitors, caps canvas size and includes queries that show whether your setup is correct.
- `vercel.json` adds security headers, including a Content Security Policy. If something stops working after a deploy, check the browser console for a blocked request.
- In Supabase Authentication, turn on email confirmation and leaked-password protection.