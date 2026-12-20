// The API lives on its own origin in production (VITE_BASE_URL). Pages that
// talk to it ask the browser to open that connection early: DNS, TCP and TLS
// to a server overseas cost several round trips before the first request.

/** Origin of `baseUrl` when it is absolute, otherwise null (same-origin). */
export function apiOrigin(baseUrl: string | undefined): string | null {
	if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) return null;
	try {
		return new URL(baseUrl).origin;
	} catch {
		return null;
	}
}

/** `<link rel="preconnect">` for the API, or nothing when it is same-origin. */
export function apiPreconnectLinks(
	baseUrl: string | undefined = import.meta.env.VITE_BASE_URL,
) {
	const origin = apiOrigin(baseUrl);
	// Requests send the auth cookie, so the warmed connection must be the
	// credentialed one.
	return origin
		? [
				{
					rel: "preconnect",
					href: origin,
					crossOrigin: "use-credentials" as const,
				},
			]
		: [];
}
