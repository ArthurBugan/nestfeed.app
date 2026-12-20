"use client";

import type React from "react";
import {
	createContext,
	use,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import { translations as englishSite } from "@/components/translations/en";

export type Language = "en" | "pt" | "es";

interface LanguageContextType {
	language: Language;
	setLanguage: (lang: Language) => void;
	t: (key: string, params?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
	undefined,
);

// Strings come in two parts per language:
// - "site": the public pages. English ships in the main bundle (it is the
//   SSR and hydration default); pt/es load when picked.
// - "app": dashboard-only strings (~70% of the total). They load with the
//   dashboard, so public pages never download them.
type Dict = Partial<Record<string, string>>;
type Part = "site" | "app";
type Loader = () => Promise<{ translations: Record<string, string> }>;

const loaders: Record<string, Loader> = {
	"en:app": () => import("@/components/translations/en-app"),
	"pt:site": () => import("@/components/translations/pt"),
	"pt:app": () => import("@/components/translations/pt-app"),
	"es:site": () => import("@/components/translations/es"),
	"es:app": () => import("@/components/translations/es-app"),
};

// Module-level so the dashboard can load its strings from a route loader,
// before any component renders. On the server this is shared by every
// request, which is fine: it only ever holds static strings.
const dicts: Record<Language, Dict> = {
	en: { ...englishSite },
	pt: {},
	es: {},
};
const loaded = new Set<string>(["en:site"]);
const inflight = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
let dashboardWanted = false;
let currentLanguage: Language = "en";

function loadPart(lang: Language, part: Part): Promise<void> {
	const id = `${lang}:${part}`;
	if (loaded.has(id)) return Promise.resolve();
	const pending = inflight.get(id);
	if (pending) return pending;
	const promise = (loaders[id]?.() ?? Promise.resolve({ translations: {} }))
		.then((mod) => {
			Object.assign(dicts[lang], mod.translations);
			loaded.add(id);
			for (const listener of listeners) listener();
		})
		.catch(() => {
			// Network hiccup: fall back to English; a later call retries.
		})
		.finally(() => inflight.delete(id));
	inflight.set(id, promise);
	return promise;
}

const dashboardReady = new Map<Language, Promise<void>>();

/**
 * Loads the dashboard strings (English, plus the current language). Call it
 * from the dashboard route loader; `useDashboardTranslations` covers the
 * hydration path, where loaders do not run again.
 */
export function loadDashboardTranslations(
	lang: Language = currentLanguage,
): Promise<void> {
	dashboardWanted = true;
	let ready = dashboardReady.get(lang);
	if (!ready) {
		ready = Promise.all([
			loadPart("en", "app"),
			lang === "en" ? undefined : loadPart(lang, "app"),
		]).then(() => undefined);
		dashboardReady.set(lang, ready);
	}
	return ready;
}

/** Suspends until the dashboard strings are in (only the first time). */
export function useDashboardTranslations() {
	if (!loaded.has("en:app")) use(loadDashboardTranslations("en"));
	// While hydrating, the saved language is applied before the dashboard
	// renders, so fetch that language's dashboard strings now as well.
	useEffect(() => {
		void loadDashboardTranslations(currentLanguage);
	}, []);
}

function translate(language: Language, key: string): string | undefined {
	return dicts[language][key] ?? dicts.en[key];
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
	const [language, setLanguageState] = useState<Language>("en");
	const [, setVersion] = useState(0);

	useEffect(() => {
		const rerender = () => setVersion((v) => v + 1);
		listeners.add(rerender);
		return () => {
			listeners.delete(rerender);
		};
	}, []);

	const applyLanguage = useCallback((lang: Language) => {
		currentLanguage = lang;
		if (lang !== "en") {
			void loadPart(lang, "site");
			if (dashboardWanted) void loadPart(lang, "app");
		}
		setLanguageState(lang);
	}, []);

	useEffect(() => {
		const saved = localStorage.getItem("language") as Language | null;
		if (saved && ["en", "pt", "es"].includes(saved)) applyLanguage(saved);
	}, [applyLanguage]);

	const changeLanguage = (lang: Language) => {
		localStorage.setItem("language", lang);
		applyLanguage(lang);
	};

	const t = (key: string, params?: Record<string, string>): string => {
		const translation = translate(language, key);
		if (translation && params) {
			return Object.keys(params).reduce((acc, paramKey) => {
				const placeholder = `{${paramKey}}`;
				return acc.replace(new RegExp(placeholder, "g"), params[paramKey]);
			}, translation);
		}
		return translation || key;
	};

	return (
		<LanguageContext.Provider
			value={{ language, setLanguage: changeLanguage, t }}
		>
			{children}
		</LanguageContext.Provider>
	);
}

export function useLanguage() {
	const context = useContext(LanguageContext);
	if (context === undefined) {
		throw new Error("useLanguage must be used within a LanguageProvider");
	}
	return context;
}
