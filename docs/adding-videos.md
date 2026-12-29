# Adding video clips

## YouTube and Instagram videos

These are listed in `projects/featured-videos.mjs` and appear under **Featured Video Projects** on
`/projects/video-editing/`. Add an entry with the video's address, its real title and the channel.
The platform, player, shape and YouTube artwork follow from the address. A repeated video stops the build.

- **Instagram titles:** reels have none, so use the opening line of the caption.
- **Instagram covers:** Instagram's picture links expire, so the card shows a plain Instagram panel.
  To show a cover, export a 9:16 frame of your own to `assets/videos/`, `git add` it and set
  `cover: 'assets/videos/name.webp'`.
- **Blocked players:** if a video only says "Watch on Instagram", set `embed: false`. The card then
  opens the original in a new tab.

## Clips hosted on this site

The Video Editing page (`/projects/video-editing/`) shows a **Video Showcase** section and its
player only when clips of this kind are listed.

## Files

For each clip, put these in `assets/videos/`:

| File | Notes |
|---|---|
| `name.mp4` | Required. H.264 video, AAC audio, 1080p or smaller, "fast start" / "web optimized" export. |
| `name.jpg` | Poster frame in the clip's own shape (16:9, 9:16 or 1:1). |
| `name.webm` | Optional smaller copy. Browsers that can play it use it first. |
| `name.vtt` | Optional captions. Recommended for clips with speech. |

GitHub rejects files over 100 MB. Aim for under 15 MB per clip.

## Listing a clip

In `projects/case-study-data.js`, under `'video-editing'`, add an entry to `videos`:

```js
videos: [
  {
    title: 'Clip title',
    category: 'Short Film',
    src: '../../assets/videos/name.mp4',
    poster: '../../assets/videos/name.jpg',
    aspect: '16/9',            // or '9/16' or '1/1'
    duration: '0:45',
    // webm: '../../assets/videos/name.webm',
    // captions: '../../assets/videos/name.vtt',
  },
],
```

Then run `git add assets/videos` (the build publishes tracked files only) and `npm run build`.
Clips are not stored for offline use; the player says so when a visitor is offline.

The Video Editing category page can show one main clip in place of its picture: set
`showcase.video` in `content/creative-archive.ts`.

For a drag-to-compare slider, set `beforeAfter` to two matching frames of one clip:
`{ beforeSrc, afterSrc, beforeLabel, afterLabel }`.

If clips are published, update the video entry in `portfolio-knowledge.json` and `chat-fallback.js`
too. Both say there are no playable videos, and the chat Worker needs a redeploy to pick that up.
