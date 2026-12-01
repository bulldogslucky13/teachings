---
name: add-teaching
description: Add a teaching Cameron has just taught to the teachings site, and make its "Audio Only" cover for the YouTube upload. Use whenever Cameron says he taught a lesson, sermon, College Hour or series message and wants it on the site ("add it to the site", "put this weekend's teaching up", "flip featured"), asks for the audio-only cover or YouTube still for a teaching, or sends the YouTube link or notes PDF for a teaching that is already in as a placeholder.
---

# Add a teaching to the site

Each teaching is one entry in `lib/teachings/teachings.ts`, with its cover image in
`public/images/`. Series pages, the sitemap and the canon strip all derive from those
entries, so the entry is the whole change. Recent examples: PR #25 (second message in a
series) and PR #21 (first message in a new series).

## Gather first

1. **The transcript** (a Google Doc titled `M/D/YY - <working title>`). It is the source
   for the description, Scripture and topics. Read it whole.
2. **The final title.** The doc title, the first slide and what was preached can differ.
   Ask Cameron unless he has said.
3. **The YouTube link.** It usually doesn't exist yet when the teaching first goes in,
   because the YouTube upload needs the audio-only cover from this skill. Ask for it;
   don't block on it (see "Placeholders"). The notes PDF you make yourself (see "The
   notes PDF").
4. **Whether to flip featured** to the new teaching. Cameron normally does.

## The entry

Copy the shape of the previous entry, and check `type Teaching` at the bottom of the file.

- `id`: the next number, as a string. `date`: the day it was taught, `YYYY-MM-DD`.
- `series`: the exact string the series' other teachings use; it is also the series
  page's name and slug, and series pages have shareable links, so don't rename a series
  once it is live. A seasonal series that will recur carries its year from the start
  ("Advent 2026"), so next year's doesn't collide with it.
- `coverPhoto`: the series art (the first slide of the deck), saved as
  `public/images/M-D-YY_<series-slug>.jpg` at 960×540 and about 150–250 KB. Every
  teaching in a series reuses the first one's file.
- `description`: one paragraph in Cameron's voice, built from the transcript: the
  question the message answers, its main points in order with their key passages, and
  where it lands. Quote short phrases from Scripture as the transcript does. No
  invented claims or applications.
- `scripture`: each passage read or preached from. The one or two the message is built
  on are `featured` (shown on the page); everything else mentioned is
  `cross-referenced`. Verses are strings, one per verse. Book names match the rest of
  the file (`Psalm`, not `Psalms`).
- `topics`: lowercase, 10–20, from broad (`hope`, `suffering`) to specific (`romans 8:28`).
- `nextInSeries`: set on the previous teaching in the same series, pointing at the new id.
- `isFeatured: true` on the new teaching, and removed from the one that had it. Only one
  teaching may be featured.

## The "Audio Only" cover

The still image shown over the audio on YouTube. It is the series art with an
"Audio Only" label, 1920×1080 PNG. Past covers:

- *Sola Scriptura Case Studies*: the label as spaced capitals in white on a red block,
  the series' red, set into the title stack.
- *Son of Promise*: "Audio Only" in an italic serif, the gold of the title, centred
  under the title.
- *The Promised One*: "Audio Only" in the series' script face and its cream colour,
  centred under the subtitle.

The rule across all three: the label belongs to the art. It uses the series' own type
and one of its colours, sits centred (or aligned with the title block) in clear space
below the title, and is clearly secondary to the title. No new colours, no new fonts,
no boxes the art doesn't already use.

When the series has a slide builder in `scripts/slides/<series>/`, make it there:
`npm run audio-cover` (`--no-publish` to keep it out of Dropbox) builds
`dist/<Series> - Audio Only.png` from the deck's own cover with `cover({ badge })`.
Adjust the badge in that series' `lib/slides.js` to follow the rule above, render, and
look at the PNG before handing it over. Without a builder, ask Cameron for the art file
and make the PNG to the same rule.

