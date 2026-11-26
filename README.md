# Blackland Gable Roofing & Exteriors: homepage design preview

Design preview prepared by Premier Code Inc.

Blackland Gable Roofing & Exteriors is a **fictional** residential roofing company in Plano, TX. We made it up to show Dallas-Fort Worth roofers three directions for a new homepage. Nothing on these pages works: the form sends nothing, and the company name, phone, email, credentials, warranty terms and reviews are all samples.

**Preview:** https://roofing.premiercodeinc.com/

| Option | Concept | Link |
|---|---|---|
| Option A | Storm to shelter. A cinematic storm sky that warms to sunrise as you scroll, with bold expanded type. | https://roofing.premiercodeinc.com/option-a/ |
| Option B | Trusted local contractor. White, charcoal and one red accent, a "how to check any roofer" checklist, and claim steps tagged "who does what". | https://roofing.premiercodeinc.com/option-b/ |
| Option C | Material showroom. An editorial layout with material plates, a specimen sheet and a comparison table. | https://roofing.premiercodeinc.com/option-c/ |

Switch between the options with the pill in the bottom-left corner of every page. Photo credits: https://roofing.premiercodeinc.com/credits.html

## Placeholders to confirm with the client

Each item below is marked `<!-- PLACEHOLDER -->` in the HTML and labeled "Sample" on the page.

| Item | A | B | C |
|---|---|---|---|
| Company name, phone (972) 555-0154 and email hello@example.com (fictional) | ✓ | ✓ | ✓ |
| Insurance: "Certificate of insurance available on request" | ✓ | ✓ | ✓ |
| Year founded ("Locally owned since 20XX") | ✓ | ✓ | ✓ |
| Manufacturer-certified installer (text only, no brand) | ✓ | ✓ | ✓ |
| Workmanship warranty: length (10 years), transfer terms and what voids it | ✓ | ✓ | ✓ |
| "We don't knock on doors after storms" policy | ✓ | ✓ | ✓ |
| Written estimate good for 30 days | ✓ | ✓ | ✓ |
| Deposit and payment terms (small deposit, balance on completion, pay against an invoice) | ✓ | ✓ | ✓ |
| Callback within one business day | ✓ | ✓ | ✓ |
| Financing available, subject to credit approval (lender and ad wording) | ✓ | ✓ | ✓ |
| Relative cost of asphalt, metal and tile (no neutral source found) | ✓ | ✓ | ✓ |
| Before-and-after gallery (stock images; replace with real project photos) | ✓ | ✓ | ✓ |
| Sample reviews (replace with real, permitted reviews under the FTC rule, 16 CFR Part 465) | ✓ | ✓ | ✓ |
| reCAPTCHA v3 script and token field, and the honeypot field | ✓ | ✓ | ✓ |

Also confirm with the client before launch:

- Their claim-help wording has been reviewed. The demo follows Texas Bus. & Com. Code §27.02 (no deductible help) and Ins. Code §4102.163 (a contractor may not act as a public adjuster).
- Any real credentials. Texas has no state roofing license, so never write "licensed" without naming who issued it.
- Real project photos with homeowner permission. Every photo here is royalty-free stock.

## Remove at launch

- The option switcher: the block between `<!-- REMOVE AT LAUNCH: option switcher -->` and `<!-- /REMOVE AT LAUNCH -->` at the end of each option page.
- The two options the client does not choose, and the root redirect to `option-a/`.
- `<meta name="robots" content="noindex, nofollow">` on every page. Remove it only once the project is signed.
- The `Disallow: /` block in `robots.txt`.
- The "Design preview" bar, every "Sample" label, the fictional details above, and `credits.html` if no stock photos remain.

## Files

```
index.html     redirects to option-a/ (noindex)
credits.html   photographer, source and license for each stock file
option-a/      index.html, styles.css, main.js
option-b/      index.html, styles.css, main.js
option-c/      index.html, styles.css, main.js
assets/img/    optimized WebP stock images
assets/video/  storm time-lapse loop and poster
```

Static files only, with no build step. Hosted on GitHub Pages from `main`.
