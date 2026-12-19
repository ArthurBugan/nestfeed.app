import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowUpRight,
	HelpCircle,
	Lightbulb,
	Mail,
	ShieldCheck,
} from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { pageHead } from "@/lib/seo";
import { MarketingLayout, PageHero } from "../-marketing";

export const Route = createFileRoute("/_app/support/")({
	component: SupportPage,
	head: () =>
		pageHead({
			title: "Help Center – NestFeed Support and Community",
			path: "/support",
			description:
				"Get help with NestFeed: ask the community on Discord, email the developer, read the FAQ or report bugs and request features on GitHub.",
		}),
});

const DISCORD_URL = "https://discord.gg/Hp4MvPanwr";

function SupportPage() {
	const { t } = useLanguage();

	const perks = [
		{
			icon: HelpCircle,
			title: t("support.feature1.title"),
			desc: t("support.feature1.desc"),
		},
		{
			icon: ShieldCheck,
			title: t("support.feature2.title"),
			desc: t("support.feature2.desc"),
		},
		{
			icon: Lightbulb,
			title: t("support.feature3.title"),
			desc: t("support.feature3.desc"),
		},
	];

	const secondary = [
		{
			icon: Mail,
			title: t("support.email.title"),
			desc: t("support.email.desc"),
			cta: t("support.email.address"),
			href: "mailto:admin@nestfeed.app",
			external: false,
		},
		{
			icon: GithubIcon,
			title: t("support.oss.title"),
			desc: t("support.oss.desc"),
			cta: t("support.oss.button"),
			href: "https://github.com/ArthurBugan/nestfeed.extension",
			external: true,
		},
	];

	return (
		<MarketingLayout>
			<PageHero
				eyebrow={t("support.badge")}
				title={`${t("support.title1")} ${t("support.title2")} ${t("support.title3")}`}
				lead={t("support.subtitle")}
			/>

			<div className="container mx-auto space-y-6 px-4 py-16 sm:py-20">
				{/* Discord */}
				<section className="grid overflow-hidden rounded-xl border bg-card shadow-xs md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
					<div className="flex flex-col gap-5 p-6 sm:p-8">
						<span className="grid size-10 place-items-center rounded-lg border bg-background text-muted-foreground">
							<Icons.discord className="size-5" />
						</span>
						<div className="space-y-2">
							<h2 className="text-xl font-semibold tracking-tight">
								{t("support.community.title")}
							</h2>
							<p className="max-w-md text-sm leading-relaxed text-muted-foreground">
								{t("support.community.desc")}
							</p>
						</div>
						<div>
							<Button asChild>
								<a href={DISCORD_URL} target="_blank" rel="noreferrer">
									{t("support.community.button")}
									<ArrowUpRight />
								</a>
							</Button>
						</div>
					</div>
					<ul className="divide-y border-t bg-muted/30 md:border-t-0 md:border-l">
						{perks.map(({ icon: Icon, title, desc }) => (
							<li key={title} className="flex items-start gap-3 px-6 py-5">
								<Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
								<div>
									<p className="text-sm font-medium">{title}</p>
									<p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
								</div>
							</li>
						))}
					</ul>
				</section>

				{/* Email + open source */}
				<div className="grid gap-6 md:grid-cols-2">
					{secondary.map(({ icon: Icon, title, desc, cta, href, external }) => (
						<section
							key={title}
							className="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-xs"
						>
							<Icon className="size-4 text-muted-foreground" />
							<h2 className="pt-1 text-sm font-semibold">{title}</h2>
							<p className="flex-1 text-sm leading-relaxed text-muted-foreground">
								{desc}
							</p>
							<a
								href={href}
								target={external ? "_blank" : undefined}
								rel={external ? "noreferrer" : undefined}
								className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								{cta}
								<ArrowUpRight className="size-3.5 text-muted-foreground" />
							</a>
						</section>
					))}
				</div>
			</div>
		</MarketingLayout>
	);
}
