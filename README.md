# Wedding Invitation – Avanee & Ayush

Static site: no build step. Upload the folder contents to any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel, S3...) so that `index.html` is at the site root.

## Folder structure

```
wedding-invite/
├── index.html                  page markup (text also written here as a fallback)
├── css/
│   └── style.css               all styles (font sizes use cqw = % of section width)
├── js/
│   ├── content.js              fills the text from data/invitation-data.json
│   └── main.js                 GSAP animations + open transition
├── data/
│   └── invitation-data.json    EDIT THIS to change names, dates, venue, etc.
└── assets/
    ├── icon-haldi.webp         event icons (paths match the JSON "iconAsset")
    ├── icon-mehendi.webp
    ├── icon-sangeet.webp       (used for "Engagement")
    ├── icon-wedding.webp
    ├── venue-qr.png            PLACEHOLDER pattern - replace with your real QR (same filename)
    ├── backgrounds/
    │   ├── cover-plate.jpg     envelope cover with the animated pieces removed
    │   ├── hero.jpg  families.jpg  festivities.jpg  ceremony.jpg  venue.jpg
    └── cover-layers/           separately animated pieces of the cover
        ├── bell-left.webp  bell-right.webp  tassel.webp
        ├── strand-left.webp  strand-right.webp
        └── couple.webp  lotus-left.webp  lotus-right.webp
```

## Editing text
Change values in `data/invitation-data.json` and reload. The page loads this file with `fetch()`,
so test through a server (`python3 -m http.server` in this folder, then open http://localhost:8000),
not by double-clicking `index.html`. If the JSON can't load, the text written in `index.html` is shown instead.

The 4 festival rows follow the order of `festivities.events`. Changing the number of events needs an
edit in `index.html` (add or remove an `.ev` row).

## Notes
- Needs internet for GSAP 3.12.5 (cdnjs) and Google Fonts. To self-host GSAP, save
  `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` to `js/gsap.min.js` and change the `<script src>` in `index.html`.
- Animation speeds are the numbers in the `loop(...)` lines at the top of `js/main.js`.
- Glow/flame positions are the `G` object in `js/main.js` (pixel coordinates of each background image).
