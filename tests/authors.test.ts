import { describe, expect, it } from "bun:test";
import { translations as en } from "@/components/translations/en";
import { AUTHORS, findAuthor } from "@/lib/authors";

describe("findAuthor", () => {
	it("matches by name, ignoring case and surrounding spaces", () => {
		expect(findAuthor("Arthur Bugan")?.id).toBe("arthur-bugan");
		expect(findAuthor("  arthur bugan ")?.id).toBe("arthur-bugan");
	});

	it("matches by id", () => {
		expect(findAuthor("arthur-bugan")?.name).toBe("Arthur Bugan");
	});

	it("returns undefined for unknown or missing names", () => {
		expect(findAuthor("NestFeed Team")).toBeUndefined();
		expect(findAuthor("")).toBeUndefined();
		expect(findAuthor(undefined)).toBeUndefined();
	});
});

describe("AUTHORS", () => {
	it("has unique ids", () => {
		const ids = AUTHORS.map((a) => a.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("points at translation keys that exist", () => {
		for (const author of AUTHORS) {
			expect(en).toHaveProperty([author.roleKey]);
			expect(en).toHaveProperty([author.bioKey]);
		}
	});

	it("only links to https profiles", () => {
		for (const author of AUTHORS) {
			for (const link of author.links) {
				expect(link.href).toStartWith("https://");
			}
		}
	});
});
