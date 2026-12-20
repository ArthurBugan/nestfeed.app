// Marketing and blog routes whose server-rendered HTML is the same for every
// visitor, so the server may cache it (see lib/page-cache.ts and src/server.ts).
// Never list /dashboard, /share, /login or anything else that depends on who
// is asking. tests/public-pages.test.ts keeps this honest.
export const PUBLIC_PAGES = [
	"/",
	"/about",
	"/blog",
	"/blog/**",
	"/changelog",
	"/contact",
	"/faq",
	"/privacy",
	"/support",
	"/terms",
] as const;
