import { beforeEach, describe, expect, it } from "bun:test";
import {
	act,
	render,
	renderHook,
	screen,
	waitFor,
} from "@testing-library/react";
import { LanguageProvider, useLanguage } from "@/components/language-provider";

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

	it("fills {placeholders}, every occurrence", () => {
		render(
			<LanguageProvider>
				<Probe k="join_as" params={{ role: "editor" }} />
			</LanguageProvider>,
		);
		expect(text()).toBe(
			"Anyone with this link will join as a editor permission.",
		);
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

	it("ignores an unknown saved language", () => {
		window.localStorage.setItem("language", "fr");
		render(
			<LanguageProvider>
				<Probe k="nav.signin" />
			</LanguageProvider>,
		);
		expect(screen.getByTestId("lang").textContent).toBe("en");
		expect(text()).toBe("Sign In");
	});
});

describe("useLanguage", () => {
	it("throws outside a LanguageProvider", () => {
		expect(() => renderHook(() => useLanguage())).toThrow(
			"useLanguage must be used within a LanguageProvider",
		);
	});
});
