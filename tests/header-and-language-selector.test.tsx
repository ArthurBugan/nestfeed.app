import { beforeEach, describe, expect, it, mock } from "bun:test";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

let signedIn = false;
mock.module("@/lib/session", () => ({
	useSignedIn: () => signedIn,
	resetSessionHint: () => {},
	getSessionHint: async () => ({ signedIn }),
}));
mock.module("@tanstack/react-router", () => ({
	Link: ({
		children,
		to,
		...props
	}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
		children: React.ReactNode;
		to?: string;
	}) => (
		<a {...props} href={to ?? "#"}>
			{children}
		</a>
	),
}));

const { CompactHeader } = await import("@/components/compact-header");
const { LanguageSelector } = await import("@/components/language-selector");
const { LanguageProvider } = await import("@/components/language-provider");

const desktopActions = () => {
	// Desktop actions live in the second "md:flex" block of the header.
	const header = screen.getByRole("banner");
	return within(header);
};

describe("CompactHeader", () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it("offers sign in and sign up to visitors", () => {
		signedIn = false;
		render(
			<LanguageProvider>
				<CompactHeader />
			</LanguageProvider>,
		);
		const header = desktopActions();
		expect(
			header.getByRole("link", { name: "Sign In" }).getAttribute("href"),
		).toBe("/login");
		expect(
			header.getByRole("link", { name: "Get Started" }).getAttribute("href"),
		).toBe("/register");
		expect(header.queryByRole("link", { name: "Dashboard" })).toBeNull();
	});

	it("offers the dashboard to signed-in users instead", () => {
		signedIn = true;
		render(
			<LanguageProvider>
				<CompactHeader />
			</LanguageProvider>,
		);
		const header = desktopActions();
		expect(
			header.getByRole("link", { name: "Dashboard" }).getAttribute("href"),
		).toBe("/dashboard");
		expect(header.queryByRole("link", { name: "Sign In" })).toBeNull();
		expect(header.queryByRole("link", { name: "Get Started" })).toBeNull();
	});

	it("shows the dashboard in the mobile menu too when signed in", async () => {
		signedIn = true;
		const user = userEvent.setup();
		render(
			<LanguageProvider>
				<CompactHeader />
			</LanguageProvider>,
		);
		await user.click(screen.getByRole("button", { name: "Open menu" }));
		const mobile = within(screen.getByRole("navigation", { name: "Mobile" }));
		expect(mobile.getByRole("link", { name: "Dashboard" })).toBeTruthy();
		expect(mobile.queryByRole("link", { name: "Sign In" })).toBeNull();
	});
});

describe("LanguageSelector", () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	const renderSelector = () =>
		render(
			<LanguageProvider>
				<LanguageSelector />
				<button type="button">outside</button>
			</LanguageProvider>,
		);

	it("is closed until clicked, then lists the four languages", async () => {
		const user = userEvent.setup();
		renderSelector();
		expect(screen.queryByRole("menu")).toBeNull();
		const trigger = screen.getByRole("button", { name: "Language: English" });
		expect(trigger.getAttribute("aria-expanded")).toBe("false");

		await user.click(trigger);
		expect(trigger.getAttribute("aria-expanded")).toBe("true");
		const items = screen.getAllByRole("menuitemradio");
		expect(items.map((item) => item.textContent)).toEqual([
			"English",
			"Português",
			"Español",
			"Français",
		]);
		expect(items[0].getAttribute("aria-checked")).toBe("true");
		// Focus moves to the selected language.
		expect(document.activeElement).toBe(items[0]);
	});

	it("switches language and closes", async () => {
		const user = userEvent.setup();
		renderSelector();
		await user.click(screen.getByRole("button", { name: "Language: English" }));
		await user.click(screen.getByRole("menuitemradio", { name: "Português" }));
		expect(screen.queryByRole("menu")).toBeNull();
		await waitFor(() =>
			expect(
				screen.getByRole("button", { name: "Idioma: Português" }),
			).toBeTruthy(),
		);
		expect(window.localStorage.getItem("language")).toBe("pt");
	});

	it("supports the keyboard: arrows move, Escape closes and returns focus", async () => {
		const user = userEvent.setup();
		renderSelector();
		const trigger = screen.getByRole("button", { name: "Language: English" });
		trigger.focus();
		await user.keyboard("{ArrowDown}");
		const items = screen.getAllByRole("menuitemradio");
		expect(document.activeElement).toBe(items[0]);
		await user.keyboard("{ArrowDown}");
		expect(document.activeElement).toBe(items[1]);
		await user.keyboard("{ArrowUp}{ArrowUp}");
		expect(document.activeElement).toBe(items[3]); // wraps around
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("menu")).toBeNull();
		expect(document.activeElement).toBe(trigger);
	});

	it("closes when clicking outside", async () => {
		const user = userEvent.setup();
		renderSelector();
		await user.click(screen.getByRole("button", { name: "Language: English" }));
		expect(screen.getByRole("menu")).toBeTruthy();
		await user.click(screen.getByRole("button", { name: "outside" }));
		expect(screen.queryByRole("menu")).toBeNull();
	});
});
