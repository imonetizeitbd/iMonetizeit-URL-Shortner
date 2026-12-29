<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Copy README — ShortLink by Monir Hasan</title>
<style>
  body {
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    max-width: 900px;
    margin: 40px auto;
    padding: 0 16px;
    background: #0f172a;
    color: #e2e8f0;
  }
  h1 { font-size: 1.4rem; }
  button {
    background: #22c55e;
    color: #04210f;
    border: none;
    padding: 12px 22px;
    font-size: 1rem;
    font-weight: 700;
    border-radius: 10px;
    cursor: pointer;
    transition: background .2s, transform .1s;
  }
  button:hover { background: #16a34a; }
  button:active { transform: scale(.97); }
  button.copied { background: #3b82f6; color: #fff; }
  pre {
    background: #1e293b;
    padding: 16px;
    border-radius: 10px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    margin-top: 20px;
    font-size: .9rem;
    line-height: 1.5;
  }
</style>
</head>
<body>

<h1>📋 Copy README — ShortLink by Monir Hasan</h1>
<button id="copyBtn">📋 Copy README</button>

<pre id="readmeText"># ShortLink by Monir Hasan — Free Custom Domain &amp; Emoji URL Shortener

**Live Free URL Shortener:** [https://rent-girls.online/](https://rent-girls.online/)

A fast, database-free, client-side URL shortener built for affiliate, SmartLink, and CPA campaigns. Supports custom aliases, emoji/punycode domains, QR code generation, local visit tracking, and zero hosting cost.

**Author &amp; Branding:** [Monir Hasan](https://monirimonetizeit.com) ([@imonetizeitbd](https://github.com/imonetizeitbd))

---

## Features

- **100% Free &amp; Database-Free:** Runs directly in the browser using `localStorage` — no server or database maintenance needed.
- **Custom Domain &amp; Emoji Support:** Works with custom and punycode emoji domains (e.g., `https://rent-girls.online/`).
- **Custom URL Aliases:** Create clean custom slugs or generate random aliases instantly.
- **Affiliate &amp; CPA Campaign Links:** Built-in support for affiliate codes and campaign links.
- **Local Click Tracking &amp; History:** Track click counts and visit history on the current browser only (stored in `localStorage`). This is local-only tracking and does not track clicks from other users or devices.
- **QR Code Ready:** Generate scannable QR codes for shortened URLs.
- **One-Click Copy:** Copy shortened links instantly.

&gt; **Important Note on Analytics:** Because this tool is 100% client-side with no backend, click counts and visit history are stored only in the browser where the link was created. They are not global analytics and will not reflect clicks from visitors on other devices. For real cross-device analytics, a backend or third-party tracker is required.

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
├── script.js           # Client-side shortening &amp; tracking logic
├── test-redirect.html  # Redirect testing utility
├── CNAME               # Custom domain configuration
├── robots.txt          # Search engine crawling rules
├── sitemap.xml         # SEO sitemap
└── README.md           # Documentation
