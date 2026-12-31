import { describe, expect, it } from "bun:test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { translations as en } from "@/components/translations/en";
import { translations as enApp } from "@/components/translations/en-app";
import { translations as es } from "@/components/translations/es";
import { translations as esApp } from "@/components/translations/es-app";
import { translations as fr } from "@/components/translations/fr";
import { translations as frApp } from "@/components/translations/fr-app";
import { translations as pt } from "@/components/translations/pt";
import { translations as ptApp } from "@/components/translations/pt-app";

type Dict = Record<string, string>;
const placeholders = (text: string) =>
	(text.match(/\{\w+\}/g) ?? []).sort().join(",");

const parts: { name: string; english: Dict; locales: Record<string, Dict> }[] =
	[
		{ name: "site", english: en, locales: { pt, es, fr } },
		{
			name: "app",
			english: enApp,
			locales: { pt: ptApp, es: esApp, fr: frApp },
		},
	];

describe("translations", () => {
	for (const part of parts) {
		for (const [name, dict] of Object.entries(part.locales)) {
			describe(`${name} (${part.name})`, () => {
				it("has every English key (missing keys show in English)", () => {
					const missing = Object.keys(part.english).filter(
						(key) => !(key in dict),
					);
					expect(missing).toEqual([]);
				});

				it("has no keys that English lacks (dead strings)", () => {
					const extra = Object.keys(dict).filter(
						(key) => !(key in part.english),
					);
					expect(extra).toEqual([]);
				});

				it("keeps the same {placeholders} as English", () => {
					const mismatched = Object.keys(part.english).filter(
						(key) =>
							key in dict &&
							placeholders(part.english[key]) !== placeholders(dict[key]),
					);
					expect(mismatched).toEqual([]);
				});
			});
		}
	}

	it("puts every key in exactly one part", () => {
		const overlap = Object.keys(en).filter((key) => key in enApp);
		expect(overlap).toEqual([]);
	});

	it("has no empty strings in any locale", () => {
		for (const dict of [en, enApp, pt, ptApp, es, esApp, fr, frApp] as Dict[]) {
			const empty = Object.entries(dict)
				.filter(([, value]) => !String(value).trim())
				.map(([key]) => key);
			expect(empty).toEqual([]);
		}
	});
});

// --- Which code uses which keys -------------------------------------------

const root = path.resolve(import.meta.dir, "..");
const aliases: [string, string][] = [
	["@/components/", "components/"],
	["@/lib/", "lib/"],
	["@/hooks/", "hooks/"],
	["@/", "src/"],
];

function resolveImport(spec: string, from: string): string | null {
	let base: string | null = null;
	for (const [alias, target] of aliases) {
		if (spec.startsWith(alias)) {
			base = path.join(root, target + spec.slice(alias.length));
			break;
		}
	}
	if (!base && spec.startsWith("."))
		base = path.resolve(path.dirname(from), spec);
	if (!base) return null;
	for (const ext of ["", ".tsx", ".ts", "/index.tsx", "/index.ts"]) {
		const file = base + ext;
		if (existsSync(file) && statSync(file).isFile()) return file;
	}
	return null;
}

function listSources(dir: string, out: string[] = []): string[] {
	for (const entry of readdirSync(dir)) {
		const file = path.join(dir, entry);
		if (statSync(file).isDirectory()) listSources(file, out);
		else if (/\.tsx?$/.test(file)) out.push(file);
	}
	return out;
}

const isDashboardRoute = (file: string) =>
	file.includes(
		`${path.sep}src${path.sep}routes${path.sep}_app${path.sep}dashboard${path.sep}`,
	);
const isTranslations = (file: string) =>
	file.includes(`${path.sep}translations${path.sep}`);

/** Every file the public routes (everything but /dashboard) can import. */
function publicFiles(): string[] {
	const routes = listSources(path.join(root, "src/routes")).filter(
		(file) => !isDashboardRoute(file) && !file.endsWith("routeTree.gen.ts"),
	);
	const seen = new Set<string>();
	const stack = [...routes];
	while (stack.length) {
		const file = stack.pop() as string;
		if (seen.has(file) || isTranslations(file) || isDashboardRoute(file))
			continue;
		seen.add(file);
		const source = readFileSync(file, "utf8");
		for (const match of source.matchAll(
			/(?:import|export)[^'"]*?from\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g,
		)) {
			const resolved = resolveImport(match[1] ?? match[2], file);
			if (resolved) stack.push(resolved);
		}
	}
	return [...seen];
}

/** Keys passed as a plain string literal: t("some.key"). */
function literalKeys(source: string): string[] {
	return [...source.matchAll(/\bt\(\s*["']([^"'\n]+)["']/g)].map((m) => m[1]);
}

describe("translation keys used in code", () => {
	it("public pages only use site strings (dashboard strings are not loaded there)", () => {
		const offenders: string[] = [];
		for (const file of publicFiles()) {
			for (const key of literalKeys(readFileSync(file, "utf8"))) {
				if (!(key in en) && key in enApp) {
					offenders.push(`${path.relative(root, file)}: ${key}`);
				}
			}
		}
		expect(offenders).toEqual([]);
	});

	it('every t("…") key in the code exists', () => {
		const missing: string[] = [];
		const files = ["src", "components", "hooks", "lib"].flatMap((dir) =>
			listSources(path.join(root, dir)).filter((file) => !isTranslations(file)),
		);
		for (const file of files) {
			for (const key of literalKeys(readFileSync(file, "utf8"))) {
				if (!(key in en) && !(key in enApp)) {
					missing.push(`${path.relative(root, file)}: ${key}`);
				}
			}
		}
		expect(missing).toEqual([]);
	});
});
