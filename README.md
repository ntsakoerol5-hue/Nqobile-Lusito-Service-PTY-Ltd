# NQOBILE LUSITO SERVICES

South African PPE, industrial workwear, uniforms and laundry-services platform.

## Current project structure
- `index.html` — responsive business website and application shell
- `styles.css` — corporate navy, grey, white and lime design system
- `app.js` — 15 industry catalogues, catalogue search/filter, quotation basket, laundry and corporate enquiry flows
- `manifest.webmanifest`, `service-worker.js` — installable PWA and essential offline caching
- `assets/icon.svg` — initial brand app icon
- `backend/` — FastAPI backend starter
- `android/` — native Java Android WebView wrapper project

## Business information
- Name: NQOBILE LUSITO SERVICES
- Tagline: We Will Help You Work Safe & Clean.
- Telephone: 063 659 3136
- WhatsApp: +27 63 659 3136
- Address: Tukakgomu Village, Stand 357, South Africa
- Currency: ZAR

## Run the website locally
Open `index.html` in a browser, or serve the folder using a local HTTP server. PWA service workers require HTTPS or localhost.

## Important catalogue integrity notes
The industry catalogue currently contains structured product entries and clearly labelled **PRODUCT PHOTO PENDING** placeholders. These are not represented as supplier product photographs. Add a product image only after the exact model/image has been checked against the supplier's catalogue. Verify supplier, model, stock, price, size range, gender fit, protection rating and certificates before publishing claims.

No SABS, flame-resistance, arc-rating, anti-static, chemical-resistance or other certification claim should be published without supporting product documentation. Colours alone do not establish compliance.

## Enquiry behaviour
The quotation, laundry and corporate forms currently prepare WhatsApp enquiries. They do not create confirmed orders, bookings, payment receipts or backend records. Configure and deploy the backend before enabling persistent customer or administrator workflows.

## Backend
See `backend/README.md`. Use environment variables for secrets and a managed database in production. Never commit credentials.

## Android
See `android/README.md`. The Java Android application is a WebView wrapper for the hosted website; it requires the website URL to be configured before release. Build and test with Android Studio.

## Deployment
Publish the website folder using GitHub Pages or another HTTPS static host. Deploy the API separately (GitHub Pages cannot run Python/FastAPI). Update the Android app's website URL to the final HTTPS domain.

## Not yet production verified
This initial commit is a foundation, not a claim of production readiness. Supplier image validation, live stock/pricing, customer authentication, persistent database workflows, secure admin operations, file upload, payment provider onboarding, push notifications, Android release signing and end-to-end tests remain to be configured and tested.
