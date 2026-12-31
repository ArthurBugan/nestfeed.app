"use client";

import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { useSignedIn } from "@/lib/session";
import { cn } from "@/lib/utils";
import { LanguageSelector } from "./language-selector";

interface CompactHeaderProps {
	homeLink?: string;
	showGetStarted?: boolean;
}

export function ThemeToggle({ className }: { className?: string }) {
	const { resolvedTheme, setTheme } = useTheme();
	const { t } = useLanguage();
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	const isDark = mounted && resolvedTheme === "dark";

	return (
		<Button
			variant="ghost"
			size="icon-sm"
			className={cn("text-muted-foreground hover:text-foreground", className)}
			aria-label={isDark ? t("header.theme.light") : t("header.theme.dark")}
			onClick={() => setTheme(isDark ? "light" : "dark")}
		>
			{isDark ? <Sun /> : <Moon />}
		</Button>
	);
}

export function CompactHeader({
	homeLink = "/",
	showGetStarted = true,
}: CompactHeaderProps) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const { t } = useLanguage();
	const signedIn = useSignedIn();

	const links = [
		{ href: "/#features", label: t("nav.features") },
		{ href: "/#how-it-works", label: t("landing.how.nav") },
		{ href: "/#pricing", label: t("nav.pricing") },
		{ href: "/blog", label: t("nav.blog") },
	];

	return (
		<header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
			<div className="container mx-auto flex h-14 items-center justify-between gap-6 px-4">
				<div className="flex items-center gap-8">
					<Link
						to={homeLink}
						className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						aria-label={t("header.home")}
					>
						<Logo />
					</Link>

					<nav
						className="hidden items-center gap-1 md:flex"
						aria-label={t("header.nav.main")}
					>
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
							>
								{link.label}
							</a>
						))}
					</nav>
				</div>

				<div className="hidden items-center gap-1 md:flex">
					<LanguageSelector />
					<ThemeToggle />
					<div className="mx-2 h-5 w-px bg-border" />
					{signedIn ? (
						<Button size="sm" asChild>
							<Link to="/dashboard">{t("nav.dashboard")}</Link>
						</Button>
					) : (
						<>
							<Button size="sm" variant="ghost" asChild>
								<Link to="/login">{t("nav.signin")}</Link>
							</Button>
							{showGetStarted ? (
								<Button size="sm" asChild>
									<Link to="/register">{t("nav.getstarted")}</Link>
								</Button>
							) : (
								<Button size="sm" variant="outline" asChild>
									<Link to="/dashboard">{t("nav.dashboard")}</Link>
								</Button>
							)}
						</>
					)}
				</div>

				<div className="flex items-center gap-1 md:hidden">
					<ThemeToggle />
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label={
							mobileMenuOpen ? t("header.menu.close") : t("header.menu.open")
						}
						aria-expanded={mobileMenuOpen}
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					>
						{mobileMenuOpen ? <X /> : <Menu />}
					</Button>
				</div>
			</div>

			{mobileMenuOpen && (
				<div className="border-t bg-background md:hidden">
					<nav
						className="container mx-auto flex flex-col px-4 py-3"
						aria-label={t("header.nav.mobile")}
					>
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setMobileMenuOpen(false)}
								className="rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
							>
								{link.label}
							</a>
						))}
						<div className="mt-3 flex items-center justify-between gap-2 border-t pt-3">
							<LanguageSelector />
							<div className="flex gap-2">
								{signedIn ? (
									<Button size="sm" asChild>
										<Link to="/dashboard">{t("nav.dashboard")}</Link>
									</Button>
								) : (
									<>
										<Button size="sm" variant="outline" asChild>
											<Link to="/login">{t("nav.signin")}</Link>
										</Button>
										{showGetStarted && (
											<Button size="sm" asChild>
												<Link to="/register">{t("nav.getstarted")}</Link>
											</Button>
										)}
									</>
								)}
							</div>
						</div>
					</nav>
				</div>
			)}
		</header>
	);
}
