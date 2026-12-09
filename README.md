# NQOBILE LUSITO SERVICES

A South African PPE, industrial workwear, uniforms and laundry-services website with an installable Progressive Web App (PWA) and a Java Android wrapper project.

## Website features

- Responsive business website and mobile navigation.
- 15 industry-specific catalogues with 5 products per industry (75 product entries).
- Industry filters, product search and fit filters.
- Product-specific colour, fit, protection notes and size/quantity selection.
- Quotation basket that combines products from different industries and prepares a WhatsApp quotation enquiry.
- Corporate procurement enquiry form.
- Laundry service enquiry form and indicative advertised rates.
- PWA manifest, application icons and offline caching for the core website.

## Industry catalogues

Mining; Construction & Civil Engineering; Cleaning & Janitorial; Welding & Metal Fabrication; Manufacturing & Factory Work; Healthcare & Laboratory; Food Production & Hospitality; Agriculture & Forestry; Security & Facilities Management; Transport & Logistics; Energy & Utilities; Oil, Gas & Petrochemical; Automotive & Engineering; Education & Public Facilities; and General Industry.

Each industry has its own product entries and intended colour/fit information. Product suitability, exact colours, sizes and technical specifications must be confirmed against the supplier's actual product documentation.

## Business information currently displayed

- Business name: NQOBILE LUSITO SERVICES
- Tagline: We Will Help You Work Safe & Clean.
- Telephone / WhatsApp: +27 63 659 3136
- Address displayed: Tukakgomu Village, Stand 357, South Africa
- Currency: ZAR

Confirm that the telephone number and business address are current and authorised before public advertising or tender submission.

## Product imagery and catalogue integrity

The catalogue now uses separate online reference photographs for all 15 industry sections, replacing the old generic shared image mapping. The industry photo is illustrative context for that sector; it is not a verified photograph of every individual SKU shown in that industry's product list. Exact product model, colourway, gender cut and specification still need manufacturer/distributor confirmation. Eezi Health has been confirmed by NQOBILE LUSITO SERVICES as having permitted commercial use of the six specifically listed supplier product photographs; those product cards display an Eezi Health credit and link. The separate third-party industry-card photographs remain subject to their own usage-rights checks.

Before using the catalogue as a formal tender submission or accepting an order, replace illustrative images with manufacturer/distributor-approved photographs for the exact products being quoted. Verify supplier, model, availability, price, size range, gender fit, protection rating and certificates. Do not publish SABS, flame-resistance, arc-rating, anti-static, chemical-resistance or other compliance claims without supporting product documentation.

Image-source links and the limitations of the industry reference photographs are maintained in [IMAGE-CREDITS.md](./IMAGE-CREDITS.md).

## Enquiry behaviour and limitations

The quotation, laundry and corporate forms currently prepare WhatsApp messages. They do not create confirmed orders, bookings, payment receipts or persistent backend records. Prices and availability are not live-connected to suppliers. No online payment gateway, customer account system, administrator dashboard or production database should be considered active unless separately implemented, configured and tested.

## Run locally

Open `index.html` in a browser, or serve the repository using a local HTTP server. Service workers require HTTPS or localhost.

## PWA

The manifest and service worker provide installability and offline caching of the core website shell. Product photographs are externally hosted and may require an internet connection. After changing the website, update the service-worker cache version so returning devices refresh cached files.

## Android

The repository includes a Java Android Studio wrapper project. Review the `android/` directory, set its WebView start URL to the final HTTPS website address, then build and test on physical Android devices. A signed release APK has not been confirmed by this deployment check.

## Deployment

GitHub Pages deployment for the latest website commit completed successfully. The GitHub Actions build and deploy jobs both reported success. This confirms the deployment workflow, but does not replace a live browser/device test of every page, form, image or PWA installation.

GitHub Pages hosts the static website only. A Python/FastAPI API must be deployed separately to a suitable backend host, with secrets stored as environment variables and a managed database configured securely.

## Production-readiness checklist

- [ ] Replace reference images with approved supplier images for exact models.
- [ ] Verify business contact details and address.
- [ ] Confirm product prices, availability, sizes and technical certificates with suppliers.
- [ ] Test every form and WhatsApp handoff on desktop and mobile.
- [ ] Test PWA installation, offline mode and cache refresh on Android/iOS.
- [ ] Configure and security-test backend, database, customer accounts and admin workflows if required.
- [ ] Integrate a payment provider only after merchant onboarding and end-to-end testing.
- [ ] Build, sign and test the Android release APK.
