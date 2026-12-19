// Real people who write for the blog. Posts reference an author by `name` in
// their front matter; unknown names fall back to a generic team byline.
// Bylines matter for search/AdSense quality review: keep them truthful.

export interface Author {
	id: string;
	name: string;
	/** translation key for the short role line */
	roleKey: string;
	/** translation key for the bio paragraph */
	bioKey: string;
	avatar?: string;
	/** Public profiles, also emitted as schema.org `sameAs`. */
	links: { label: string; href: string }[];
}

export const AUTHORS: Author[] = [
	{
		id: "arthur-bugan",
		name: "Arthur Bugan",
		roleKey: "author.arthur.role",
		bioKey: "author.arthur.bio",
		avatar: "https://github.com/ArthurBugan.png?size=96",
		links: [{ label: "GitHub", href: "https://github.com/ArthurBugan" }],
	},
];

export function findAuthor(name?: string): Author | undefined {
	if (!name) return undefined;
	const n = name.trim().toLowerCase();
	return AUTHORS.find((a) => a.name.toLowerCase() === n || a.id === n);
}
