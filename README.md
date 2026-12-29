# Bidayat Anime — website (first build)

A static site for the Bidayat Anime brand: home page, episode library, an episode page per video
(the player is a YouTube embed), About, My list, Search, and an Arabic/English switcher with RTL.
Modelled on the structure of myqabas.com; none of its content, artwork or branding is used.

No build step, no backend, no database. Upload the folder to any static host and it works.

## What is in the folder

```
index.html               page shell (header, footer, search overlay, mobile tab bar)
assets/styles.css        all styling (dark green theme, gold accent, RTL rules)
assets/app.js            router + views + Arabic/English strings
assets/logo.svg          the mark used in the header and footer
assets/posters/*.svg     sample poster art (placeholders)
data/site.json           brand, tagline, channel links, contact email
data/episodes.json       THE CONTENT: one object per episode
scripts/make-posters.py  regenerates the placeholder posters
build-standalone.mjs     builds dist/bidayat-anime-preview.html (one self-contained file)
dist/                    built preview file + zip
```

## Adding an episode

Open `data/episodes.json` and add an object to the `episodes` array:

| field | meaning |
|---|---|
| `slug` | url id, lowercase, no spaces (`electricity`) |
| `title_ar`, `title_en` | titles shown per language |
| `desc_ar`, `desc_en` | description under the player and in the hero |
| `series_ar`, `series_en` | grouping; each series with 2+ episodes gets its own row |
| `duration` | `"14:20"` as shown on the card |
| `published` | `"2026-12-28"` (sorts newest first) |
| `channels` | `["ar","en"]` — which channels have the episode |
| `youtube_ar`, `youtube_en` | the YouTube video id, e.g. `dQw4w9WgXcQ` (empty = not published yet) |
| `poster`, `poster_wide` | 2:3 portrait art for cards, ~2.3:1 art for the hero/player |
| `featured` | shows in the home hero carousel |
| `is_new` | shows the "new episode" badge and the New row |

Sample episodes are placeholders (marked in the site's top bar). Replace them with real ones.
Set `"demo": false` in `data/site.json` to remove the notice bar.

## Deploying

Any static host. No server code, no environment variables.

- **Cloudflare Pages** (free): connect the GitHub repo, framework preset "None", build command empty,
  output directory `/`. Or drag the folder into the dashboard.
- **Netlify** (free): drag the folder onto app.netlify.com/drop, or connect the repo.
- **GitHub Pages** (free): push the folder to a repo, Settings → Pages → deploy from branch.
- **Any web host / cPanel**: upload the folder to `public_html`.

A custom domain (e.g. bidayatanime.com) is the only paid part, roughly $10–12/year.

## The studio (admin)

The site reads its content from `data/episodes.json`. The studio is a Git-based CMS on top of the
same file, so saving in the studio commits to the repository and the host rebuilds automatically:

- **Pages CMS** (free, pagescms.org): sign in with the GitHub account that owns the repo, point it at
  the repo, and it gives a form for each field above, with image upload for posters.
- Alternative: **Decap CMS** served at `/admin` on the site's own domain (needs GitHub OAuth).

## Local preview

- `dist/bidayat-anime-preview.html` — one self-contained file (CSS, JS, data and art inlined).
  Opens by double-click, works offline, no server needed.
- Or serve the folder: `python3 -m http.server 8080` and open http://localhost:8080.

## Studio (content management)

The site is managed from its own studio page: `studio.html`.

- Sign in with the work account (bidayatanime@gmail.com).
- Episodes and site settings live in Supabase (Postgres). The public site reads them through the Supabase REST API, so a save in the studio appears on the site immediately.
- One-time setup: create a Supabase project, run `supabase/schema.sql` in its SQL editor, put the Project URL and the anon public key into `assets/supabase-config.js`, create the studio user in Authentication > Users, then run `scripts/migrate-to-supabase.mjs` to copy the existing episodes and settings in.
- `content/episodes/*.json` and `data/*.json` stay as the offline fallback and as the source for that first migration.
