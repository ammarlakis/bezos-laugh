# Bezos Laugh

A Chrome or Edge extension that plays a bundled Jeff Bezos laugh on checkout thank-you pages across all 23 Amazon marketplaces. It uses the confirmation URL and navigation type. Refreshing or using browser history skips playback. It stores no order details and makes no network requests.

Supported storefronts include the US, Canada, Mexico, Brazil, Belgium, France, Germany, Ireland, Italy, the Netherlands, Poland, Spain, Sweden, Turkey, the UK, Australia, India, Japan, Singapore, Egypt, Saudi Arabia, South Africa, and the UAE. [Amazon Global Selling](https://sell.amazon.com/global-selling)

## Install and preview

1. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `extension` directory.
3. Click **Bezos Laugh** in the browser’s extensions menu to preview the sound. Playback on supported confirmation pages is automatic.

Requires Chromium 116 or newer. The extension recognizes `/checkout/p/<id>/thankyou`, `/checkout/thankyou`, and `/gp/buy/thankyou` routes. A fresh visit to one of these URLs also triggers the sound.

Audio source: [Bezos laugh on Myinstants](https://www.myinstants.com/en/instant/bezos-laugh-22768/).

Icon adapted from the [Jeff Bezos Laughing sticker on PNGEgg](https://www.pngegg.com/en/png-wgtos), listed for non-commercial use.

## Choose a laugh

Right-click the toolbar icon and select **Options**. Choose a laugh or select **Shuffle** to pick a clip at random for each playback. The volume slider applies to previews and checkout, from silent (0%) to full volume (100%). The defaults are Classic laugh and 100%.

The four alternatives to Classic come from separate scenes in Stimulated’s compilation, with short fades at both ends.

| Laugh | Source excerpt |
| --- | --- |
| 60 Minutes interview | [0:04–0:06](https://www.youtube.com/watch?v=VR4yf1vggXY&t=4s) |
| Onstage chuckle | [0:26–0:29](https://www.youtube.com/watch?v=VR4yf1vggXY&t=26s) |
| Blue studio laugh | [1:16–1:18](https://www.youtube.com/watch?v=VR4yf1vggXY&t=76s) |
| Flight suit laugh | [1:31–1:33](https://www.youtube.com/watch?v=VR4yf1vggXY&t=91s) |

## Releases

Run `bash scripts/package.sh` to check the scripts and build an unpackable ZIP with a SHA-256 checksum in `dist/`. Extract the ZIP and select the extracted folder with **Load unpacked**.

On pushes to `master`, GitHub Actions uses git-cliff and Conventional Commits to version the manifest, update the changelog, and publish the ZIP and checksum to GitHub Releases. The first release is v1.2.0.
