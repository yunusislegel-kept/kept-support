# Retype website

The product, support and privacy pages of Retype for Mac, called Kept until version 2.0: https://yunusislegel-kept.github.io/kept-support/

Plain HTML and CSS, no scripts, no tracking. GitHub Pages publishes the `main` branch from the root folder.

## Change something

| What | Where |
| --- | --- |
| Texts of the landing page, 7 languages | `_site-src/locales.mjs` |
| Layout of the landing page | `_site-src/index.template.html` |
| Support and privacy pages, English | `support.html`, `privacy.html` |
| Look | `assets/site.css` |
| App pictures, one folder per language | `assets/pictures/` (sizes in `sizes.json`) |
| Picture for shared links, 1200 × 630 | `assets/retype-social-preview.png` |

Then build, check and look at it:

```bash
node scripts/build-site.mjs
node scripts/verify-site.mjs
python3 -m http.server 8080
```

The build writes `index.html`, the language folders, `sitemap.xml` and `robots.txt`. Do not edit those by hand.

## Keep these addresses

The app and the App Store link to `support.html` and `privacy.html`. Do not rename them, and leave the repository its old name: the address of the site comes from it.

The privacy policy names GitHub Pages as the web host. If the site moves, change that line and the date in the same step. For another address, build with `KEPT_SITE_URL="https://example.com" node scripts/build-site.mjs`; `firebase.json` holds settings for Firebase Hosting.

## Not used any more

`assets/site.js`, `assets/KeptLogo.png`, `assets/kept-icon.png`, `assets/kept-social-preview.png` and `assets/media/` belong to earlier versions of the page. Old links may still point to them.
