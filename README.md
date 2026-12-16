# Eldren Dela Cruz · Portfolio

React and Vite portfolio with an illustrated Bohol landscape, software case study, interactive lettering and galleries for apparel, logos and digital portraits.

## Run

Use Node 22.12+ or Node 24. Install the locked packages, then run the Vite development server.

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

For Vercel, select the directory containing package.json as the project root. Use the Vite preset, build command `npm run build`, and output folder `dist`. For other static hosts, serve the contents of `dist/` over HTTP or HTTPS. No backend or API keys are needed. Keep `index.html` and the public assets together. Check the canonical and social image URLs if changing domains.

## Editing guide

- `src/data.js` contains project links, music, gallery entries and contact details. Keep piece IDs stable so existing links continue to work. FontForge X links to its live demo.
- `src/main.jsx` contains the introduction, biography and navigation. The site remembers the selected theme and starts silently. Open the terminal from the header and run `help` for the command list.
- `src/Work.jsx` contains the DTC EMS case study, the HIPOS screen carousel, sample contribution calculator and Apex Swipe Racing lettering controls. The calculator is a local demonstration and cannot process payments. The lettering study is a new sample inspired by the jersey.
- `src/Design.jsx` defines the six featured selections, the apparel filters and the viewer. The first two logos are the two Art’s & Merch colorways. The first four apparel mockups precede the house jerseys. All 28 originals remain accessible through the three complete collections.
- `src/navigation.js` handles direct links, the case study and restoring the page after the viewer closes. A copied piece link uses the current host, so links copied from an owner-only preview stay private.
- `src/Landscape.jsx` and `src/hills.js` draw the sky, sun and terrain once on load and again on theme changes. CSS moves the layers. The sky responds to a mouse or trackpad and its stars pause when the landscape leaves the viewport.
- `src/motion.css` controls the timing of the sunrise, section entrances and interactive transitions. `src/motion.js` observes sections and saves the motion switch setting in this browser. The switch sits next to the Bohol clock. System reduced motion overrides the saved setting and hides the switch.
- `src/Tools.jsx` contains the optional soundtrack and command panel. `src/UI.jsx` contains shared dialogs, links and icons.
- `src/Contact.jsx` keeps the contact section compact and opens the inquiry form from a floating message button. Artwork references open the same form with the design prefilled. `src/inquiry.js` sends requests through FormSubmit to the email in `src/data.js`, with a 20-second timeout and explicit acceptance checks. Closing the dialog preserves a draft during the current page visit; reloads do not save it.
- `public/Eldren-Dela-Cruz-Resume.pdf` is the downloadable résumé. Edit `resume/Eldren-Dela-Cruz-Resume.html` and print it to PDF at A4 size with browser headers and footers disabled when your experience changes; keep the PDF filename so existing site links continue to work. The site's canonical link and Open Graph tags use https://my-portfolio-uwrv.vercel.app/. If the domain changes, update `index.html`. The 1200 × 630 preview is `public/og.png`.
- `public/img/` includes original mockups, the supplied HIPOS screen sheet and synthetic capstone screenshots from the local test build at af2691c. Earlier branding remains visible in these captures. The 261-student evaluation covers a different, deployed build. Keep those claims separate when updating the case study.
- Logo thumbnails in `public/img/thumbs/` are 960 px WebP copies. The viewer links to the original PNGs. Use the actual image format for filenames. New portrait names are descriptive gallery titles.

## Direct links

| Section | Fragment |
| --- | --- |
| DTC EMS case study | `#case-study` |
| Featured designs | `#jerseys` or `#design` |
| Team apparel | `#apparel` |
| Four house jerseys | `#apparel/house-jerseys` |
| Logos | `#logos` |
| Portraits | `#artworks` or `#portraits` |
| One design in its collection | `#piece/half-mask/artworks` |
| Project inquiry | `#contact` |
| Inquiry referencing artwork | `#contact/half-mask` |

## Activate inquiry delivery

The form uses [FormSubmit](https://formsubmit.co/documentation) without API keys. Before sharing it with clients, submit a test inquiry from the site, open the activation email at `rhendel145@gmail.com`, and confirm the form. Check spam if the email is missing. Submit another test after activation and verify that the inquiry arrives and Reply-To uses the client's email. Delivery depends on FormSubmit and the mailbox; the site only shows success after the service explicitly accepts the request.

The AJAX endpoint uses FormSubmit's spam filtering and the `_honey` honeypot. It does not add a CAPTCHA widget or automatically retry failed requests. The form links to the service's privacy notice. Changing the recipient requires activating the new address.

## Quick checks

Run `node tools/check-design.mjs` to check collection counts, apparel filters, all 28 design viewer links, and the featured logo colorway. This checks rendered markup; use the browser checks below to verify layout and interactions.

Run `node tools/check-contact.mjs` for the floating launcher, inquiry fields, all 28 artwork prefills, viewer-to-contact links, delivery responses, and network errors. Requests are mocked; this does not send email or verify inbox activation. In the browser, open and close the compact panel by button, Escape, and clicking outside; verify focus returns to the launcher after Escape and a draft survives closing. The page should remain usable while the panel is open. Submit empty fields and an invalid email, try a valid inquiry after activation, and test offline submission. Errors should preserve the brief. Check the form in both themes at phone and desktop widths.

Check the layout and keyboard focus at phone, tablet and desktop widths. Open the case study, view a screen at full size and return with Escape. Check all 15 apparel designs, the four logo images and all nine portraits. Filter the apparel, navigate each viewer using the left and right arrow keys and click an image to open the original. Try `open dtc-ems`, `skills`, `intro` and `theme` in the terminal. Verify the email, résumé, public repository and external demo links from the deployed site.

Open a copied design link in a new tab and close it. Focus should move to its thumbnail. With the viewer opened from the grid, Escape and Back should instead restore the original grid position. Refresh the open case study and confirm that the tracker remains visible.

Turn animations off beside the Bohol clock. Reload and check that the landscape and gallery stay still. Turn animations on again to replay the sunrise. Try changing the system reduced motion setting while the page is open, then check the gallery, HIPOS carousel and receipt with motion disabled.