Send Cameron the PNG (it goes in the YouTube upload) and say where it was saved.

## The notes PDF

The notes are the slide deck as taught, exported from the published Keynote file
(`<Dropbox>/College Hour/<term>/<series folder>/<week folder>/<file>.key`; the series'
`series.js` and `lib/publish.js` give the path). Open it read-only and close it unsaved:

```bash
osascript -e 'tell application "Keynote"
  set d to open (POSIX file "<deck>.key")
  export d to (POSIX file "<out>/M-D-YY_<slug>.pdf") as PDF with properties {PDF image quality:Good, skipped slides:false}
  close d saving no
end tell'
```

Export to the series builder's `dist/notes/` (not Dropbox). Check the page count matches
the deck's slide count and look at the first page (`qlmanage -t -s 900 -o <dir> <pdf>`).
If the deck was edited in Keynote after its last build, that is fine: the PDF should be
what was on screen.

Then upload it to the site's Vercel Blob store, under `teaching-notes/`, with no random
suffix so the URL is predictable:

```
https://schtowkzjmfht9nx.public.blob.vercel-storage.com/teaching-notes/M-D-YY_<slug>.pdf
```

1. The CLI must have `vercel blob` (68.0.0 does). This Mac has an old 23.1.2 copy at
   `/usr/local/bin/vercel` that some shells find first; if `vercel --version` says 23,
   use `~/.nvm/versions/node/v24.12.0/bin/vercel`. It must be signed in as
   `bulldogslucky13` (`vercel whoami`); if not, Cameron runs `vercel login` himself,
   never you.
2. Link the checkout to the `teachings` project if it has no `.vercel/` folder:
   `vercel link --yes --project teachings`. That writes a short-lived
   `VERCEL_OIDC_TOKEN` to `.env.local` (git-ignored). Never print or paste the token.
3. Upload. The OIDC token needs the store id with it; the store is `teachings-blob`,
   `store_SCHTowkZjmFhT9nX` (`vercel blob list-stores` to confirm):

   ```bash
   set -a; . ./.env.local; set +a
   BLOB_STORE_ID=store_SCHTowkZjmFhT9nX vercel blob put <pdf> \
     --access public --pathname teaching-notes/M-D-YY_<slug>.pdf --content-type application/pdf
   ```

   The random suffix is off by default, and without `--force` an existing file is never
   overwritten. Uploading publishes the file publicly, so confirm the file and the
   pathname with Cameron first unless he has asked for this teaching's upload.
4. Check the URL answers: `curl -sI <url>` returns 200 and `content-type: application/pdf`.
   Then set `notesUrl` to it.

## Placeholders

When the YouTube link or notes PDF isn't available yet:

- `videoUrl`: `"https://www.youtube.com/embed/PLACEHOLDER"`. A placeholder that ships
  shows a broken player, so a PR with one is opened as a **draft** (see "Check").
- `notesUrl`: leave it out until the PDF exists (it is optional).

When Cameron sends the link later, convert it to the embed form
(`https://www.youtube.com/embed/<id>`; take the id from `watch?v=`, `youtu.be/` or
`/live/` links), push it to the same PR, tick its box in the PR description, and mark
the PR ready for review (`gh pr ready <number>`) once nothing is left to fill.

## Check

1. `npm test` and `npm run build` pass.
2. Run the site and open the home page (the featured teaching), the teaching's page and
   its series page. The cover should show, Scripture should read correctly, and the
   series page should list the teachings in order.
3. Commit on a branch named for the teaching and open a PR titled like
   `Add '<Title>' teaching and flip featured to it`. The body says which series it
   joins and lists each placeholder still to fill as an unticked checkbox under
   "Before merging".
   - Any placeholder left (usually the video link): open it as a draft,
     `gh pr create --draft`, so it can't be merged by mistake.
   - Nothing left to fill: open it ready for review.

Then offer the YouTube title and description (the `youtube-description` skill).
