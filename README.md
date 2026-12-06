# card

NFC digital business card served from GitHub Pages: **[rizgarozan.github.io/card](https://rizgarozan.github.io/card/)**

- Single-screen, zero-dependency static site (`index.html`, `styles.css`, `app.js`, `rizgar-ozan.vcf`) built for instant mobile load over NFC tap.
- 33-byte URL (`https://rizgarozan.github.io/card/`) fits cleanly on NTAG213/215/216 tags.
- Includes one-tap `.vcf` vCard download, tap-to-copy email, `TR / EN` toggle, and an offline inline SVG QR code fallback.

## Writing to an NFC tag

1. Open **NFC Tools** (iOS / Android).
2. Choose **Write → Add a record → URL / URI**.
3. Enter `https://rizgarozan.github.io/card/` and tap your tag.
