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

// Deterministic date formatting: UTC, and en-US unless a locale is given, so
// server-rendered and client-hydrated markup always match (avoids React
// hydration mismatch #418). Components pass `localeOf(language)`: the language
// is "en" on the server and on the first client render, and only switches to
// the saved one after hydration, so the first render still matches.
export function formatPostDate(date: string, locale = "en-US"): string {
	if (!date) return "";
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return "";
	return parsed.toLocaleDateString(locale, {
		timeZone: "UTC",
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

type Translate = (key: string, params?: Record<string, string>) => string;

/** A post's category in the reader's language; unknown categories stay as written. */
export function categoryLabel(category: string, t: Translate): string {
	const key = `blog.category.${category.toLowerCase()}`;
	const label = t(key);
	return label === key ? category : label;
}

/** "6 minutes" from the post front matter, in the reader's language. */
export function readTimeLabel(readTime: string, t: Translate): string {
	const minutes = /^(\d+)\s*min(ute)?s?$/i.exec(readTime.trim());
	return minutes ? t("pages2.blog.minutes", { count: minutes[1] }) : readTime;
}
