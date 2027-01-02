# Yumika Software Web (`yumikasoftware.com`)

Official static website for **Yumika Software**, deployed on Cloudflare Pages.

## Structure

- `/` : Studio homepage and privacy standards
- `/dompetku/` : DompetKu landing page (ID/EN)
- `/dompetku/privacy/` : DompetKu privacy policy
- `/camedit/privacy/` : CamEdit privacy policy
- `/motofolio/` : Motofolio landing page and interactive cockpit preview (EN/ID)
- `/motofolio/privacy/` : Motofolio privacy policy
- `/motofolio/terms/` : Motofolio terms of use
- `/_headers` : HTTP security headers (HSTS, CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- `/_redirects` : Canonical 301 redirects (`www` to apex and legacy privacy paths)
- `/sitemap.xml` & `/robots.txt` : Search indexing configuration

Founder portfolio and CV are served at [zain.yumikasoftware.com](https://zain.yumikasoftware.com).
