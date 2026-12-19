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

export const DEFAULT_OG_IMAGE = absoluteUrl("/og-image.png");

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
				logo: absoluteUrl("/favicon.svg"),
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
