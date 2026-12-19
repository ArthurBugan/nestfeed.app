// lib/blog-format.ts
// Blog constants, types and formatting helpers. Deliberately free of the
// content-collections import, so client code can use them without shipping
// every post body in its bundle (the bodies load via server functions).
import type { BlogPost } from "@/hooks/useQuery/useBlog";

// The legacy Directus archive ("channel analytical overview" machine posts)
// is hidden during the AdSense review period. Re-enable by flipping these two
// constants (and setting INCLUDE_LEGACY_POSTS=1 for the sitemap generator).
export const SHOW_LEGACY_POSTS = false;
export const INCLUDE_LEGACY_POSTS = false;

export type GuidePost = {
	id: string;
	slug: string;
	title: string;
	description: string;
	date_created: string;
	readTime: string;
	category: string;
	author: string;
	image: string;
	featured: boolean;
	content: string;
};

// Type guard so legacy + guide posts can share the blog grid.
export type BlogListPost = BlogPost | GuidePost;
export const postDate = (post: BlogListPost) => String(post.date_created ?? "");

// Deterministic date formatting: fixed locale + UTC, so server-rendered and
// client-hydrated markup always match (avoids React hydration mismatch #418).
export function formatPostDate(date: string): string {
	if (!date) return "";
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return "";
	return parsed.toLocaleDateString("en-US", {
		timeZone: "UTC",
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}
