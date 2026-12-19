import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// Production domain (override with SITE_URL when generating for another host)
const HOSTNAME = (process.env.SITE_URL || "https://nestfeed.app").replace(
	/\/$/,
	"",
);

// Content server (Directus) that backs the runtime blog API
const CONTENT_API =
	process.env.CONTENT_POSTS_URL ||
	"https://directus.nestfeed.app/items/posts?limit=-1";

// Public content routes only — never index the app itself
const EXCLUDED_PREFIXES = [
	"/dashboard",
	"/login",
	"/register",
	"/forgot-password",
	"/subscriptions",
	"/share",
];

// 1. Get static routes from src/routes
function getStaticRoutes(dir, base = "") {
	const routes = [];
	const items = fs.readdirSync(dir);

	for (const item of items) {
		const fullPath = path.join(dir, item);
		const stat = fs.statSync(fullPath);

		if (stat.isDirectory()) {
			// Skip directories starting with $ (dynamic) or __ (root)
			if (item.startsWith("$") || item.startsWith("__")) continue;

			// Handle pathless layouts (starting with _)
			const nextBase = item.startsWith("_") ? base : `${base}/${item}`;
			routes.push(...getStaticRoutes(fullPath, nextBase));
		} else if (item.endsWith(".tsx") || item.endsWith(".ts")) {
			// Skip files starting with $ or __
			if (item.startsWith("$") || item.startsWith("__")) continue;

			const routeName = item.replace(/\.(tsx|ts)$/, "");

			// Handle index files
			if (routeName === "index") {
				routes.push(base || "/");
			} else if (routeName === "route") {
				// route.tsx is usually a layout or a base route
				if (base) routes.push(base);
			} else if (!routeName.startsWith("_")) {
				routes.push(`${base}/${routeName}`);
			}
		}
	}
	return [...new Set(routes)];
}

// Real publication dates per route; routes without one use the build date.
const LASTMOD = {};
// Feed entries for public/rss.xml, newest first.
const FEED = [];

// 2. Original guides shipped with the build (content/posts)
function getLocalGuideSlugs() {
	const dir = path.join(rootDir, "content", "posts");
	if (!fs.existsSync(dir)) return [];
	const slugs = [];
	for (const file of fs.readdirSync(dir)) {
		if (!file.endsWith(".md")) continue;
		const source = fs.readFileSync(path.join(dir, file), "utf8");
		const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
		const slugMatch = frontmatter.match(/^slug:\s*(?:"([^"]+)"|(\S+))/m);
		const slug = slugMatch?.[1] ?? slugMatch?.[2];
		const date = frontmatter.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1];
		if (slug) {
			slugs.push(`/blog/${slug}`);
			if (date) LASTMOD[`/blog/${slug}`] = date;
			const field = (k) => {
				const m = frontmatter.match(
					new RegExp(`^${k}:\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|(.+))$`, "m"),
				);
				return (m?.[1] ?? m?.[2] ?? "").replace(/\\"/g, '"').trim();
			};
			FEED.push({
				slug,
				date,
				title: field("title"),
				description: field("description"),
				category: field("category"),
				author: field("author"),
			});
		}
	}
	return slugs;
}

// The machine-generated archive stays out of the sitemap (and the blog)
// during the AdSense review period. Set INCLUDE_LEGACY_POSTS=1 to restore.
async function getLegacyBlogPosts() {
	if (process.env.INCLUDE_LEGACY_POSTS !== "1") return [];
	try {
		const response = await fetch(CONTENT_API);

		if (!response.ok) {
			console.warn(
				"Failed to fetch blog posts from content server:",
				response.status,
			);
			return [];
		}

		const data = await response.json();

		// Only include published posts with valid slugs in sitemap
		return (data.data || [])
			.filter(
				(post) =>
					post.status === "published" &&
					typeof post.slug === "string" &&
					post.slug.trim() !== "" &&
					post.slug.toLowerCase() !== "null",
			)
			.map((post) => `/blog/${post.slug}`);
	} catch (error) {
		console.warn(
			"Error fetching blog posts from content server:",
			error.message,
		);
		return [];
	}
}

async function generate() {
	console.log(`Generating sitemap for ${HOSTNAME}...`);

	const routesDir = path.join(rootDir, "src/routes");
	const staticRoutes = getStaticRoutes(routesDir);
	const blogPosts = [...getLocalGuideSlugs(), ...(await getLegacyBlogPosts())];

	const filteredStaticRoutes = staticRoutes.filter(
		(route) =>
			!EXCLUDED_PREFIXES.some((prefix) => route.startsWith(prefix)) &&
			// "-" prefixed files are TanStack Router ignored helpers, not pages
			!route.split("/").some((seg) => seg.startsWith("-")) &&
			route !== "",
	);

	const allRoutes = [...new Set(["/", ...filteredStaticRoutes, ...blogPosts])];

	console.log(
		`📝 Found ${blogPosts.length} published blog posts from content server`,
	);
	console.log(`📄 Static public routes: ${filteredStaticRoutes.length}`);

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
	.sort()
	.map(
		(route) => `  <url>
    <loc>${HOSTNAME}${route === "/" ? "" : route}</loc>
    <lastmod>${LASTMOD[route] ?? new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>${route === "/" ? "daily" : route.startsWith("/blog") ? "weekly" : "monthly"}</changefreq>
    <priority>${route === "/" ? "1.0" : route.startsWith("/blog") ? "0.8" : "0.5"}</priority>
  </url>`,
	)
	.join("\n")}
</urlset>`;

	const publicDir = path.join(rootDir, "public");
	if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

	fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap);
	fs.writeFileSync(
		path.join(publicDir, "sitemap.txt"),
		allRoutes.map((r) => `${HOSTNAME}${r === "/" ? "" : r}`).join("\n"),
	);

	const xml = (v) =>
		String(v).replace(
			/[&<>"']/g,
			(c) =>
				({
					"&": "&amp;",
					"<": "&lt;",
					">": "&gt;",
					'"': "&quot;",
					"'": "&apos;",
				})[c],
		);
	const items = FEED.filter((p) => p.date)
		.sort((a, b) => b.date.localeCompare(a.date))
		.map(
			(p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${HOSTNAME}/blog/${p.slug}</link>
      <guid isPermaLink="true">${HOSTNAME}/blog/${p.slug}</guid>
      <description>${xml(p.description)}</description>
      <category>${xml(p.category)}</category>
      <dc:creator>${xml(p.author)}</dc:creator>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
    </item>`,
		);
	const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>NestFeed Blog</title>
    <link>${HOSTNAME}/blog</link>
    <atom:link href="${HOSTNAME}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Practical guides on organizing YouTube subscriptions, curating channel watchlists and sharing collections.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`;
	fs.writeFileSync(path.join(publicDir, "rss.xml"), rss);
	console.log(`📰 RSS feed with ${items.length} posts`);

	console.log(`✅ Sitemap generated with ${allRoutes.length} routes!`);
	console.log(`📍 Saved to: ${path.join(publicDir, "sitemap.xml")}`);
}

generate().catch(console.error);
