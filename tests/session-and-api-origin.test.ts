import { describe, expect, it } from "bun:test";
import { apiOrigin, apiPreconnectLinks } from "@/lib/api-origin";
import { isSessionTokenUsable, readCookie } from "@/lib/session-token";

const b64url = (value: object) =>
	btoa(JSON.stringify(value))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=+$/, "");
const jwt = (payload: object) =>
	`${b64url({ alg: "HS256" })}.${b64url(payload)}.signature`;

describe("isSessionTokenUsable", () => {
	const now = Date.UTC(2026, 11, 20);

	it("accepts a token that expires in the future", () => {
		expect(isSessionTokenUsable(jwt({ exp: now / 1000 + 3600 }), now)).toBe(
			true,
		);
	});

	it("rejects an expired token", () => {
		expect(isSessionTokenUsable(jwt({ exp: now / 1000 - 1 }), now)).toBe(false);
	});

	it("trusts the cookie lifetime when the token has no exp claim", () => {
		expect(isSessionTokenUsable(jwt({ sub: "user" }), now)).toBe(true);
	});

	it("rejects missing, malformed or garbled tokens", () => {
		expect(isSessionTokenUsable(undefined, now)).toBe(false);
		expect(isSessionTokenUsable("", now)).toBe(false);
		expect(isSessionTokenUsable("not-a-jwt", now)).toBe(false);
		expect(isSessionTokenUsable("a.%%%.c", now)).toBe(false);
		expect(isSessionTokenUsable(jwt({ exp: "tomorrow" }), now)).toBe(false);
	});

	it("handles base64url characters in the payload", () => {
		// "~~~" encodes to characters that differ between base64 and base64url.
		expect(
			isSessionTokenUsable(jwt({ note: "~~~???", exp: now / 1000 + 60 }), now),
		).toBe(true);
	});
});

describe("apiOrigin", () => {
	it("returns the origin of an absolute API URL", () => {
		expect(apiOrigin("https://coolify.nestfeed.app/api")).toBe(
			"https://coolify.nestfeed.app",
		);
		expect(apiOrigin("http://localhost:3001")).toBe("http://localhost:3001");
	});

	it("returns null for same-origin or missing URLs", () => {
		expect(apiOrigin("/api")).toBeNull();
		expect(apiOrigin("")).toBeNull();
		expect(apiOrigin(undefined)).toBeNull();
	});
});

describe("apiPreconnectLinks", () => {
	it("warms a credentialed connection to a cross-origin API", () => {
		expect(apiPreconnectLinks("https://coolify.nestfeed.app/api")).toEqual([
			{
				rel: "preconnect",
				href: "https://coolify.nestfeed.app",
				crossOrigin: "use-credentials",
			},
		]);
	});

	it("adds nothing when the API is same-origin", () => {
		expect(apiPreconnectLinks("/api")).toEqual([]);
	});
});

describe("readCookie", () => {
	const header = "theme=dark; auth-token=abc.def.ghi; note=a%20b";

	it("finds a cookie by exact name", () => {
		expect(readCookie(header, "auth-token")).toBe("abc.def.ghi");
		expect(readCookie(header, "theme")).toBe("dark");
	});

	it("decodes URL-encoded values", () => {
		expect(readCookie(header, "note")).toBe("a b");
	});

	it("does not match on a name prefix or suffix", () => {
		expect(
			readCookie("xauth-token=1; auth-token-old=2", "auth-token"),
		).toBeUndefined();
	});

	it("returns undefined without a header or cookie", () => {
		expect(readCookie(undefined, "auth-token")).toBeUndefined();
		expect(readCookie("", "auth-token")).toBeUndefined();
		expect(readCookie("theme=dark", "auth-token")).toBeUndefined();
	});
});
