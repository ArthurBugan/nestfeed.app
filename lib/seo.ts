import { findAuthor } from "@/lib/authors";

export const SITE_URL = "https://nestfeed.app";
export const SITE_NAME = "NestFeed";

export function absoluteUrl(path: string): string {
	return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface ArticleJsonLdInput {
	title: string;
	description: string;
	slug: string;
	image?: string;
	datePublished: string;
	author?: string;
}

export function articleJsonLd(post: ArticleJsonLdInput) {
	const url = absoluteUrl(`/blog/${post.slug}`);
	return {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: post.title,
		description: post.description,
		image: post.image || undefined,
		datePublished: post.datePublished,
		dateModified: post.datePublished,
		mainEntityOfPage: { "@type": "WebPage", "@id": url },
		url,
		author: (() => {
			const person = findAuthor(post.author);
			return person
				? {
						"@type": "Person",
						name: person.name,
						url: absoluteUrl("/about"),
						sameAs: person.links.map((l) => l.href),
					}
				: { "@type": "Organization", name: post.author || SITE_NAME };
		})(),
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
		},
	};
}
