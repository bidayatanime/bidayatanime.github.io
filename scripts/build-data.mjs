// Builds data/episodes.json from content/episodes/*.json
// Runs locally (npm-less: `node scripts/build-data.mjs`) and in GitHub Actions on every push.
import fs from "node:fs";
import path from "node:path";

const DIR = "content/episodes";
const OUT = "data/episodes.json";

const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")) : [];
const problems = [];

const episodes = files.map((file) => {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  let e;
  try {
    e = JSON.parse(raw);
  } catch (err) {
    problems.push(`${file}: invalid JSON (${err.message})`);
    return null;
  }
  const slug = (e.slug || file.replace(/\.json$/, "")).trim();
  if (!slug) problems.push(`${file}: missing slug`);
  if (!e.title_ar && !e.title_en) problems.push(`${file}: needs at least one title`);

  const art = (suffix) => `assets/posters/${slug}${suffix}`;
  const exists = (p) => fs.existsSync(p);

  const thumb = (e.thumb || "").trim() || (exists(art("-thumb.svg")) ? art("-thumb.svg") : "");
  const poster = exists(art(".svg")) ? art(".svg") : thumb;
  const posterWide = exists(art("-wide.svg")) ? art("-wide.svg") : thumb;

  const channels = [];
  if ((e.youtube_ar || "").trim() || !(e.youtube_en || "").trim()) channels.push("ar");
  if ((e.youtube_en || "").trim()) channels.push("en");

  return {
    slug,
    title_ar: e.title_ar || "",
    title_en: e.title_en || "",
    desc_ar: e.desc_ar || "",
    desc_en: e.desc_en || "",
    series_ar: e.series_ar || "",
    series_en: e.series_en || "",
    duration: e.duration || "",
    published: e.published || "",
    channels,
    youtube_ar: (e.youtube_ar || "").trim(),
    youtube_en: (e.youtube_en || "").trim(),
    poster,
    poster_wide: posterWide,
    thumb,
    featured: !!e.featured,
    is_new: !!e.is_new,
  };
}).filter(Boolean);

episodes.sort((a, b) => String(b.published).localeCompare(String(a.published)) || a.slug.localeCompare(b.slug));

fs.writeFileSync(OUT, JSON.stringify({ episodes }, null, 2) + "\n", "utf8");
console.log(`build-data: ${episodes.length} episodes -> ${OUT}`);
if (problems.length) {
  console.warn("Warnings:\n  " + problems.join("\n  "));
}
