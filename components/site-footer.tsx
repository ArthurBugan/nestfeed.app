import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";

const BADGES = [
	{
		href: "https://acidtools.com",
		src: "https://acidtools.com/assets/images/badge-dark.png",
		alt: "Acid Tools",
		width: 120,
	},
	{
		href: "https://www.foundrlist.com/product/groupify-2?utm_source=badge&utm_medium=embed",
		src: "https://www.foundrlist.com/api/badge/groupify-2",
		alt: "Featured on FoundrList",
		width: 150,
	},
	{
		href: "https://peerpush.net/p/groupify",
		src: "https://peerpush.net/p/groupify/badge.png",
		alt: "NestFeed on PeerPush",
		width: 120,
	},
];

export function SiteFooter({ showBadges = false }: { showBadges?: boolean }) {
	const { t } = useLanguage();

	return (
		<footer className="border-t bg-muted/20 py-14">
			<div className="container mx-auto px-4">
				<div className="mb-10 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
					<div className="max-w-xs">
						<Logo className="mb-3" />
						<p className="text-sm text-muted-foreground leading-relaxed">
							{t("footer.tagline")}
						</p>
					</div>
					<nav aria-label={t("footer.product")}>
						<h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-foreground/70">{t("footer.product")}</h3>
						<ul className="space-y-2 text-sm text-muted-foreground">
							<li>
								<Link to="/dashboard" className="transition-colors hover:text-foreground">
									{t("nav.dashboard")}
								</Link>
							</li>
							<li>
								<a href="/#features" className="transition-colors hover:text-foreground">
									{t("nav.features")}
								</a>
							</li>
							<li>
								<a href="/#pricing" className="transition-colors hover:text-foreground">
									{t("nav.pricing")}
								</a>
							</li>
						</ul>
					</nav>
					<nav aria-label={t("footer.resources")}>
						<h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-foreground/70">{t("footer.resources")}</h3>
						<ul className="space-y-2 text-sm text-muted-foreground">
							<li>
								<Link to="/blog" className="transition-colors hover:text-foreground">
									{t("nav.blog")}
								</Link>
							</li>
							<li>
								<Link to="/support" className="transition-colors hover:text-foreground">
									{t("footer.helpcenter")}
								</Link>
							</li>
							<li>
								<a
									href="https://discord.gg/Hp4MvPanwr"
									target="_blank"
									className="transition-colors hover:text-foreground"
									rel="noopener noreferrer"
								>
									{t("footer.community")}
								</a>
							</li>
							<li>
								<Link to="/contact" className="transition-colors hover:text-foreground">
									{t("footer.contact")}
								</Link>
							</li>
							<li>
								<Link to="/faq" className="transition-colors hover:text-foreground">
									{t("footer.faq")}
								</Link>
							</li>
							<li>
								<Link to="/changelog" className="transition-colors hover:text-foreground">
									{t("footer.changelog")}
								</Link>
							</li>
						</ul>
					</nav>
					<nav aria-label={t("footer.company")}>
						<h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-foreground/70">{t("footer.company")}</h3>
						<ul className="space-y-2 text-sm text-muted-foreground">
							<li>
								<Link to="/about" className="transition-colors hover:text-foreground">
									{t("footer.about")}
								</Link>
							</li>
							<li>
								<Link to="/privacy" className="transition-colors hover:text-foreground">
									{t("footer.privacy")}
								</Link>
							</li>
							<li>
								<Link to="/terms" className="transition-colors hover:text-foreground">
									{t("footer.terms")}
								</Link>
							</li>
						</ul>
					</nav>
				</div>
				<div className="flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-muted-foreground md:flex-row">
					<p>
						{t("footer.rights", { year: String(new Date().getFullYear()) })}
					</p>
					{showBadges && (
						<div className="flex items-center gap-3 flex-shrink-0">
							{BADGES.map((badge) => (
								<a
									key={badge.href}
									href={badge.href}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img
										src={badge.src}
										alt={badge.alt}
										width={badge.width}
										height={48}
										className="h-10 w-auto max-w-[130px] opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
										loading="lazy"
									/>
								</a>
							))}
						</div>
					)}
				</div>
			</div>
		</footer>
	);
}
