import { describe, expect, it, mock } from "bun:test";
import {
	createPageCache,
	FRESH_MS,
	isCacheablePage,
	STALE_MS,
} from "@/lib/page-cache";

const html = (body: string, init: ResponseInit = {}) =>
	new Response(body, {
		status: 200,
		...init,
		headers: {
			"content-type": "text/html; charset=utf-8",
			...(init.headers ?? {}),
		},
	});
const get = (path: string, init?: RequestInit) =>
	new Request(`https://nestfeed.app${path}`, init);

describe("isCacheablePage", () => {
	it("accepts public pages", () => {
		for (const path of ["/", "/about", "/faq", "/blog", "/blog/some-post"]) {
			expect(isCacheablePage(get(path))).toBe(true);
		}
	});

	it("rejects private areas, server functions and other methods", () => {
		for (const path of [
			"/dashboard",
			"/dashboard/groups",
			"/login",
			"/share/group/1",
			"/_serverFn/abc",
			"/about-us",
		]) {
			expect(isCacheablePage(get(path))).toBe(false);
		}
		expect(isCacheablePage(get("/", { method: "POST" }))).toBe(false);
	});

	it("rejects URLs with a query string", () => {
		expect(isCacheablePage(get("/?utm_source=x"))).toBe(false);
	});
});

describe("createPageCache", () => {
	function setup() {
		let clock = 0;
		let version = 0;
		const render = mock(async () => html(`page v${++version}`));
		const cache = createPageCache(() => clock);
		return { cache, render, tick: (ms: number) => (clock += ms) };
	}

	it("renders once, then serves the stored HTML", async () => {
		const { cache, render } = setup();
		const first = await cache.handle(get("/"), render);
		const second = await cache.handle(get("/"), render);
		expect(await first.text()).toBe("page v1");
		expect(first.headers.get("x-page-cache")).toBe("MISS");
		expect(await second.text()).toBe("page v1");
		expect(second.headers.get("x-page-cache")).toBe("HIT");
		expect(second.headers.get("content-type")).toContain("text/html");
		expect(render).toHaveBeenCalledTimes(1);
	});

	it("serves stale HTML while refreshing it in the background", async () => {
		const { cache, render, tick } = setup();
		await cache.handle(get("/faq"), render);
		tick(FRESH_MS + 1);
		const stale = await cache.handle(get("/faq"), render);
		expect(await stale.text()).toBe("page v1");
		expect(stale.headers.get("x-page-cache")).toBe("STALE");
		await new Promise((r) => setTimeout(r, 0));
		const refreshed = await cache.handle(get("/faq"), render);
		expect(await refreshed.text()).toBe("page v2");
		expect(refreshed.headers.get("x-page-cache")).toBe("HIT");
	});

	it("renders again once an entry is too old to serve", async () => {
		const { cache, render, tick } = setup();
		await cache.handle(get("/"), render);
		tick(FRESH_MS + STALE_MS + 1);
		const response = await cache.handle(get("/"), render);
		expect(await response.text()).toBe("page v2");
		expect(response.headers.get("x-page-cache")).toBe("MISS");
	});

	it("never stores errors, non-HTML or responses that set cookies", async () => {
		const cache = createPageCache();
		for (const response of [
			() => html("not found", { status: 404 }),
			() =>
				new Response("{}", { headers: { "content-type": "application/json" } }),
			// happy-dom's browser-style Headers drop Set-Cookie, so fake the
			// server response the way Bun builds it.
			() => {
				const response = html("hi");
				const headers = new Map([
					["content-type", "text/html"],
					["set-cookie", "a=b"],
				]);
				return Object.assign(Object.create(response), {
					status: 200,
					headers: {
						get: (name: string) => headers.get(name) ?? null,
						has: (name: string) => headers.has(name),
						entries: () => headers.entries(),
					},
					text: () => response.text(),
				}) as Response;
			},
		]) {
			const render = mock(async () => response());
			await cache.handle(get("/about"), render);
			await cache.handle(get("/about"), render);
			expect(render).toHaveBeenCalledTimes(2);
		}
		expect(cache.size()).toBe(0);
	});

	it("passes private pages straight through", async () => {
		const { cache, render } = setup();
		await cache.handle(get("/dashboard"), render);
		await cache.handle(get("/dashboard"), render);
		expect(render).toHaveBeenCalledTimes(2);
		expect(cache.size()).toBe(0);
	});

	it('keeps the cached body intact (no "{}" for streamed responses)', async () => {
		const cache = createPageCache();
		const stream = () =>
			new Response(
				new ReadableStream({
					start(controller) {
						controller.enqueue(
							new TextEncoder().encode("<!DOCTYPE html><html>"),
						);
						controller.enqueue(
							new TextEncoder().encode("<body>ok</body></html>"),
						);
						controller.close();
					},
				}),
				{ headers: { "content-type": "text/html" } },
			);
		await cache.handle(get("/terms"), async () => stream());
		const cached = await cache.handle(get("/terms"), async () => stream());
		expect(await cached.text()).toBe(
			"<!DOCTYPE html><html><body>ok</body></html>",
		);
	});
});
