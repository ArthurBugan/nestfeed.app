import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

import { initAnalytics } from "@/lib/analytics";

const STORAGE_KEY = "cookie-consent";

declare global {
	interface Window {
		adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
	}
}

export type ConsentChoice = "all" | "npa";

function applyAdPreference(choice: ConsentChoice | null) {
	if (typeof window === "undefined") return;
	window.adsbygoogle ??= [];
	if (choice !== "all") {
		// Non-personalized ads until explicit consent
		window.adsbygoogle.requestNonPersonalizedAds = 1;
	}
}

export function getConsent(): ConsentChoice | null {
	if (typeof window === "undefined") return null;
	const value = window.localStorage.getItem(STORAGE_KEY);
	return value === "all" || value === "npa" ? value : null;
}

export function CookieConsent() {
	const { t } = useLanguage();
	// "shown" mid-render state lets the banner animate in/out instead of
	// popping abruptly after hydration (first visit only, no consent stored).
	const [state, setState] = useState<"hidden" | "shown" | "leaving">("hidden");

	useEffect(() => {
		const stored = getConsent();
		applyAdPreference(stored);
		if (!stored) setState("shown");
		else initAnalytics(); // choice previously stored — load trackers
	}, []);

	function choose(choice: ConsentChoice) {
		window.localStorage.setItem(STORAGE_KEY, choice);
		applyAdPreference(choice);
		initAnalytics();
		setState("leaving");
		window.setTimeout(() => setState("hidden"), 220);
	}

	if (state === "hidden") return null;

	return (
		<div
			role="dialog"
			aria-live="polite"
			aria-label={t("consent.title")}
			className={
				"fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-2xl rounded-xl border bg-popover p-4 text-popover-foreground shadow-xl sm:inset-x-4 sm:bottom-4 " +
				(state === "shown" ? "banner-enter" : "banner-leave")
			}
		>
			<div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
				<div className="flex-1">
					<p className="mb-0.5 text-sm font-semibold">{t("consent.title")}</p>
					<p className="text-xs leading-relaxed text-muted-foreground">
						{t("consent.text")}{" "}
						<Link
							to="/privacy"
							className="text-foreground underline underline-offset-4 hover:text-primary"
						>
							{t("consent.learnMore")}
						</Link>
					</p>
				</div>
				<div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:flex sm:w-auto">
					<Button variant="outline" size="sm" onClick={() => choose("npa")}>
						{t("consent.reject")}
					</Button>
					<Button size="sm" onClick={() => choose("all")}>
						{t("consent.accept")}
					</Button>
				</div>
			</div>
		</div>
	);
}
