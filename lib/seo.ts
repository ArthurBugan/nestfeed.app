import { findAuthor } from "@/lib/authors";

export const SITE_URL = "https://nestfeed.app";
export const SITE_NAME = "NestFeed";

export function absoluteUrl(path: string): string {
	return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const DEFAULT_OG_IMAGE = absoluteUrl("/og-image.png");

/**
 * Fits a description into the ~160 characters search results show, cutting
 * at a word boundary so snippets never end mid-word.
 */
export function metaDescription(text: string, max = 160): string {
	const clean = text.replace(/\s+/g, " ").trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	const lastSpace = cut.lastIndexOf(" ");
	return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—–-]+$/, "")}…`;
}

export interface PageHeadInput {
	/** Full document title (keep it under ~60 characters). */
	title: string;
	description: string;
	/** Site path, e.g. "/about"; becomes the canonical and og:url. */
	path: string;
	/** Absolute or site-relative image; defaults to the site share card. */
	image?: string;
	type?: "website" | "article";
	/** Extra meta tags (e.g. article:published_time). */
	extra?: Array<Record<string, string>>;
}

/**
 * Every tag a public page needs for search and link previews: title,
 * description, canonical, Open Graph and Twitter. One helper so no page can
 * ship without a canonical or with a duplicate description again.
 */
export function pageHead({
	title,
	description,
	path,
	image,
	type = "website",
	extra = [],
}: PageHeadInput) {
	const url = path === "/" ? SITE_URL : absoluteUrl(path);
	const desc = metaDescription(description);
	const img = image
		? image.startsWith("http")
			? image
			: absoluteUrl(image)
		: DEFAULT_OG_IMAGE;
	return {
		meta: [
			{ title },
			{ name: "description", content: desc },
			{ property: "og:title", content: title },
			{ property: "og:description", content: desc },
			{ property: "og:url", content: url },
			{ property: "og:type", content: type },
			{ property: "og:image", content: img },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: desc },
			{ name: "twitter:image", content: img },
			...extra,
		],
		links: [{ rel: "canonical", href: url }],
	};
}

export interface ArticleJsonLdInput {
	title: string;
	description: string;
	slug: string;
	image?: string;
	datePublished: string;
	dateModified?: string;
	author?: string;
}

export function articleJsonLd(post: ArticleJsonLdInput) {
	const url = absoluteUrl(`/blog/${post.slug}`);
	return {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: post.title,
		description: post.description,
		image: post.image
			? post.image.startsWith("http")
				? post.image
				: absoluteUrl(post.image)
			: undefined,
		datePublished: post.datePublished,
		dateModified: post.dateModified || post.datePublished,
		inLanguage: "en",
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
			logo: { "@type": "ImageObject", url: absoluteUrl("/logo-512.png") },
		},
	};
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Home page graph: the organization, the website and the app itself. */
export function homeJsonLd() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": ORGANIZATION_ID,
				name: SITE_NAME,
				url: SITE_URL,
				logo: absoluteUrl("/logo-512.png"),
				email: "admin@nestfeed.app",
				founder: { "@type": "Person", name: "Arthur Bugan" },
				sameAs: [
					"https://github.com/ArthurBugan/nestfeed.app",
					"https://discord.gg/Hp4MvPanwr",
				],
			},
			{
				"@type": "WebSite",
				"@id": `${SITE_URL}/#website`,
				url: SITE_URL,
				name: SITE_NAME,
				publisher: { "@id": ORGANIZATION_ID },
				inLanguage: "en",
			},
			{
				"@type": "SoftwareApplication",
				name: SITE_NAME,
				url: SITE_URL,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Web, Chrome, Firefox, Android, iOS",
				publisher: { "@id": ORGANIZATION_ID },
				offers: [
					{ "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
					{
						"@type": "Offer",
						name: "Basic",
						price: "3.99",
						priceCurrency: "USD",
					},
					{
						"@type": "Offer",
						name: "Pro",
						price: "9.99",
						priceCurrency: "USD",
					},
				],
			},
		],
	};
}

export function aboutJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		url: absoluteUrl("/about"),
		name: `About ${SITE_NAME}`,
		about: { "@id": ORGANIZATION_ID },
		mainEntity: {
			"@type": "Person",
			name: "Arthur Bugan",
			jobTitle: "Founder & developer",
			worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
			sameAs: ["https://github.com/ArthurBugan"],
		},
	};
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: item.name,
			item: absoluteUrl(item.path),
		})),
	};
}
