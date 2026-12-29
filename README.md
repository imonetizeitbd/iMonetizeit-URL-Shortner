# ShortLink by Monir Hasan — Free Custom Domain & Emoji URL Shortener

**Live Free URL Shortener:** [https://rent-girls.online/](https://rent-girls.online/)

A fast, database-free, client-side URL shortener built for affiliate, SmartLink, and CPA campaigns. Supports custom aliases, emoji/punycode domains, QR code generation, local visit tracking, and zero hosting cost.

**Author & Branding:** [Monir Hasan](https://monirimonetizeit.com) ([@imonetizeitbd](https://github.com/imonetizeitbd))

---

## Features

- **100% Free & Database-Free:** Runs directly in the browser using `localStorage` — no server or database maintenance needed.
- **Custom Domain & Emoji Support:** Works with custom and punycode emoji domains (e.g., `https://rent-girls.online/`).
- **Custom URL Aliases:** Create clean custom slugs or generate random aliases instantly.
- **Affiliate & CPA Campaign Links:** Built-in support for affiliate codes and campaign links.
- **Local Click Tracking & History:** Track click counts and visit history **on the current browser only** (stored in `localStorage`). Note: this is local-only tracking and does not track clicks from other users or devices.
- **QR Code Ready:** Generate scannable QR codes for shortened URLs.
- **One-Click Copy:** Copy shortened links instantly.

> **Important Note on Analytics:** Because this tool is 100% client-side with no backend, click counts and visit history are stored only in the browser where the link was created. They are **not** global analytics and will not reflect clicks from visitors on other devices. For real cross-device analytics, a backend or third-party tracker is required.

---

## Live Demo

Try the free URL shortener now:
- **Live Site:** https://rent-girls.online

---

## Project Structure

```text
iMonetizeit-URL-Shortner/
├── index.html          # Main application interface
├── style.css           # Styling and responsive themes
├── script.js           # Client-side shortening & tracking logic
├── test-redirect.html  # Redirect testing utility
├── CNAME               # Custom domain configuration
├── robots.txt          # Search engine crawling rules
├── sitemap.xml         # SEO sitemap
└── README.md           # Documentation
