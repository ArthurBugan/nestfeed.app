import { beforeEach, describe, expect, it } from "bun:test";
import {
	act,
	render,
	renderHook,
	screen,
	waitFor,
} from "@testing-library/react";
import { Suspense } from "react";
import {
	LanguageProvider,
	loadDashboardTranslations,
	useLanguage,
} from "@/components/language-provider";

function Probe({ k, params }: { k: string; params?: Record<string, string> }) {
	const { t, language, setLanguage } = useLanguage();
	return (
		<div>
			<span data-testid="lang">{language}</span>
			<span data-testid="text">{t(k, params)}</span>
			<button type="button" onClick={() => setLanguage("pt")}>
				pt
			</button>
			<button type="button" onClick={() => setLanguage("es")}>
				es
			</button>
		</div>
	);
}

const text = () => screen.getByTestId("text").textContent;

describe("LanguageProvider", () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it("starts in English", () => {
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		expect(screen.getByTestId("lang").textContent).toBe("en");
		expect(text()).toBe("Sign In");
	});

	it("shows the key itself when no translation exists", () => {
		render(
			<LanguageProvider>
				<Probe k="does.not.exist" />
			</LanguageProvider>,
		);
		expect(text()).toBe("does.not.exist");
	});

	it("fills {placeholders}", () => {
		render(
			<LanguageProvider>
				<Probe k="share.permission.alert" params={{ permission: "editor" }} />
			</LanguageProvider>,
		);
		expect(text()).toBe("You will join as a editor permission.");
	});

	it("switches language, loads the locale and remembers the choice", async () => {
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		act(() => screen.getByText("pt").click());
		await waitFor(() => expect(text()).toBe("Entrar"));
		expect(window.localStorage.getItem("language")).toBe("pt");

		act(() => screen.getByText("es").click());
		await waitFor(() => expect(text()).toBe("Iniciar Sesión"));
		expect(window.localStorage.getItem("language")).toBe("es");
	});

	it("restores the saved language on load", async () => {
		window.localStorage.setItem("language", "pt");
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		await waitFor(() => expect(text()).toBe("Entrar"));
	});

	it("restores French and sets the page language", async () => {
		window.localStorage.setItem("language", "fr");
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		await waitFor(() => expect(text()).toBe("Se connecter"));
		expect(document.documentElement.lang).toBe("fr");
	});

	it("ignores an unknown saved language", () => {
		window.localStorage.setItem("language", "de");
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		expect(screen.getByTestId("lang").textContent).toBe("en");
		expect(text()).toBe("Sign In");
	});
});

describe("dashboard strings", () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it("load on demand and fill placeholders", async () => {
		await loadDashboardTranslations("en");
		render(
			<LanguageProvider>
				<Probe k="join_as" params={{ role: "editor" }} />
			</LanguageProvider>,
		);
		expect(text()).toBe(
			"Anyone with this link will join as a editor permission.",
		);
	});

	it("follow a language switch once the dashboard has asked for them", async () => {
		await loadDashboardTranslations("en");
		render(
			<LanguageProvider>
				<Probe k="join_as" params={{ role: "editor" }} />
			</LanguageProvider>,
		);
		act(() => screen.getByText("pt").click());
		await waitFor(() =>
			expect(text()).toBe(
				"Qualquer pessoa com este link entrará permissão de editor.",
			),
		);
	});
});

describe("dashboard opened with a saved language", () => {
	it("shows the dashboard in that language, not English", async () => {
		// A fresh copy of the module: nothing loaded yet, like a first visit.
		const freshPath = "../components/language-provider.tsx?saved-language";
		const fresh = (await import(
			freshPath
		)) as typeof import("@/components/language-provider");
		window.localStorage.setItem("language", "pt");

		function DashboardProbe() {
			fresh.useDashboardTranslations();
			const { t } = fresh.useLanguage();
			return <span data-testid="text">{t("join_as", { role: "editor" })}</span>;
		}

		// React only retries a suspended use() inside act() in tests.
		await act(async () => {
			render(
				<fresh.LanguageProvider>
					<Suspense fallback={<span data-testid="text">loading</span>}>
						<DashboardProbe />
					</Suspense>
				</fresh.LanguageProvider>,
			);
		});
		await act(async () => {
			await new Promise((resolve) => setTimeout(resolve, 200));
		});
		expect(text()).toBe(
			"Qualquer pessoa com este link entrará permissão de editor.",
		);
	});
});

describe("useLanguage", () => {
	it("throws outside a LanguageProvider", () => {
		expect(() => renderHook(() => useLanguage())).toThrow(
			"useLanguage must be used within a LanguageProvider",
		);
	});
});
