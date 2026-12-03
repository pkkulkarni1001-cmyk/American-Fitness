# American Fitness — redesigned website

A responsive six-page static website built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Design and motion
The redesign uses a dark editorial fitness aesthetic with acid-lime accents, oversized typography, image-led layouts, a moving ticker, hero entrance animation, scroll reveals, hover transitions, and reduced-motion support. No animation framework is required.

## Files
- `index.html`, `about.html`, `facilities.html`, `programs.html`, `membership.html`, `contact.html`
- `css/style.css`
- `js/script.js`
- `robots.txt`, `sitemap.xml`

## Update hours and business details
The requested displayed hours are **6:00 AM – 11:00 PM daily**. Verify these hours with the gym owner before public launch. Verify phone number, address spelling, Instagram account, services, facilities and all business claims.

## WhatsApp
Edit `whatsappNumber` in `js/script.js`. Use digits only, including country code (India: 91).

## Forms
Create a Formspree form and replace `ADD_YOUR_FORMSPREE_ENDPOINT` in `js/script.js` with the endpoint supplied by Formspree. Until configured, forms open WhatsApp with the entered enquiry details and do not claim a backend submission.

## Images
Remote Unsplash images are illustrative stock photography. Replace them with authorised gym photographs or licensed images. Do not represent stock images as actual American Fitness premises.

## SEO and deployment
Replace `YOUR-DOMAIN.example` in canonical tags, `robots.txt` and `sitemap.xml` with the final domain. For Cloudflare Pages, connect the GitHub repository, choose the None framework preset, leave the build command blank, and use `/` as the build output directory.

## Important
This is an independent website concept for demonstration, not an official or approved American Fitness website. Do not collect real customer information until the owner approves the website and the form endpoint is configured.


## Supplied logo and brand colours
The supplied American Fitness logo is saved at `images/american-fitness-logo.png` and used in the header on all six pages. The palette is based on the logo: deep navy, athletic blue, red, white and cool grey. To replace the logo later, overwrite that image file while keeping the same filename and dimensions/aspect ratio.
