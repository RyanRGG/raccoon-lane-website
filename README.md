# Raccoon Lane Software Website

A responsive static website for Raccoon Lane Software.

## Pages
- `index.html` — Home
- `services.html` — Services
- `process.html` — Idea-to-support development process
- `about.html` — Company / experience
- `contact.html` — Contact form that opens the visitor's email client

## Run locally
Open `index.html` directly in a browser, or use any local static web server.

Example with Python:
```bash
python -m http.server 8080
```
Then browse to `http://localhost:8080`.

## Deploy
This site is suitable for GitHub Pages, Netlify, Cloudflare Pages, Namecheap static hosting, or any standard web server.

## Contact form
The current contact form is intentionally backend-free. Submitting it opens a pre-filled email to `rggryang@gmail.com`. For production, it can later be connected to a form provider or a Raccoon Lane API endpoint.
