// Sanity checks on what the site publishes: the crawl and ads files, the
// sitemap and RSS feed, links inside posts, and the server cache list. They
// catch the "forgot to regenerate" and "linked to a page that does not exist"
// class of mistakes before a deploy.
import { describe, expect, it } from "bun:test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { PUBLIC_PAGES } from "@/lib/public-pages";

const root = path.resolve(import.meta.dir, "..");
const read = (file: string) => readFileSync(path.join(root, file), "utf8");

const postSlugs = readdirSync(path.join(root, "content/posts"))
	.filter((file) => file.endsWith(".md"))
	.map((file) => file.replace(/\.md$/, ""));

// Site paths served by a route file (src/routes/_app/<name>.tsx or
// <name>/index.tsx), plus the auth pages.
const appRoutes = new Set(
	readdirSync(path.join(root, "src/routes/_app"))
		.filter((name) => !name.startsWith("-"))
		.map((name) => `/${name.replace(/\.tsx$/, "")}`)
		.map((route) => (route === "/index" ? "/" : route)),
);
for (const name of readdirSync(path.join(root, "src/routes/_auth"))) {
	if (!name.startsWith("-")) appRoutes.add(`/${name}`);
}

describe("robots.txt", () => {
	const robots = read("public/robots.txt");

	it("points crawlers at the sitemap on the canonical domain", () => {
		expect(robots).toContain("Sitemap: https://nestfeed.app/sitemap.xml");
	});

	it("keeps private areas out of search", () => {
		for (const path of ["/dashboard", "/login", "/register", "/share"]) {
			expect(robots).toContain(`Disallow: ${path}`);
		}
	});

	it("does not block the blog or the home page", () => {
		expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
		expect(robots).not.toMatch(/^Disallow: \/blog/m);
	});
});

describe("ads.txt", () => {
	it("authorizes the AdSense publisher account", () => {
		expect(read("public/ads.txt").trim()).toBe(
			"google.com, pub-4077364511521347, DIRECT, f08c47fec0942fa0",
		);
	});
});

describe("sitemap.xml", () => {
	const sitemap = read("public/sitemap.xml");
	const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

	it("lists every post (run `bun run sitemap` after adding one)", () => {
		for (const slug of postSlugs) {
			expect(locs).toContain(`https://nestfeed.app/blog/${slug}`);
		}
	});

	it("lists the main public pages", () => {
		for (const page of [
			"",
			"/about",
			"/blog",
			"/faq",
			"/contact",
			"/privacy",
			"/terms",
		]) {
			expect(locs).toContain(`https://nestfeed.app${page}`);
		}
	});

	it("only lists canonical, public, unique URLs", () => {
		expect(new Set(locs).size).toBe(locs.length);
		for (const loc of locs) {
			expect(loc).toStartWith("https://nestfeed.app");
			expect(loc).not.toMatch(
				/^https:\/\/nestfeed\.app\/(dashboard|login|register|share|forgot-password)(\/|$)/,
			);
		}
	});
});

describe("rss.xml", () => {
	const rss = read("public/rss.xml");

	it("is a well-formed RSS 2.0 document", () => {
		const doc = new DOMParser().parseFromString(rss, "application/xml");
		expect(doc.querySelector("parsererror")).toBeNull();
		expect(doc.documentElement.getAttribute("version")).toBe("2.0");
	});

	it("has one item per post", () => {
		const links = [
			...rss.matchAll(/<link>https:\/\/nestfeed\.app\/blog\/([^<]+)<\/link>/g),
		].map((m) => m[1]);
		expect(links.sort()).toEqual([...postSlugs].sort());
	});
});

describe("share cards", () => {
	it("match the posts exactly (no missing, no leftovers)", () => {
		const manifest: string[] = JSON.parse(
			read("public/images/og/manifest.json"),
		);
		const pngs = readdirSync(path.join(root, "public/images/og"))
			.filter((file) => file.endsWith(".png"))
			.map((file) => file.replace(/\.png$/, ""));
		expect([...manifest].sort()).toEqual([...postSlugs].sort());
		expect(pngs.sort()).toEqual([...postSlugs].sort());
	});
});

describe("links inside posts", () => {
	for (const slug of postSlugs) {
		const { content } = matter(read(`content/posts/${slug}.md`));
		const targets = [...content.matchAll(/\]\((\/[^)\s#]*)(?:#[^)]*)?\)/g)].map(
			(m) => m[1],
		);

		it(`${slug} only links to pages and files that exist`, () => {
			const broken = targets.filter((target) => {
				if (target.startsWith("/blog/")) {
					return !postSlugs.includes(target.slice("/blog/".length));
				}
				if (/\.[a-z0-9]+$/i.test(target)) {
					return !existsSync(path.join(root, "public", target));
				}
				const first = `/${target.split("/")[1] ?? ""}`;
				return !appRoutes.has(target === "/" ? "/" : first);
			});
			expect(broken).toEqual([]);
		});

		it(`${slug} does not use the old brand name in its text`, () => {
			// Old slugs may still contain "groupify" inside link URLs.
			const prose = content.replace(/\]\([^)]*\)/g, "]");
			expect(prose).not.toMatch(/groupify/i);
		});
	}
});

describe("server-cached pages (lib/public-pages.ts)", () => {
	it("never include signed-in or per-user areas", () => {
		for (const page of PUBLIC_PAGES) {
			expect(page).not.toMatch(
				/^\/(dashboard|share|login|register|forgot-password|subscriptions)/,
			);
		}
	});

	it("each map to a real route", () => {
		for (const page of PUBLIC_PAGES) {
			const first = `/${page.split("/")[1] ?? ""}`;
			expect(appRoutes.has(page === "/" ? "/" : first)).toBe(true);
		}
	});
});

describe("client code", () => {
	const sources = (dir: string, out: string[] = []): string[] => {
		for (const entry of readdirSync(dir)) {
			const file = path.join(dir, entry);
			if (statSync(file).isDirectory()) sources(file, out);
			else if (/\.tsx?$/.test(file)) out.push(file);
		}
		return out;
	};

	it("reads build-time settings from import.meta.env, not process.env", () => {
		// Vite does not define process.env in the browser: such values are
		// silently undefined in production.
		const offenders = ["src", "components", "hooks", "lib"]
			.flatMap((dir) => sources(path.join(root, dir)))
			.filter((file) => /process\.env\./.test(readFileSync(file, "utf8")))
			.map((file) => path.relative(root, file));
		expect(offenders).toEqual([]);
	});

	it("checks out payments in live mode unless told otherwise", () => {
		const billing = read("components/settings/billing-settings.tsx");
		expect(billing).not.toMatch(/mode:\s*["']test["']/);
	});
});

describe("privacy policy", () => {
	// The Chrome Web Store rejects the extension unless the policy it links to
	// (nestfeed.app/privacy) covers collection, processing, storage and sharing
	// of the extension's data. Keep every one of these sections.
	const policy = read("src/routes/_app/privacy.tsx");

	it("has a browser extension section linked from the top", () => {
		expect(policy).toContain('id="browser-extension"');
		expect(policy).toContain('href="#browser-extension"');
	});

	it.each([
		"Data the extension collects",
		"Data that stays on Your device",
		"How We process this data",
		"How and where the data is stored, and for how long",
		"Who We share this data with",
		"Permissions the extension requests",
		"Limited Use",
		"Your choices",
	])("covers %s", (heading) => {
		expect(policy).toContain(`<h3>${heading}</h3>`);
	});
});
