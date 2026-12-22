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

## Railway hosting

The repository includes a Dockerfile using the official NGINX image. Railway builds it automatically, and NGINX listens on Railway's `PORT`. Only the HTML pages and `assets/` are copied into the public web directory. `railway.json` configures the deployment health check at `/healthz`; missing pages return HTTP 404.

To run the production server locally with Docker:

```bash
docker build -t raccoon-lane-website .
docker run --rm -p 8080:8080 raccoon-lane-website
```

Deploy from Railway's dashboard by creating a service from `RyanRGG/raccoon-lane-website`, or deploy this checkout with the [Railway CLI](https://docs.railway.com/cli):

```bash
railway login
railway init
railway up
railway domain
```

If the project already exists, run `railway link` instead of `railway init`. Choose or create the website service when prompted. Keep the default start command so the NGINX image's entrypoint can render the port configuration. No database, volume, application secrets, or separate build command is needed.

Check the generated Railway URL and its `/healthz` endpoint before connecting the custom domain. A CLI upload deploys this checkout; automatic deployments from future Git pushes require connecting the GitHub repository to the service in Railway.

### Connect raccoonlane.com from Namecheap

1. In the Railway service's **Settings > Networking**, add both `raccoonlane.com` and `www.raccoonlane.com` as custom domains. Alternatively, use `railway domain raccoonlane.com` and `railway domain www.raccoonlane.com` in the linked checkout.
2. Copy each domain's routing target and ownership verification record exactly as Railway supplies them. These values are generated for the service and must not be guessed or copied from an unrelated deployment.
3. If the domain uses Namecheap BasicDNS, PremiumDNS, or FreeDNS, open **Namecheap > Domain List > raccoonlane.com > Manage > Advanced DNS > Host Records**. If it uses other nameservers, edit the records at that DNS provider instead.
4. Add the following records with Automatic TTL:

| Type | Host | Value |
| --- | --- | --- |
| ALIAS | `@` | Routing target Railway supplies for `raccoonlane.com` |
| CNAME | `www` | Routing target Railway supplies for `www.raccoonlane.com` |
| TXT | Each verification host supplied by Railway | Matching verification value supplied by Railway |

Namecheap appends `.raccoonlane.com` to host fields, so enter only the relative verification host. For example, if Railway displays `_example.raccoonlane.com`, the Namecheap Host is `_example`; use the actual host Railway provides.

Replace only conflicting website records for `@` and `www` (including parking or URL redirects). Preserve mail records and unrelated subdomains. Do not use a root CNAME: Namecheap's ALIAS record supports the apex alongside records such as MX and TXT.

Wait for Railway to verify the routing and ownership records and issue HTTPS certificates. Both domains must be configured in Railway even though NGINX redirects `www` to `https://raccoonlane.com`, preserving the path and query string. Verify the root domain, the `www` redirect, all five pages, and the CSS, JavaScript, and logo after DNS propagation.

References: [Railway custom domains](https://docs.railway.com/networking/domains), [Railway domain command](https://docs.railway.com/cli/domain), [Namecheap ALIAS records](https://www.namecheap.com/support/knowledgebase/article.aspx/10128/2237/how-to-create-an-alias-record/).

### Enable HSTS after HTTPS verification

Leave `HSTS_ENABLED=0` until the apex, `www`, and all other web subdomains have reliable HTTPS and certificate renewal. Check the DNS inventory, including wildcard records. Future subdomains must support HTTPS too.

Set `HSTS_ENABLED=1` in Railway and redeploy. Run `curl -I https://raccoonlane.com/` and `curl -I https://www.raccoonlane.com/`. Verify that the 200 and 308 responses each include exactly one `Strict-Transport-Security: max-age=31536000; includeSubDomains` header. Disabling the flag stops sending the header but leaves previously cached policies in force until expiry.

## Contact form
The current contact form is intentionally backend-free. Submitting it opens a pre-filled email to `info@raccoonlane.com`. For production, it can later be connected to a form provider or a Raccoon Lane API endpoint.

## Light and dark modes

Keep light mode as the default for new pages and sites. Offer a visible dark mode switch in the header on desktop and mobile. The browser stores the visitor's explicit choice under the local storage key `site-theme` for this origin.

To reuse the switch, copy `assets/theme.js` and `assets/theme.css`. Load the script in the head before the main stylesheet so the saved theme applies before paint. Load the theme stylesheet after the main stylesheet. Include this button once in the header.

```html
<button type="button" data-theme-toggle aria-label="Dark mode" hidden></button>
```

For other designs, adapt the palette and component selectors in the theme stylesheet. Verify both modes on narrow and wide screens, including keyboard focus, form fields, logos and navigation. Check that a fresh visit starts in light mode and that switching themes persists across navigation and reloads.
