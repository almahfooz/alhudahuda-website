# alhudahuda website

Public English and Arabic marketing website at https://alhudahuda.com/. This is a buildless static website, deployed from `main` through the existing GitHub Pages workflow.

## Current design

The 6 December 2026 redesign uses the approved flat bird logo and lowercase two-colour wordmark, a four-tab homepage banner, marketplace categories, customer and partner introductions, market selection, FAQs, and app download links. Malaysia and Nigeria are current markets; Oman and Indonesia are marked coming soon.

The homepage is `index.html`, with presentation in `styles.css` and interactions/translations in `app.js`. Images, fonts, and their licences are in `assets/`. The artwork is an illustrative app preview. Product availability and onboarding depend on location; this website does not process orders, payments, registrations, or personal-data submissions. Partner enquiries open an email draft to support@alhudahuda.com.

## Languages and links

Use `?lang=en` or `?lang=ar` to open a language directly. The switch changes the page direction and accessible labels and remembers the language on this domain. The selected market is also remembered locally. Policy links retain the chosen language. All images and fonts are local; there are no third-party analytics or external font calls.

Official app links are in `index.html`. App Store availability remains subject to region and release approval. The homepage no longer uses the legacy `site-config.js`, `hero-carousel.js`, or brand refinement stylesheets.

## Run and publish

Open `index.html` directly or serve this directory with any static web server. No package installation or build command is needed.

Changes merged into `main` run `.github/workflows/deploy-pages.yml` and publish the repository to GitHub Pages. Keep `CNAME` set to `alhudahuda.com`. Update the version query on homepage CSS and JavaScript links when replacing these files, so returning visitors receive a matching set of files.

The existing privacy, acceptable-use, shipping, returns and account-deletion pages are retained. They use their own styles/scripts and can be updated separately. Earlier homepage versions remain in Git history.

## Verification

The redesigned homepage has been reviewed in English and Arabic at desktop, tablet and phone widths, including role tabs, category and partner dialogs, country selection, the mobile menu, and FAQ expansion. Release checks also cover JavaScript syntax, unique HTML IDs, internal fragments, local assets, translations, preserved policy files, and the GitHub Pages deployment.

## Nigerian marketplace policies (27 November 2026)

Public, bilingual English/Arabic pages for the Nigerian marketplace:

- `/acceptable-use.html`
- `/shipping.html`
- `/returns.html`

The homepage footer links to all three. `policy.js` supports `?lang=en` and `?lang=ar`, respects the existing language preference, and keeps both translations readable without JavaScript. `policy-styles.css` is scoped to the policy pages.

Content is based on the mobile app Terms of Service (`src/app/terms.tsx`, blob `66615e9273cc789a914759aed261fa0e997dd962`, also present on the V12 production release branch), and the owner's operational explanations on 27 November 2026. The app source contains general acceptable-use and delivery terms, not standalone shipping or returns policies; these pages expand those terms rather than claiming to copy three existing documents. They cover Nigeria and do not change Malaysian pricing or payment rules.

The wallet is explicitly described as inactive for real money. The proposed hold-until-fulfilment and vendor settlement flow is not represented as an active or approved escrow service. No new refund deadline or unconditional refund guarantee is introduced; legal consumer rights remain unaffected. Background references consulted: [FCCPC consumer rights](https://fccpc.gov.ng/consumers/consumer-rights-responsibilities/rights-responsibilities/) and [Paystack acceptable use](https://paystack.com/terms).

These are static content changes only: no app/backend, payment processing, keys, settlement settings or database changes are included. Publish through the existing GitHub Pages workflow on `main`.

