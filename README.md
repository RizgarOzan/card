# card

NFC digital business card served from GitHub Pages: **[rizgarozan.github.io/card](https://rizgarozan.github.io/card/)**

- Single-screen, zero-dependency static site (`index.html`, `rizgar-ozan.vcf`) built for instant mobile load over NFC tap.
- 33-byte URL (`https://rizgarozan.github.io/card/`) fits cleanly on NTAG213/215/216 tags.
- Includes one-tap `.vcf` vCard download (name, mobile, email, links), tap-to-copy email and a `TR / EN` toggle that also switches the CV (PDF) link.
- LinkedIn opens the app when installed (same-tab universal link on iOS, intent URL on Android).
- `og.png` is the link-preview image used when the card URL is shared in chat apps.

## Writing to an NFC tag

1. Open **NFC Tools** (iOS / Android).
2. Choose **Write → Add a record → URL / URI**.
3. Enter `https://rizgarozan.github.io/card/` and tap your tag.
