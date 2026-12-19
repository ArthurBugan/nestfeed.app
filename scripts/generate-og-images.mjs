// Renders a 1200x630 share card (og:image) for every post in content/posts
// into public/images/og/<slug>.png, plus public/images/og/manifest.json that
// the blog reads to know which posts have a card. Uses the locally installed
// Chrome through playwright-core; run with `bun run og` after adding a post.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = path.join(root, "content", "posts");
const outDir = path.join(root, "public", "images", "og");
const font = path.join(
	root,
	"node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
);

const esc = (s) =>
	s.replace(
		/[&<>"]/g,
		(c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
	);

function readPosts() {
	return fs
		.readdirSync(postsDir)
		.filter((f) => f.endsWith(".md"))
		.map((f) => {
			const fm =
				fs
					.readFileSync(path.join(postsDir, f), "utf8")
					.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
			const field = (k) =>
				fm.match(
					new RegExp(`^${k}:\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|(.+))$`, "m"),
				);
			const get = (k) => {
				const m = field(k);
				return (m?.[1] ?? m?.[2] ?? "").replace(/\\"/g, '"').trim();
			};
			return {
				slug: get("slug"),
				title: get("title"),
				category: get("category"),
				author: get("author"),
				readTime: get("readTime"),
			};
		})
		.filter((p) => p.slug && p.title);
}

const mark = `<svg width="44" height="44" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1f7a52"/><g fill="#fff"><rect x="5.5" y="6" width="13" height="2.6" rx="1.3"/><rect x="8.5" y="10.7" width="10" height="2.6" rx="1.3" opacity=".85"/><rect x="11.5" y="15.4" width="7" height="2.6" rx="1.3" opacity=".7"/><circle cx="6.8" cy="12" r="1.3" opacity=".85"/><circle cx="9.8" cy="16.7" r="1.3" opacity=".7"/></g></svg>`;

function card(p) {
	const size = p.title.length > 70 ? 52 : p.title.length > 48 ? 60 : 68;
	return `<!doctype html><html><head><style>
@font-face{font-family:G;src:url("file://${font}") format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:G;background:#fbfbfa;color:#1c1c1a;position:relative;overflow:hidden}
.dots{position:absolute;inset:0;background-image:radial-gradient(circle at 1px 1px,#e4e4e0 1.2px,transparent 0);background-size:22px 22px;-webkit-mask-image:linear-gradient(90deg,transparent 40%,#000 90%)}
.wrap{position:absolute;inset:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:14px;font-size:30px;font-weight:600;letter-spacing:-.02em}
.eyebrow{font-family:ui-monospace,Menlo,monospace;font-size:20px;letter-spacing:.12em;text-transform:uppercase;color:#1f7a52;margin-bottom:22px}
h1{font-size:${size}px;line-height:1.08;letter-spacing:-.03em;font-weight:600;max-width:1000px;text-wrap:balance}
.meta{display:flex;justify-content:space-between;font-size:24px;color:#6b6b66}
.meta b{color:#1c1c1a;font-weight:500}
</style></head><body><div class="dots"></div><div class="wrap">
<div class="brand">${mark}NestFeed</div>
<div><div class="eyebrow">${esc(p.category || "Guide")}</div><h1>${esc(p.title)}</h1></div>
<div class="meta"><span><b>${esc(p.author || "NestFeed")}</b>${p.readTime ? ` · ${esc(p.readTime)} read` : ""}</span><span>nestfeed.app/blog</span></div>
</div></body></html>`;
}

const posts = readPosts();
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = path.join(outDir, ".card.html");
for (const p of posts) {
	fs.writeFileSync(tmp, card(p));
	await page.goto(`file://${tmp}`);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: path.join(outDir, `${p.slug}.png`) });
	console.log(`🖼  ${p.slug}.png`);
}
fs.rmSync(tmp);
await browser.close();
fs.writeFileSync(
	path.join(outDir, "manifest.json"),
	`${JSON.stringify(posts.map((p) => p.slug).sort(), null, "\t")}\n`,
);
console.log(`✅ ${posts.length} share cards in public/images/og/`);
