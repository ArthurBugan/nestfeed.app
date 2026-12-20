// In-memory cache for the server-rendered HTML of public pages.
//
// Those pages are the same for every visitor (see lib/public-pages.ts), yet
// each request rendered React from scratch. This keeps the finished HTML for
// a while and refreshes it in the background (stale-while-revalidate).
// Nitro's `swr` route rule cannot do this here: it serializes the handler's
// return value, and TanStack Start returns a streaming Response, so the cached
// page came back as "{}".
import { PUBLIC_PAGES } from "@/lib/public-pages";

export const FRESH_MS = 10 * 60 * 1000;
export const STALE_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 300;

interface Entry {
	body: string;
	status: number;
	headers: [string, string][];
	storedAt: number;
}

const patterns = PUBLIC_PAGES.map((page) =>
	page.endsWith("/**")
		? (path: string) =>
				path.startsWith(page.slice(0, -2)) && path.length > page.length - 2
		: (path: string) => path === page,
);

/** Only plain GETs of public pages, without query strings, are cached. */
export function isCacheablePage(request: Request): boolean {
	if (request.method !== "GET") return false;
	const url = new URL(request.url);
	if (url.search) return false;
	return patterns.some((matches) => matches(url.pathname));
}

type Render = (request: Request) => Response | Promise<Response>;

export function createPageCache(now: () => number = Date.now) {
	const entries = new Map<string, Entry>();
	const refreshing = new Set<string>();

	function toResponse(entry: Entry, state: "HIT" | "STALE"): Response {
		const headers = new Headers(entry.headers);
		headers.set("x-page-cache", state);
		return new Response(entry.body, { status: entry.status, headers });
	}

	async function renderAndStore(key: string, request: Request, render: Render) {
		const response = await render(request);
		const type = response.headers.get("content-type") ?? "";
		const storable =
			response.status === 200 &&
			type.includes("text/html") &&
			!response.headers.has("set-cookie");
		if (!storable) return response;

		const body = await response.text();
		const headers: [string, string][] = [...response.headers.entries()].filter(
			([name]) => !["content-length", "transfer-encoding"].includes(name),
		);
		if (entries.size >= MAX_ENTRIES) {
			// Drop the oldest entry (Map keeps insertion order).
			const oldest = entries.keys().next().value;
			if (oldest !== undefined) entries.delete(oldest);
		}
		entries.delete(key);
		entries.set(key, {
			body,
			status: response.status,
			headers,
			storedAt: now(),
		});
		const fresh = new Headers(headers);
		fresh.set("x-page-cache", "MISS");
		return new Response(body, { status: response.status, headers: fresh });
	}

	return {
		async handle(request: Request, render: Render): Promise<Response> {
			if (!isCacheablePage(request)) return render(request);
			const key = new URL(request.url).pathname;
			const entry = entries.get(key);
			const age = entry ? now() - entry.storedAt : Number.POSITIVE_INFINITY;

			if (entry && age < FRESH_MS) return toResponse(entry, "HIT");
			if (entry && age < FRESH_MS + STALE_MS) {
				if (!refreshing.has(key)) {
					refreshing.add(key);
					void renderAndStore(key, request.clone(), render)
						.catch(() => {})
						.finally(() => refreshing.delete(key));
				}
				return toResponse(entry, "STALE");
			}
			return renderAndStore(key, request, render);
		},
		clear() {
			entries.clear();
		},
		size() {
			return entries.size;
		},
	};
}
