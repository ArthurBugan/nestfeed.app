// Checks every blog post in content/posts before it ships: the front matter
// the site, the sitemap and the share cards rely on, and the basics an
// AdSense / search quality review looks at (real author, real length).
import { describe, expect, it } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { findAuthor } from "@/lib/authors";
import { metaDescription } from "@/lib/seo";

const root = path.resolve(import.meta.dir, "..");
const postsDir = path.join(root, "content/posts");
const ogManifest: string[] = JSON.parse(
	readFileSync(path.join(root, "public/images/og/manifest.json"), "utf8"),
);

const posts = readdirSync(postsDir)
	.filter((file) => file.endsWith(".md"))
	.map((file) => {
		const { data, content } = matter(
			readFileSync(path.join(postsDir, file), "utf8"),
		);
		return { slug: file.replace(/\.md$/, ""), data, content };
	});

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("blog posts", () => {
	it("exist", () => {
		expect(posts.length).toBeGreaterThan(0);
	});

	it("have unique ids and titles", () => {
		const ids = posts.map((p) => String(p.data.id));
		const titles = posts.map((p) => String(p.data.title).toLowerCase());
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(titles).size).toBe(titles.length);
	});

	it("use URL-safe slugs", () => {
		for (const post of posts) {
			expect(post.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		}
	});

	for (const post of posts) {
		describe(post.slug, () => {
			it("has the required front matter", () => {
				for (const field of [
					"id",
					"title",
					"description",
					"date",
					"readTime",
					"category",
					"author",
					"image",
				]) {
					expect(String(post.data[field] ?? "").trim()).not.toBe("");
				}
				expect(typeof post.data.featured).toBe("boolean");
			});

			it("renders a meta description of 50–160 chars that ends on a whole word", () => {
				const source = String(post.data.description);
				const meta = metaDescription(source);
				expect(source.length).toBeGreaterThanOrEqual(50);
				expect(meta.length).toBeLessThanOrEqual(160);
				if (meta !== source) {
					// Cut versions end in "…" right after a word the source also has.
					const kept = meta.replace(/…$/, "");
					expect(source.startsWith(kept)).toBe(true);
					expect(source[kept.length]).toMatch(/\s|[,.;:]/);
				}
			});

			it("has a valid date that is not in the future", () => {
				const date = new Date(String(post.data.date));
				expect(Number.isNaN(date.getTime())).toBe(false);
				expect(date.getTime()).toBeLessThanOrEqual(Date.now());
			});

			it("is written by a known author", () => {
				expect(findAuthor(String(post.data.author))).toBeDefined();
			});

			it("points at a cover image that exists", () => {
				expect(
					existsSync(path.join(root, "public", String(post.data.image))),
				).toBe(true);
			});

			it("has a share card (run `bun run og` after adding a post)", () => {
				expect(ogManifest).toContain(post.slug);
				expect(
					existsSync(path.join(root, "public/images/og", `${post.slug}.png`)),
				).toBe(true);
			});

			it("is long enough not to read as thin content (≥ 500 words)", () => {
				expect(words(post.content)).toBeGreaterThanOrEqual(500);
			});

			it("states its read time in minutes", () => {
				expect(String(post.data.readTime)).toMatch(/^\d+ minutes?$/);
			});
		});
	}
});
