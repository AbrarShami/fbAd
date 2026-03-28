# AdVantage Media — React Landing Page

## Project Structure

```
advantage-media/
├── public/
│   └── index.html
├── src/
│   ├── App.js                  ← Router setup (3 routes)
│   ├── index.js
│   ├── index.css               ← Global CSS variables & reset
│   ├── components/
│   │   └── Navbar.js           ← Sticky responsive navbar
│   └── pages/
│       ├── LandingPage.js      ← Full landing page
│       ├── ApplyPage.js        ← 4-step qualifying form
│       └── ThankYouPage.js     ← Post-submission confirmation
└── package.json
```

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure StaticForms (for email delivery)

Open `src/pages/ApplyPage.js` and update lines 8–10:

```js
const STATICFORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';
const YOUR_EMAIL = 'your@email.com';
```

**To get your StaticForms access key:**
1. Go to https://www.staticforms.xyz
2. Click "Get Access Key"
3. Enter the email where you want to receive submissions
4. Copy the key and paste it above

### 3. Start the development server
```bash
npm start
```

Your app will open at http://localhost:3000

---

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing Page | Full marketing page with services, process, results, testimonials, FAQ, CTA |
| `/apply` | Application Form | 4-step qualifying form with progress indicator |
| `/thank-you` | Thank You | Confirmation page shown after successful submission |

---

## Customization Guide

### Replace placeholder content in LandingPage.js
- **SERVICES array** — edit titles, descriptions, and emoji icons
- **RESULTS array** — replace with real client results
- **TESTIMONIALS array** — add real client testimonials
- **Stats in hero** — update "$12M+", "4.2×", "60+" with your numbers
- **FAQS array** — customize or add questions

### Replace the qualifying questions in ApplyPage.js
- Edit the `STEPS` array — each step has a `heading`, `subheading`, and `fields` array
- Field types supported: `text`, `email`, `tel`, `url`, `select`, `textarea`, `radio`

### Colors & Fonts (index.css)
- `--accent` → your brand color (currently blue `#1a56db`)
- `--black` → dark color used in text and buttons
- Fonts: `DM Serif Display` (headings) + `DM Sans` (body) — change in `public/index.html`

---

## Build for Production

```bash
npm run build
```

This creates a `build/` folder. Deploy to:
- **Netlify** — drag & drop the `build/` folder
- **Vercel** — `vercel --prod` from project root
- **GitHub Pages** — add `"homepage": "https://yourdomain.com"` to package.json

---

## How Emails Look

When a user submits the form, you'll receive an email with:
- **Subject:** `New Application from AdVantage Media — [Name] ([Business])`
- **Reply-To:** applicant's email address
- **Body:** Every question and answer, clearly labeled, in plain text

---

## Notes
- StaticForms free tier: up to 100 submissions/month — upgrade at staticforms.xyz for more
- The form includes a honeypot field to reduce spam
- All routing is client-side — if deploying to a static host, configure redirects so `/apply` and `/thank-you` both serve `index.html`
