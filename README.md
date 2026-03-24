# Minimal Portfolio Site

This project is a clean portfolio site inspired by the sparse, image-first aesthetic of [noahpdillon.com](https://noahpdillon.com/).

It is now configured for:
- Public deployment
- Custom domain
- Private admin portal for uploading media

## Local development

```bash
npm install
npm run dev
```

## Content source

Your site content lives in:
- `src/content/portfolio.json`

This file contains:
- `siteMeta` (name, tagline, footer)
- `mediaItems` (photos/videos)

## Private media/admin portal

This project includes Decap CMS at:
- `/admin`
- Config file: `public/admin/config.yml`

To use the portal in production:
1. Deploy to Netlify.
2. In Netlify dashboard, enable **Identity**.
3. In Identity settings, enable **Git Gateway**.
4. In Identity registration settings, set invite-only (or disable open signup).
5. Invite only your email as an admin user.
6. Visit `https://yourdomain.com/admin` and log in.

After login, you can upload media and edit portfolio entries without editing code manually.

## Public website for everyone to view

Deploy this repo to Netlify (recommended with the included `netlify.toml`):
- Build command: `npm run build`
- Publish directory: `dist`

Once deployed, anyone with your URL can view the portfolio.

## Use your own domain name

After deployment:
1. Buy/use your domain from a registrar (Namecheap, Cloudflare, GoDaddy, etc.).
2. In Netlify site settings, add your custom domain.
3. Update your DNS records at your registrar to point to Netlify.
4. Wait for DNS + SSL to finish propagating.

Then your site will be live on your own domain.

## Build command

```bash
npm run build
```
