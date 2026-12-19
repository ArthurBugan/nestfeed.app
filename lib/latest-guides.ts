import { createServerFn } from "@tanstack/react-start";
import type { GuidePost } from "@/lib/blog-format";

export interface GuideSummary {
	slug: string;
	title: string;
	description: string;
	/** Pre-formatted for display (server and client must render the same). */
	date: string;
	category: string;
	readTime: string;
}

/**
 * Newest guides for the landing page. Runs on the server only, so the
 * markdown bodies of every post never ship in the landing bundle.
 */
export const getLatestGuides = createServerFn({ method: "GET" }).handler(
	async (): Promise<GuideSummary[]> => {
		const { localGuides, formatPostDate } = await import("@/lib/blog-guides");
		return localGuides.slice(0, 3).map((g) => ({
			slug: g.slug,
			title: g.title,
			description: g.description,
			date: formatPostDate(g.date_created),
			category: g.category,
			readTime: g.readTime,
		}));
	},
);

/** Every guide's metadata for the blog index, without the markdown bodies. */
export const getGuideList = createServerFn({ method: "GET" }).handler(
	async (): Promise<GuidePost[]> => {
		const { localGuides } = await import("@/lib/blog-guides");
		return localGuides.map((g) => ({ ...g, content: "" }));
	},
);
