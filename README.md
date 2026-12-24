# Relationship Wrapped

A swipeable, story-style "year in review" built with Vite, React, Motion and Tailwind.

## Editing content

- **Stats and text:** `src/data.ts`
- **Slide order, colours, timing:** `src/deck.tsx`
- **Photos:** put them in `public/photos/` (resize to ~1080px wide) and reference them by filename in `data.ts`

## Chat stats

The text-message slides read from `src/chatStats.json`, generated from an [imessage-exporter](https://github.com/ReagentX/imessage-exporter) `.txt` export:

```sh
node scripts/chat-stats.mjs ~/imessage_export/<chat>.txt
```

It only writes totals (counts, dates, emojis), never message text. Keep the raw export out of this repo. To count your own pet names or inside jokes, add them to `PHRASES` at the top of the script.

## Random image slide

Shows every image in `src/assets/funny/`; the slide is hidden while that folder is empty. Make web-ready copies of the chat's images, then drag your picks across:

```sh
node scripts/prep-images.mjs ~/imessage_export/attachments/10 ~/imessage_export/web_ready
```

Use these copies, not the originals: iPhone photos contain GPS coordinates, and the script removes them.

## Running locally

```sh
npm install
npm run dev        # http://localhost:5173/relationship-wrapped/
npm run dev:phone  # also serves on your local network, so you can open it on your phone
```

Controls: tap the right side (or swipe left) for next, tap the left third (or swipe right) for back, press and hold to pause. Arrow keys work on desktop.

## Deploying

Pushing to `main` builds and deploys through GitHub Actions. One-time setup: in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The site ends up at `https://<username>.github.io/relationship-wrapped/`. If you rename the repo, update `base` in `vite.config.ts` to match.
