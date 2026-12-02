# ASSET GUIDE
All files live under `public/assets/` and are referenced as `/assets/...`. Run `node setup-assets.mjs` to create the folders and `node validate-assets.mjs` to list missing files. In the browser, open the page with `#assets` at the end of the URL to see the same list. Every file is optional; a themed placeholder or CSS fallback shows when one is missing. Paths are defined once in `src/config/assets.ts`.

| File | Directory | Purpose | Size | Format | Used by |
|---|---|---|---|---|---|
| hero-landscape.png | hero/ | Main castle/cliff scene, right side of hero | 1600x1100 | PNG (transparent edges) | Hero landscape layer |
| hero-background.png | hero/ | Sky/backdrop behind the landscape | 1600x1100 | PNG/WebP | Hero (slowest parallax) |
| minecraft-clouds.png | hero/ | Pixel clouds | 1600x600 | PNG transparent | Hero (fastest parallax) |
| minecraft-trees.png | hero/ | Foreground trees | 1600x1100 | PNG transparent | Hero |
| grass-block.png | minecraft/ | Decorative block | 256x256 | PNG transparent | Decorations |
| dirt-block.png | minecraft/ | Decorative block | 256x256 | PNG transparent | Decorations |
| pixel-decoration.png | minecraft/ | Pixel scatter pattern | 512x512 | PNG transparent | Section accents |
| lanyard-strap.png | lanyard/ | Tileable green pixel fabric | 64x64 | PNG | Lanyard strap pattern |
| lanyard-clip.png | lanyard/ | Metal hook | 120x150 | PNG transparent | Lanyard hook |
| lanyard-connector.png | lanyard/ | Metal connector at card top | 200x60 | PNG transparent | ID card top |
| id-card-frame.png | lanyard/ | Cream/brown card frame | 460x720 | PNG transparent | ID card holder |
| profile.png | lanyard/ | Card portrait (square) | 400x400 | PNG/JPG | ID card avatar |
| profile-photo.png | profile/ | Fallback profile photo | 800x800 | PNG/JPG | ID card (used if lanyard/profile.png is missing) |
| project-01..10.png | projects/ | Screenshots | 1600x1000 (16:10) | PNG/WebP | Project cards and modal |
| certificate-01..09.png | certificates/ | Certificate scans, original ratio | any (shown with contain) | PNG/JPG | Certificate gallery and preview |
| activity-01..10.png | activities/ | Activity photos | 1200x750 | JPG/WebP | Campus activity cards |
| github.svg, linkedin.svg, email.svg | icons/ | Contact icons | 24x24 | SVG | Contact buttons |
