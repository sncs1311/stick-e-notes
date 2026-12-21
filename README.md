# Stick-e-notes
Sticky notes on an infinite blueprint canvas. Plain HTML, no build step.

## Run locally
`npx serve .` (without keys it runs in demo mode: any email/password, saved in this browser)

## Accounts (Supabase)
1. Create a project at supabase.com and run `schema.sql` in the SQL editor.
2. Put the project URL and anon/publishable key in `config.js`. Never use the secret/service key.
3. Authentication > Providers: enable Google, GitHub, Apple (Apple needs a paid Apple Developer account).
4. Authentication > URL Configuration: set your Vercel URL (and localhost for testing).

## GitHub
    git init && git add . && git commit -m "Stick-e-notes"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/stick-e-notes.git
    git push -u origin main

## Vercel
Add New > Project, import the repo, framework preset "Other", Deploy.
