import { afterEach, beforeEach, describe, expect, it, mock } from "bun:test";

// The real OpenObserve SDK would start recording; count calls instead.
const initOpenObserve = mock(() => {});
mock.module("@/lib/openobserve", () => ({
	initOpenObserve,
	setOpenObserveUser: () => {},
}));
mock.module("@microsoft/clarity", () => ({ default: { init: () => {} } }));

// initAnalytics runs once per module instance, so each case gets a fresh copy.
let instance = 0;
async function freshAnalytics() {
	instance += 1;
	return (await import(
		`../lib/analytics.ts?case=${instance}`
	)) as typeof import("@/lib/analytics");
}

const scriptSrcs = () =>
	[...document.head.querySelectorAll("script[src]")].map(
		(s) => s.getAttribute("src") ?? "",
	);

function setHost(url: string) {
	(
		window as unknown as { happyDOM: { setURL(u: string): void } }
	).happyDOM.setURL(url);
}

describe("initAnalytics", () => {
	beforeEach(() => {
		window.localStorage.clear();
		document.head.innerHTML = "";
		document.documentElement.className = "";
		delete (window as { adsbygoogle?: unknown }).adsbygoogle;
		delete (window as { gtag?: unknown }).gtag;
		initOpenObserve.mockClear();
	});

	afterEach(() => {
		setHost("http://localhost:3000/");
	});

	it("loads nothing before the visitor makes a cookie choice", async () => {
		setHost("https://nestfeed.app/");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		await Promise.resolve();
		expect(scriptSrcs()).toEqual([]);
		expect(initOpenObserve).not.toHaveBeenCalled();
	});

	it("on localhost only starts OpenObserve, no Google or ads", async () => {
		window.localStorage.setItem("cookie-consent", "all");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		await new Promise((r) => setTimeout(r, 0));
		expect(initOpenObserve).toHaveBeenCalledTimes(1);
		expect(scriptSrcs()).toEqual([]);
	});

	it("with full consent on the live site loads GA and AdSense, personalized", async () => {
		setHost("https://nestfeed.app/");
		window.localStorage.setItem("cookie-consent", "all");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		const srcs = scriptSrcs();
		expect(srcs.some((s) => s.includes("googletagmanager.com/gtag/js"))).toBe(
			true,
		);
		expect(
			srcs.some((s) =>
				s.includes("adsbygoogle.js?client=ca-pub-4077364511521347"),
			),
		).toBe(true);
		expect(document.documentElement.classList.contains("ads-ready")).toBe(true);
		expect(window.adsbygoogle?.requestNonPersonalizedAds).toBeUndefined();
	});

	it("with 'npa' asks for non-personalized ads and denies ad storage", async () => {
		setHost("https://nestfeed.app/");
		window.localStorage.setItem("cookie-consent", "npa");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		expect(window.adsbygoogle?.requestNonPersonalizedAds).toBe(1);
		const consentCall = window.dataLayer.find(
			(entry) => Array.isArray(entry) && entry[0] === "consent",
		) as unknown[] | undefined;
		expect(consentCall?.[2]).toMatchObject({
			ad_storage: "denied",
			ad_personalization: "denied",
		});
	});

	it("drops the ads-ready class when the AdSense script is blocked", async () => {
		setHost("https://nestfeed.app/");
		window.localStorage.setItem("cookie-consent", "all");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		const ads = [...document.head.querySelectorAll("script[src]")].find((s) =>
			s.getAttribute("src")?.includes("adsbygoogle.js"),
		);
		ads?.dispatchEvent(new Event("error"));
		expect(document.documentElement.classList.contains("ads-ready")).toBe(
			false,
		);
	});

	it("only runs once", async () => {
		setHost("https://nestfeed.app/");
		window.localStorage.setItem("cookie-consent", "all");
		const { initAnalytics } = await freshAnalytics();
		initAnalytics();
		const count = scriptSrcs().length;
		initAnalytics();
		expect(scriptSrcs().length).toBe(count);
	});
});

describe("trackPageView", () => {
	it("does nothing (and does not throw) before the tags are loaded", async () => {
		const { trackPageView } = await import("@/hooks/analytics.client");
		delete (window as { dataLayer?: unknown }).dataLayer;
		expect(() => trackPageView("/blog")).not.toThrow();
	});

	it("pushes a page_view once dataLayer exists", async () => {
		const { trackPageView } = await import("@/hooks/analytics.client");
		window.dataLayer = [];
		trackPageView("/about");
		expect(window.dataLayer).toEqual([
			{ event: "page_view", page_path: "/about" },
		]);
	});
});
