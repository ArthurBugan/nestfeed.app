// src/routes/__root.tsx
/// <reference types="vite/client" />

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { lazy, Suspense, useEffect, useState } from "react";
import { AppearanceProvider } from "@/components/appearance-provider";
import { CookieConsent } from "@/components/cookie-consent";
import { LanguageProvider } from "@/components/language-provider";
import { NotFound } from "@/components/not-found";
import { ThemeProvider } from "@/components/theme-provider";
import { AnalyticsListener } from "@/hooks/analytics-listener";
import { queryClient } from "@/hooks/utils/queryClient";
import { initAnalytics } from "@/lib/analytics";
import appCss from "@/styles/app.css?url";

export const Route = createRootRoute({
	notFoundComponent: () => <NotFound />,
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "NestFeed – Organize your YouTube channels into groups",
			},
			{
				name: "description",
				content:
					"NestFeed helps you organize YouTube channels into groups, curate watchlists and share them with friends. Built for creators, anime fans and anyone taming their subscriptions.",
			},
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "NestFeed" },
			// Default share card; pages with their own image (blog posts) override it.
			{ property: "og:image", content: "https://nestfeed.app/og-image.png" },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:image", content: "https://nestfeed.app/og-image.png" },
			{
				name: "theme-color",
				content: "#fbfbfa",
				media: "(prefers-color-scheme: light)",
			},
			{
				name: "theme-color",
				content: "#121211",
				media: "(prefers-color-scheme: dark)",
			},
			// AdSense account-level ownership verification, independent of the
			// consent-gated adsbygoogle.js bootstrap (which never loads during a
			// cold review crawl).
			{
				name: "google-adsense-account",
				content: "ca-pub-4077364511521347",
			},
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
			{ rel: "alternate icon", href: "/favicon.ico" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{
				rel: "alternate",
				type: "application/rss+xml",
				title: "NestFeed Blog",
				href: "https://nestfeed.app/rss.xml",
			},
		],
	}),
	component: RootComponent,
});

function RootComponent() {
	return (
		<LanguageProvider>
			<QueryClientProvider client={queryClient}>
				<RootDocument>
					<Outlet />
					<AnalyticsListener />
					{import.meta.env.DEV ? (
						<ReactQueryDevtools initialIsOpen={false} />
					) : null}
					<DeferredToaster />
				</RootDocument>
			</QueryClientProvider>
		</LanguageProvider>
	);
}

// Toasts only follow user actions, so sonner (~9 KB gzip) loads after the
// page is up instead of in every page's main bundle. Toasts raised before it
// mounts are not lost: sonner replays active toasts to a late Toaster.
const Toaster = lazy(() =>
	import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })),
);

function DeferredToaster() {
	const [ready, setReady] = useState(false);
	useEffect(() => setReady(true), []);
	return ready ? (
		<Suspense fallback={null}>
			<Toaster richColors />
		</Suspense>
	) : null;
}

/** Fires the consent-gated analytics loader once the app is idle. */
function AnalyticsInit() {
	useEffect(() => {
		const timer = window.setTimeout(initAnalytics, 0);
		return () => window.clearTimeout(timer);
	}, []);
	return null;
}
function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<html lang="en" suppressHydrationWarning={true}>
			<head>
				<HeadContent />
			</head>
			<body>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<AppearanceProvider>{children}</AppearanceProvider>
				</ThemeProvider>
				<CookieConsent />
				<AnalyticsInit />
				<Scripts />
			</body>
		</html>
	);
}
