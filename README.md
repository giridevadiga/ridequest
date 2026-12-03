# RIDEQUEST by MILES_UNITE

A dark, responsive static website starter for motorcycle rides, a rider community and campaign announcements.

## Included
- Responsive dark design with orange accent
- English / Kannada language toggle
- Upcoming rides section
- Ride registration links supporting WhatsApp or external online forms
- Lucky draw information section (display-only / disabled)
- Community, about and contact sections
- Pages CMS configuration for browser-based content editing
- Cloudflare Pages deployment configuration

## Important campaign safety setting
This starter intentionally does **not** include paid ticket checkout, payment collection, paid-entry registration, referral rewards, ticket allocation or random winner selection. Keep those disabled until you have obtained appropriate legal advice and clearance and published compliant terms.

## Publish for free with Cloudflare Pages
1. Create a GitHub account at https://github.com/ if you do not have one.
2. Create a new **public or private** repository named `ridequest`.
3. Upload all files and folders from this project to the repository root.
4. Create a Cloudflare account at https://dash.cloudflare.com/.
5. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
6. Select the `ridequest` repository.
7. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
8. Deploy. Cloudflare will provide a free `*.pages.dev` address, subject to availability.

## Edit rides without coding
1. Open https://pagescms.org/ and choose **Sign in with GitHub**.
2. Authorize Pages CMS for your `ridequest` repository.
3. Open the repository in Pages CMS. The `.pages.yml` file configures the Rides editor.
4. Add or edit rides, add image URLs, registration links and set `published` to true.
5. Save changes. Pages CMS commits them to GitHub; Cloudflare Pages automatically redeploys the site.

### Ride content format
The ride file uses an `items` array, which is configured in `.pages.yml`. The site accepts either this object format or a plain JSON array.

## Update contact links
Edit `index.html` and replace:
- `https://wa.me/` with your WhatsApp number in international format (digits only after `wa.me/`, e.g. India country code 91).
- `https://instagram.com/` with your Instagram profile URL.

## Replace sample visuals and copy
- Replace the hero image URL in `styles.css`.
- Add your own ride images and update each ride's `image` field.
- Review all text and Kannada translations before launch.

## Current limitations
- This is a ready-to-deploy starter package, not a live published website.
- It does not create a private member login, customer database, automated referral engine, online form database or payment gateway.
- For registrations, connect a Google Form / Tally form / other form provider, or use WhatsApp links.
- Do not store sensitive participant information in public repository files.
