# NAVEQ LTD — Static Multi-Page Website

A fast, responsive, accessible HTML5/CSS3/vanilla JavaScript website for **NAVEQ LTD** (Company No. 17613976, registered in England & Wales, SIC 41202).

No build tools or heavy frameworks are required. You can open `index.html` directly in a browser or upload the contents of this folder to any static web host.

## File Structure

```text
naveq-ltd/
├── index.html              # Home page
├── about.html              # About Us & company details
├── director.html           # Meet the Director (Naveenkumar Manoharan)
├── services.html           # 8 domestic building services
├── projects.html           # Filterable projects gallery + lightbox
├── process.html            # 5-stage animated build timeline
├── why-choose-us.html      # Key commitments
├── testimonials.html       # Placeholder reviews section ([REPLACE])
├── faq.html                # Interactive FAQ accordion
├── contact.html            # Validated quote form + Google Map
├── privacy-policy.html     # UK GDPR Privacy Policy template
├── terms.html              # Website Terms of Use template
├── cookie-policy.html      # Cookie Policy + preference reset
├── sitemap.xml             # SEO sitemap
├── robots.txt              # Crawler instructions
├── css/
│   └── styles.css          # Design system, responsive layout, animations
├── js/
│   └── main.js             # Mobile menu, lightbox, filter, accordion, form validation, cookies
└── assets/
    └── images/             # Favicon & architectural SVG placeholders
```

## Editing Content & `[REPLACE]` Items

Search the folder for `[REPLACE]` to find every placeholder that should be updated with verified information before going live:

- **Director photo & bio** (`director.html`, `assets/images/director-placeholder.svg`)
- **Project photos & locations** (`projects.html`, `index.html`, `assets/images/project-*.svg`)
- **Insurance details** (`why-choose-us.html`)
- **Testimonials** (`testimonials.html`)
- **Warranty & payment terms** (`faq.html`, `process.html`)
- **Opening hours** (`contact.html`)
- **Social media URLs** (footer links in each HTML page)
- **Legal policy review** (`privacy-policy.html`, `terms.html`, `cookie-policy.html`)

## Replacing Images

1. Export real photographs as optimised `.webp` or `.jpg` files (keep hero under ~200 KB and gallery cards under ~120 KB).
2. Place them in `assets/images/`.
3. Update the `src="..."` paths (and `data-src="..."` in `projects.html`) along with meaningful `alt` text.

## Connecting the Quote Form

The form in `contact.html` includes full client-side validation (name, UK phone, email, project type, file upload size check up to 10 MB, and Privacy Policy consent). Currently, submitting shows a confirmation message without sending an email.

To receive submissions by email on a static host, choose one of:
- **Formspree** (`action="https://formspree.io/f/YOUR_ID" method="POST"`), or
- **Netlify Forms** (add `netlify` attribute to `<form>`), or
- A small custom server endpoint / PHP mailer on your hosting plan.

## Deploying to `www.naveqltd.co.uk`

### Option A: Cloudflare Pages / Netlify (Recommended — Free SSL)
1. Upload the contents of `naveq-ltd/` (or push to a Git repo connected to Netlify / Cloudflare Pages).
2. Set the custom domain to `www.naveqltd.co.uk` (and redirect `naveqltd.co.uk` to `www`).
3. Update DNS records at your domain registrar as instructed by the host.

### Option B: Traditional UK Web Hosting (cPanel / FTP)
1. Upload all files inside `naveq-ltd/` into your `public_html/` directory via FTP or File Manager.
2. Enable free SSL (Let's Encrypt / AutoSSL) and force HTTPS redirects.

### Post-Launch Checklist
- Verify `https://www.naveqltd.co.uk/sitemap.xml` and `robots.txt` load correctly.
- Submit `sitemap.xml` in Google Search Console.
- Run Google Lighthouse on mobile and desktop.
- Test the mobile sticky `Call` and `WhatsApp` buttons on a real phone.
