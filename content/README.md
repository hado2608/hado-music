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
