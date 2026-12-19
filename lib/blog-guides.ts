// lib/blog-guides.ts
// Original, hand-written guides served by the blog. These live in
// content/posts and are compiled by @content-collections/vite at build time.
// Server-side only in practice: routes read it through the server functions
// in lib/latest-guides.ts and lib/blog-post.ts.
import { allPosts } from "content-collections";
import type { GuidePost } from "@/lib/blog-format";

export {
	type BlogListPost,
	formatPostDate,
	type GuidePost,
	INCLUDE_LEGACY_POSTS,
	postDate,
	SHOW_LEGACY_POSTS,
} from "@/lib/blog-format";

type RawPost = {
	id?: string | number;
	slug?: string;
	title?: string;
	description?: string;
	date?: string;
	readTime?: string;
	category?: string;
	author?: string;
	image?: string;
	featured?: boolean;
	content?: string;
};

// Bridge to the BlogPost shape the blog UIs already consume (Directus posts
// carry `date_created`; guides carry `date`).
export function normalizePost(raw: RawPost & { date?: string }): GuidePost {
	return {
		id: String(raw.id ?? raw.slug ?? ""),
		slug: raw.slug ?? "",
		title: raw.title ?? "",
		description: raw.description ?? "",
		date_created: raw.date ?? "",
		readTime: raw.readTime ?? "",
		category: raw.category ?? "",
		author: raw.author ?? "NestFeed Team",
		image: raw.image ?? "/images/guides/cover-organize.svg",
		featured: raw.featured ?? false,
		content: raw.content ?? "",
	};
}

export const localGuides: GuidePost[] = (
	allPosts as unknown as (RawPost & { date?: string })[]
)
	.map(normalizePost)
	.sort((a, b) => b.date_created.localeCompare(a.date_created));

export function findLocalGuide(slug: string): GuidePost | undefined {
	return localGuides.find((post) => post.slug === slug);
}
