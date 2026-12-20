import { describe, expect, it } from "bun:test";
import { formatPostDate, postDate } from "@/lib/blog-format";

describe("formatPostDate", () => {
	it("formats an ISO date in en-US", () => {
		expect(formatPostDate("2026-03-14")).toBe("Mar 14, 2026");
	});

	it("uses UTC, so a late-evening time zone offset does not shift the day", () => {
		// 23:30 in São Paulo is already the next day in UTC.
		expect(formatPostDate("2026-03-14T23:30:00-03:00")).toBe("Mar 15, 2026");
		expect(formatPostDate("2026-03-14T00:10:00Z")).toBe("Mar 14, 2026");
	});

	it("returns an empty string for empty or invalid input", () => {
		expect(formatPostDate("")).toBe("");
		expect(formatPostDate("not a date")).toBe("");
	});
});

describe("postDate", () => {
	it("reads date_created as a string", () => {
		expect(postDate({ date_created: "2026-01-02" } as never)).toBe(
			"2026-01-02",
		);
	});

	it("never returns undefined", () => {
		expect(postDate({} as never)).toBe("");
	});
});
