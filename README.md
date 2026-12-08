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

## Contact form
The current contact form is intentionally backend-free. Submitting it opens a pre-filled email to `raccoonlanesoftware@gmail.com`. For production, it can later be connected to a form provider or a Raccoon Lane API endpoint.
