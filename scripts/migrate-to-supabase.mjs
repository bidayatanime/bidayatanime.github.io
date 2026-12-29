// Copies content/episodes/*.json and data/site.json into Supabase.
// Usage:
//   SUPABASE_URL=... SUPABASE_ANON_KEY=... STUDIO_EMAIL=... STUDIO_PASSWORD=... node scripts/migrate-to-supabase.mjs
import fs from "node:fs";
import path from "node:path";

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_ANON_KEY;
const EMAIL = process.env.STUDIO_EMAIL;
const PASS = process.env.STUDIO_PASSWORD;
if (!URL_ || !KEY || !EMAIL || !PASS) {
  console.error("Need SUPABASE_URL, SUPABASE_ANON_KEY, STUDIO_EMAIL, STUDIO_PASSWORD");
  process.exit(1);
}

const auth = await fetch(`${URL_}/auth/v1/token?grant_type=password`, {
  method: "POST",
  headers: { apikey: KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ email: EMAIL, password: PASS })
}).then(r => r.json());
if (!auth.access_token) { console.error("sign-in failed", auth); process.exit(1); }
const H = { apikey: KEY, Authorization: `Bearer ${auth.access_token}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" };

const files = fs.readdirSync("content/episodes").filter(f => f.endsWith(".json"));
const rows = files.map((f, i) => {
  const e = JSON.parse(fs.readFileSync(path.join("content/episodes", f), "utf8"));
  const slug = e.slug || f.replace(/\.json$/, "");
  const channels = [];
  if ((e.youtube_ar || "").trim() || !(e.youtube_en || "").trim()) channels.push("ar");
  if ((e.youtube_en || "").trim()) channels.push("en");
  return {
    slug,
    title_ar: e.title_ar || "", title_en: e.title_en || "",
    desc_ar: e.desc_ar || "", desc_en: e.desc_en || "",
    series_ar: e.series_ar || "", series_en: e.series_en || "",
    duration: e.duration || "",
    youtube_ar: e.youtube_ar || "", youtube_en: e.youtube_en || "",
    poster: e.poster || `assets/posters/${slug}.svg`,
    thumb: e.thumb || `assets/posters/${slug}-thumb.svg`,
    poster_wide: e.poster_wide || `assets/posters/${slug}-wide.svg`,
    channels,
    published_at: e.published || null,
    is_new: !!e.is_new, featured: !!e.featured,
    is_published: true,
    sort_order: (i + 1) * 10
  };
});

const epRes = await fetch(`${URL_}/rest/v1/episodes?on_conflict=slug`, {
  method: "POST", headers: H, body: JSON.stringify(rows)
});
console.log("episodes:", epRes.status, rows.length, "rows");
if (!epRes.ok) console.log(await epRes.text());

const site = JSON.parse(fs.readFileSync("data/site.json", "utf8"));
const sRes = await fetch(`${URL_}/rest/v1/site_settings?on_conflict=id`, {
  method: "POST", headers: H,
  body: JSON.stringify([{ id: 1, data: site }])
});
console.log("settings:", sRes.status);
if (!sRes.ok) console.log(await sRes.text());
