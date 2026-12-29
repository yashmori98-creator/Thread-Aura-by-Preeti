# Thread Aura by Preeti — Boutique Website

## Files
- `index.html` — public boutique website.
- `admin.html` — private admin page; there is no visible Admin button. Open it by clicking the footer copyright line: `© 2026 Thread Aura by Preeti. All rights reserved.`
- `catalog.js` — collection categories and indicative editable starting rates.
- `site-settings.js` — published website animation setting.
- `assets/` — save the photos here using the exact filenames below.

## Photo folder on your computer
`F:\projects\Thread Aura by Preeti\assets`

The website uses relative paths such as `assets/Kurta Sets.webp`, not an absolute F: drive path. This means it works locally and after hosting/deployment.

## Exact photo filenames
### Collection photos
- `Kurta Sets.webp`
- `Suit Sets.webp`
- `Anarkali Sets.webp`
- `Straight Suit Sets.webp`
- `Palazzo Sets.webp`
- `Sharara Sets.webp`
- `Sarees.webp`
- `Lehengas.webp`
- `Chaniya Choli.webp`
- `Indo Western.webp`
- `Co ord Sets.webp`
- `Festive Kurtas.webp`
- `Dupatta.webp`
- `Ethnic Dresses.webp`
- `Navratri Collection.webp`
- `Cotton Collection.webp`
- `Festive Collection.webp`
- `Wedding Collection.webp`
### Banner and gallery photos
- `Main Banner.webp`
- `About Boutique.webp`
- `New Collection.webp`
- `Festive Banner.webp`
- `Instagram 1.webp` through `Instagram 6.webp`

Missing collection photos show designed placeholders until the matching image is added. Use WebP format; product images look best around 1000×1250 px (4:5), banners around 1920×900 px.

## Admin login
- Admin credentials are stored as salted PBKDF2-SHA256 hashes in `admin.html` (no plaintext ID or password is stored in the repository).

## Admin usage
1. Open the website and click the copyright line at the very bottom to open `admin.html`.
2. Sign in using your configured admin credentials.
3. Change collection starting rates and press **Save Prices**. This saves in the current browser only.
4. To publish prices for every visitor, use **Export catalog.js**, then replace the repository's `catalog.js` with the downloaded file and redeploy.
5. Animation Control can be saved locally. To publish the setting for every visitor, click **Export site-settings.js**, replace the repository's `site-settings.js`, and redeploy.

## Important hosting note
This is a static website. Browser-local admin changes do not automatically sync across devices or visitors. Export and redeploy the generated configuration files to publish global changes. For secure multi-user admin and instant cloud updates, a backend/database is required.

## Business details
Thread Aura by Preeti · Olive Greens, Sarkhej–Gandhinagar Highway, New Gota, Ahmedabad, Gujarat 382481 · +91 92748 63745 · Instagram: @threadaurabypreeti.



