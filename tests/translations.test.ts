import { describe, expect, it } from "bun:test";
import { translations as en } from "@/components/translations/en";
import { translations as es } from "@/components/translations/es";
import { translations as pt } from "@/components/translations/pt";

type Dict = Record<string, string>;
const locales: Record<string, Dict> = { pt, es };
const placeholders = (text: string) =>
	(text.match(/\{\w+\}/g) ?? []).sort().join(",");

describe("translations", () => {
	for (const [name, dict] of Object.entries(locales)) {
		describe(name, () => {
			it("has every English key (missing keys fall back to English on screen)", () => {
				const missing = Object.keys(en).filter((key) => !(key in dict));
				expect(missing).toEqual([]);
			});

			it("has no keys that English lacks (dead strings)", () => {
				const extra = Object.keys(dict).filter((key) => !(key in en));
				expect(extra).toEqual([]);
			});

			it("keeps the same {placeholders} as English", () => {
				const mismatched = Object.keys(en).filter(
					(key) =>
						key in dict &&
						placeholders((en as Dict)[key]) !== placeholders(dict[key]),
				);
				expect(mismatched).toEqual([]);
			});
		});
	}

	it("has no empty strings in any locale", () => {
		for (const dict of [en as Dict, pt, es]) {
			const empty = Object.entries(dict)
				.filter(([, value]) => !String(value).trim())
				.map(([key]) => key);
			expect(empty).toEqual([]);
		}
	});
});
