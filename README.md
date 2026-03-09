# OnlinePortfolioV3

Modernized portfolio focused on data science, fraud analytics, and employer-ready presentation quality.

## What's included

- Full migrated project library from V2 (Coding, CAD, Photoshop) plus fraud-focused professional impact entries.
- Recruiter-friendly filtering by track, category, search term, and featured-only toggle.
- Responsive modern UI with reusable project cards, status badges, and media previews.
- Security and quality defaults (`rel="noopener noreferrer"`, semantic structure, structured metadata).
- SEO-ready head tags (Open Graph, Twitter cards, canonical, JSON-LD Person schema).

## Local development

```bash
npm install
npm run dev
```

App runs on `http://localhost:3001`.

## Build

```bash
npm run build
npm run preview
```

## AWS Amplify deployment

1. Connect this repo/folder in Amplify Hosting.
2. Use the included `amplify.yml` build settings.
3. Confirm SPA rewrite rule points all non-file routes to `/index.html` (200 rewrite).
4. Keep `customHttp.yml` in the repo root so Amplify applies security response headers.

## Secure document setup

1. Keep sensitive files out of `public/assets` (anything in `public` is publicly accessible after deploy).
2. Store resume/transcript in a private S3 bucket (Block Public Access enabled).
3. Expose controlled access links and set them in environment variables:
   - `VITE_SECURE_RESUME_URL`
   - `VITE_SECURE_TRANSCRIPT_URL`
4. Recommended: point these to a secure backend endpoint that returns short-lived signed URLs.
5. If secure URLs are not set, the site will show "Request Resume/Transcript" mail links instead of public file links.

## Notes

- External links use `rel="noopener noreferrer"`.
- Layout is responsive across desktop and mobile.
- Resume/transcript links are controlled by `VITE_SECURE_RESUME_URL` and `VITE_SECURE_TRANSCRIPT_URL`.
