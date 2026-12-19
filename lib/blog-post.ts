import { createServerFn } from "@tanstack/react-start";
import type { GuidePost } from "@/lib/blog-format";

export interface RelatedGuide {
	slug: string;
	title: string;
	category: string;
}

export interface BlogPostPayload {
	/** Post metadata; the markdown body is dropped since `markup` carries it. */
	post: GuidePost;
	/** Rendered HTML, so server and client produce identical markup. */
	markup: string;
	/** Display date, formatted once on the server. */
	date: string;
	/** Share card (PNG) for link previews; site default when none exists. */
	ogImage: string;
	related: RelatedGuide[];
}

// Posts start with "# Title", which the page already renders as its <h1>;
// drop it so the article has a single h1 and no repeated title.
function stripLeadingTitle(markdown: string): string {
	return markdown.replace(/^\s*#\s+[^\n]*\n+/, "");
}

/**
 * Loads one post on the server. Keeping the guides and the markdown pipeline
 * behind a server function keeps them out of the client bundle that every
 * page downloads. Resolves to null when the post does not exist.
 */
export const getBlogPost = createServerFn({ method: "GET" })
	.validator((slug: string) => slug)
	.handler(async ({ data: slug }): Promise<BlogPostPayload | null> => {
		const { findLocalGuide, formatPostDate, localGuides, SHOW_LEGACY_POSTS } =
			await import("@/lib/blog-guides");
		const { renderMarkdown } = await import("@/lib/markdown");
		const { default: ogCards } = await import(
			"../public/images/og/manifest.json"
		);

		let post: GuidePost | null = findLocalGuide(slug) ?? null;

		// The machine-generated archive is hidden during the AdSense review
		// period; direct URLs to it answer 404 until it is re-enabled.
		if (!post && SHOW_LEGACY_POSTS) {
			const base = import.meta.env.VITE_BASE_URL;
			const response = await fetch(`${base}/api/v3/blog/${slug}`);
			const isJson = (response.headers.get("content-type") || "").includes(
				"application/json",
			);
			if (response.ok && isJson) {
				const json = await response.json();
				// Endpoint may return the bare post, `{ data: post }`, or `{ data: { data: post } }`
				const candidate = json?.data?.data ?? json?.data ?? json;
				if (
					candidate &&
					typeof candidate === "object" &&
					!Array.isArray(candidate) &&
					candidate.slug
				) {
					post = candidate as GuidePost;
				}
			}
		}
		if (!post) return null;
		const current = post;

		const { markup } = await renderMarkdown(
			stripLeadingTitle(current.content ?? ""),
		);

		// Same-category guides rank first, then the most recent others; the
		// current post itself is never listed.
		const related = localGuides
			.filter((g) => g.slug !== current.slug)
			.sort((a, b) => {
				const aMatch = a.category === current.category ? 1 : 0;
				const bMatch = b.category === current.category ? 1 : 0;
				if (aMatch !== bMatch) return bMatch - aMatch;
				return b.date_created.localeCompare(a.date_created);
			})
			.slice(0, 3)
			.map((g) => ({ slug: g.slug, title: g.title, category: g.category }));

		return {
			post: { ...current, content: "" },
			markup,
			date: current.date_created ? formatPostDate(current.date_created) : "",
			ogImage: (ogCards as string[]).includes(current.slug)
				? `/images/og/${current.slug}.png`
				: "/og-image.png",
			related,
		};
	});
