# brightclimb.com: go-live steps

Checked 2026-12-15: brightclimb.com shows a Hostinger "parked domain" page. Email is Google Workspace (MX records point to Google). Do not touch MX or TXT records.

## 1. GitHub (about 3 minutes)

1. Create the repo: https://github.com/new, name **brightclimb-site**, **Public**, nothing else checked. Claude pushes the site.
2. After the push: repo **Settings → Pages**.
   - Source: **Deploy from a branch**, Branch **main**, folder **/ (root)**, Save.
   - Custom domain: **brightclimb.com**, Save. (The CNAME file in the repo sets this too.)
3. Recommended, stops domain takeover: your profile **Settings → Pages → Add a domain → brightclimb.com**. GitHub shows a TXT record (`_github-pages-challenge-brightclimbmail`). Add it in Hostinger as a TXT record, then click Verify.

## 2. Hostinger DNS

hPanel → **Domains → brightclimb.com → DNS / Nameservers → DNS records**.

Delete these (they point at Hostinger's parking page):

| Type | Name | Current value |
|---|---|---|
| A (or ALIAS) | @ | 88.223.87.51 |
| A (or ALIAS) | @ | 147.79.79.43 |
| AAAA | @ | 2a02:4780:4c:ca65:31c3:c457:a70e:60c6 |
| AAAA | @ | 2a02:4780:4d:65ea:a9f0:3652:335d:af8e |
| CNAME | www | www.brightclimb.com.cdn.hstgr.net |

If Hostinger shows a single ALIAS/CDN record for @ instead of the A and AAAA lines, delete that. If it has a "CDN" toggle for the domain, turn it off.

Add these (TTL: leave default):

| Type | Name | Points to |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | brightclimbmail.github.io |

Leave every MX, TXT (SPF, Google verification, DKIM) and any other record exactly as it is.

Values verified against GitHub's docs: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 3. HTTPS

- Back in repo Settings → Pages, wait for "DNS check successful" (minutes to a few hours).
- GitHub then issues a free certificate. Tick **Enforce HTTPS** as soon as the box is clickable. It can take up to 24 hours to appear.
- Enforce HTTPS makes every http:// visit redirect to https://, so browsers never show "Not secure".
- If it stays grey after 24 hours: clear the Custom domain field, Save, type brightclimb.com again, Save. That restarts the certificate request.
- www.brightclimb.com redirects to brightclimb.com automatically.

## 4. Four settings to fill in (top of the script in index.html)

```
BOOKING_URL   set: Google Calendar "Bright Climb intro call" (connect@brightclimb.com), 15 min, Mon-Thu 6:30-8pm + Sat 9-11am ET, 24h notice
FORM_ENDPOINT Formspree form URL (free plan, 50 submissions/month): https://formspree.io
EMAIL         set to connect@brightclimb.com (change if leads should go elsewhere)
PHONE         call/text number shown on the site
```

Until BOOKING_URL and FORM_ENDPOINT are filled: "Book a call" scrolls to the contact form, and the form opens the visitor's email app with their message addressed to connect@brightclimb.com.
