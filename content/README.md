# Editing the site

Everything you'll want to change lives in this folder. These are plain data
files — you never need to touch layout or styling code. If you make a typo,
the build fails with a message instead of the site breaking quietly.

| File | What it controls |
|---|---|
| `site.ts` | Your name, tagline, email, social links, **and which pages appear in the nav** |
| `bio.ts` | Short and long bio, and the bold note under it |
| `album.ts` | Album title, release date, cover, tracklist, pre-save link |
| `shows.ts` | Tour dates |
| `media.ts` | TikTok clips |
| `links.ts` | Spotify / Apple Music / YouTube |
| `press.ts` | Press quotes, photos, tech rider |

## Common edits

**Show a page in the navigation.** Open `site.ts` and flip `enabled: false`
to `true`. Pages stay hidden until they have content, so visitors never click
into an empty room. `/shows` and `/press` are hidden right now.

**Add a show.** In `shows.ts`, copy an existing block and change the values:

```ts
{ date: "2027-02-08", time: "8:00 PM", venue: "Smalls", city: "New York, NY",
  ticketUrl: "https://..." },
```

Dates are `YYYY-MM-DD`. Past shows move to the archive on their own — you
don't have to delete them.

**Add a clip.** In `media.ts`, copy a block and paste the TikTok URL. Pick a
`shape` (`"wide"`, `"tall"`, `"square"`, `"banner"`) for how much room it
takes, and write `alt` text describing it for screen readers.

**Announce the album.** Fill in `title` in `album.ts` and the album section
appears on `/music`. On release day, change `isOut` to `true` — every
"Pre-save" becomes "Listen now".

## Colours

Not in this folder. All colours are in one block at the top of
`app/globals.css`, marked `BRAND`. Change a value there and it updates
everywhere — no component names a colour directly.

## Self-hosting clips (no TikTok branding)

TikTok's embedded player always shows your avatar, their logo and the
like/share rail — that's required attribution and no setting removes it. To
get clips with nothing on top of them, host the video files yourself.

**1. Install ffmpeg** (once):

```
brew install ffmpeg
```

**2. Get the video files.** Use your *original* exports if you still have
them — the "Save video" button inside TikTok burns a watermark and your
username into the picture, which defeats the point.

**3. Convert them:**

```
./scripts/prep-videos.sh ~/Desktop/clips/*.mov
```

That writes a web-ready `.mp4` to `public/videos/` and a poster frame to
`public/images/media/`, then prints a block to paste into `media.ts`.

**4. Paste the block in and set `shape` and `alt`:**

```ts
{
  type: "video",
  src: "/videos/save-your-love.mp4",
  thumbnail: "/images/media/save-your-love.jpg",
  shape: "tall",
  alt: "Ha Do performing “Save Your Love For Me”",
},
```

Self-hosted clips play in place on click instead of opening TikTok. Add
`href: "https://www.tiktok.com/..."` to a block if you'd rather it still
link out.

**Worth knowing:** the files live in the repo permanently, so keep them
small — the script targets roughly 1–3 MB for a minute of video. Six clips
is fine. Thirty would make the repo unpleasant to clone, and at that point
the videos should move to Vercel Blob instead.
