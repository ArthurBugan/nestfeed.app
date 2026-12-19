import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FolderTree, Share2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/about")({
	component: AboutPage,
	head: () => ({
		meta: [
			{ title: "About – NestFeed" },
			{
				name: "description",
				content:
					"Learn about NestFeed: why we built a better way to organize YouTube channels into groups, who we are, and what drives the product forward.",
			},
		],
		links: [{ rel: "canonical", href: "https://nestfeed.app/about" }],
	}),
});

const VALUES = [
	{
		icon: FolderTree,
		titleKey: "about.value1.title",
		descKey: "about.value1.desc",
	},
	{
		icon: Share2,
		titleKey: "about.value2.title",
		descKey: "about.value2.desc",
	},
	{
		icon: ShieldCheck,
		titleKey: "about.value3.title",
		descKey: "about.value3.desc",
	},
];

function AboutPage() {
	const { t } = useLanguage();

	return (
		<MarketingLayout>
			<PageHero
				eyebrow={t("about.badge")}
				title={t("about.title")}
				lead={t("about.subtitle")}
			/>

			<div className="container mx-auto px-4 py-16 sm:py-20">
				<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
					{[
						{ title: t("about.mission.title"), text: t("about.mission.text") },
						{ title: t("about.story.title"), text: t("about.story.text") },
					].map((s) => (
						<section
							key={s.title}
							className="contents lg:[&>*]:border-t lg:[&>*]:pt-6"
						>
							<h2 className="text-sm font-semibold">{s.title}</h2>
							<p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
								{s.text}
							</p>
						</section>
					))}
				</div>

				<section className="mt-20">
					<h2 className="text-2xl font-semibold tracking-tight">
						{t("about.values.title")}
					</h2>
					<div className="mt-8 grid overflow-hidden rounded-xl border bg-card shadow-xs sm:grid-cols-3">
						{VALUES.map(({ icon: Icon, titleKey, descKey }, i) => (
							<div
								key={titleKey}
								className={
									i > 0
										? "space-y-2 border-t p-6 sm:border-t-0 sm:border-l"
										: "space-y-2 p-6"
								}
							>
								<Icon className="size-4 text-muted-foreground" aria-hidden="true" />
								<h3 className="pt-2 text-sm font-semibold">{t(titleKey)}</h3>
								<p className="text-sm leading-relaxed text-muted-foreground">
									{t(descKey)}
								</p>
							</div>
						))}
					</div>
				</section>

				<section
					aria-labelledby="about-cta"
					className="mt-20 flex flex-col items-start justify-between gap-6 rounded-xl border bg-card p-6 shadow-xs sm:flex-row sm:items-center sm:p-8"
				>
					<div className="space-y-1.5">
						<h2 id="about-cta" className="text-lg font-semibold tracking-tight">
							{t("about.cta.title")}
						</h2>
						<p className="max-w-lg text-sm text-muted-foreground">
							{t("about.cta.text")}
						</p>
					</div>
					<div className="flex flex-wrap gap-2">
						<Button variant="outline" asChild>
							<Link to="/contact">{t("footer.contact")}</Link>
						</Button>
						<Button asChild>
							<Link to="/register">
								{t("nav.getstarted")} <ArrowRight />
							</Link>
						</Button>
					</div>
				</section>
			</div>
		</MarketingLayout>
	);
}
