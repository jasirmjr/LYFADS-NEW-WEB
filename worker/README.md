# LYF ADS admin backend (Cloudflare Worker + R2)

The admin panel (`/admin`) saves everything to one Cloudflare R2 bucket. There is no database:

- **Uploaded images and videos** go to `media/…` in the bucket.
- **Site content** goes to `content/works.json` (the `/work` page: categories, sub-categories, works) and `content/portfolio.json` (the home page "From workflow to output" section).
- Every publish also keeps a dated backup in `content/history/`, so a bad edit can be restored.
- **Website enquiries** are emailed to you (through [Resend](https://resend.com)), and the visitor's WhatsApp opens with their details typed in, ready to send to your number.

This Worker sits between the website and R2, so the R2 keys and the admin password never appear in the website code. The website itself can stay on any host.

## One-time setup

You need a Cloudflare account (free) and a Resend account (free).

### 1. Create the R2 bucket and deploy the Worker

```bash
cd worker
npm install
npx wrangler login                          # opens the browser to sign in to Cloudflare
npx wrangler r2 bucket create lyfads-media
```

Edit `wrangler.toml`:

- `ALLOWED_ORIGINS`: your website address(es), e.g. `https://lyfads.com,https://www.lyfads.com`
- `LEAD_TO_EMAIL`: the inbox that should receive enquiries

Set the secrets. Each command asks you to type the value:

```bash
npx wrangler secret put ADMIN_PASSWORD     # the admin panel password: use a long, unique one
npx wrangler secret put SESSION_SECRET     # any long random string (40+ characters)
npx wrangler secret put RESEND_API_KEY     # from resend.com → API Keys
```

Deploy:

```bash
npx wrangler deploy
```

Wrangler prints the Worker URL, e.g. `https://lyfads-cms.<your-account>.workers.dev`.

### 2. Connect the website

In the project root, copy `.env.example` to `.env` and set:

```
VITE_CMS_API_URL=https://lyfads-cms.<your-account>.workers.dev
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

Rebuild and redeploy the website (`npm run build`). On your host's dashboard, add the same two
variables to its environment settings too, so its builds include them.

### 3. Use it

Open `https://your-site/admin`, sign in with `ADMIN_PASSWORD`, edit, then click **Publish to website**.
Changes show on the site within about a minute.

The first time you open each editor, it shows the website's current built-in content. Your first
publish copies that content into R2 together with your changes.

## About lead emails

With the default sender `onboarding@resend.dev`, Resend only delivers to the email address you
signed up to Resend with. To send to any address, or to use a sender like `leads@lyfads.com`, verify
your domain in Resend and set `LEAD_FROM_EMAIL` in `wrangler.toml`.

## Testing locally

```bash
cd worker
printf 'ADMIN_PASSWORD=choose-one\nSESSION_SECRET=any-long-random-string\n' > .dev.vars
npx wrangler dev          # runs on http://localhost:8787 with a local, simulated R2
```

Then set `VITE_CMS_API_URL=http://localhost:8787` in `.env` and restart `npm run dev`.
Local data lives in `worker/.wrangler/` and is separate from the real bucket.

## Limits

- Uploads: up to 95 MB per file (Cloudflare's free-plan request limit is 100 MB). Compress longer videos first.
- Allowed uploads: jpg, png, webp, gif, avif images, and mp4, webm, mov videos.
- Admin sign-in lasts 12 hours. Changing `ADMIN_PASSWORD` or `SESSION_SECRET` signs everyone out.
- Removing an image in the admin panel takes it off the website but leaves the file in R2.
