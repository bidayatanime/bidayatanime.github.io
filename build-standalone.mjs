/* Builds one self-contained HTML file: inline CSS, JS, data and poster art.
   Usage: node build-standalone.mjs  ->  dist/bidayat-anime-preview.html */
import fs from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const dataUri = (p, mime) => `data:${mime};base64,` + Buffer.from(read(p)).toString("base64");

let html = read("index.html");
const css = read("assets/styles.css");
const js = read("assets/app.js");
const site = JSON.parse(read("data/site.json"));
const episodes = JSON.parse(read("data/episodes.json"));

episodes.episodes = episodes.episodes.map((ep) => ({ ...ep, poster: dataUri(ep.poster, "image/svg+xml"), poster_wide: dataUri(ep.poster_wide, "image/svg+xml"), thumb: dataUri(ep.thumb, "image/svg+xml") }));

const theme = read('assets/theme.css');
html = html.replace('<link rel="stylesheet" href="assets/theme.css">', `<style>\n${theme}\n</style>`);
html = html.replace('<link rel="stylesheet" href="assets/styles.css">', `<style>\n${css}\n</style>`);
html = html.replace(/src="assets\/avatar-default\.svg"/g, `src="${dataUri("assets/avatar-default.svg", "image/svg+xml")}"`);
html = html.replace(/<img class="brand-mark" src="assets\/logo\.svg"/g, `<img class="brand-mark" src="${dataUri("assets/logo.svg", "image/svg+xml")}"`);
html = html.replace('<link rel="icon" href="assets/logo.svg" type="image/svg+xml">', `<link rel="icon" href="${dataUri("assets/logo.svg", "image/svg+xml")}" type="image/svg+xml">`);
html = html.replace('<script src="assets/app.js"></script>', `<script>window.__DATA__=${JSON.stringify({ site, episodes })};</script>\n<script>\n${js}\n</script>`);

fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist/bidayat-anime-preview.html"), html);
console.log("wrote dist/bidayat-anime-preview.html", (html.length / 1024).toFixed(0) + " KB");
