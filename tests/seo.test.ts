import { describe, expect, it } from "bun:test";
import {
	absoluteUrl,
	articleJsonLd,
	metaDescription,
	pageHead,
} from "@/lib/seo";

describe("absoluteUrl", () => {
	it("prefixes the site url", () => {
		expect(absoluteUrl("/blog/x")).toBe("https://nestfeed.app/blog/x");
	});

	it("adds the leading slash when missing", () => {
		expect(absoluteUrl("about")).toBe("https://nestfeed.app/about");
	});
});

describe("articleJsonLd", () => {
	const post = {
		title: "T",
		description: "D",
		slug: "t",
		image: "https://cdn/img.png",
		datePublished: "2026-08-22",
		author: "Arthur",
	};

	it("emits a valid Article shape", () => {
		const ld = articleJsonLd(post);
		expect(ld["@type"]).toBe("Article");
		expect(ld.headline).toBe("T");
		expect(ld.url).toBe("https://nestfeed.app/blog/t");
		expect(ld.author.name).toBe("Arthur");
		expect(ld.publisher.url).toBe("https://nestfeed.app");
	});

	it("falls back to NestFeed as author", () => {
		const { author, image } = articleJsonLd({ ...post, author: undefined });
		expect(author.name).toBe("NestFeed");
	});
});

describe("metaDescription", () => {
	it("keeps short text as is", () => {
		expect(metaDescription("Short  text.")).toBe("Short text.");
	});

	it("cuts long text at a word boundary within the limit", () => {
		const long = "word ".repeat(60);
		const out = metaDescription(long);
		expect(out.length).toBeLessThanOrEqual(160);
		expect(out.endsWith("word…")).toBe(true);
	});
});

describe("pageHead", () => {
	it("emits canonical, og and twitter tags for the path", () => {
		const head = pageHead({ title: "A", description: "B", path: "/faq" });
		expect(head.links).toEqual([
			{ rel: "canonical", href: "https://nestfeed.app/faq" },
		]);
		const og = Object.fromEntries(
			head.meta
				.filter((m) => "property" in m)
				.map((m) => [m.property, m.content]),
		);
		expect(og["og:url"]).toBe("https://nestfeed.app/faq");
		expect(og["og:image"]).toBe("https://nestfeed.app/og-image.png");
	});

	it("makes relative images absolute and uses the bare origin for home", () => {
		const head = pageHead({
			title: "A",
			description: "B",
			path: "/",
			image: "/x.png",
		});
		expect(head.links[0].href).toBe("https://nestfeed.app");
		expect(head.meta).toContainEqual({
			property: "og:image",
			content: "https://nestfeed.app/x.png",
		});
	});
});
