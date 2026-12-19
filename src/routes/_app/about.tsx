import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	FolderTree,
	Share2,
	ShieldCheck,
} from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { AUTHORS } from "@/lib/authors";
import { aboutJsonLd } from "@/lib/seo";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/about")({
	component: AboutPage,
	head: () => ({
		meta: [
			{ title: "About – NestFeed" },
			{
				name: "description",
				content:
					"Who builds NestFeed, why it exists, how it is funded and how it got here: an independent, open-source way to organize YouTube channels into groups.",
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

const TIMELINE = [1, 2, 3, 4, 5, 6];

const REPOS = [
	{
		label: "nestfeed.app",
		href: "https://github.com/ArthurBugan/nestfeed.app",
	},
	{
		label: "api.nestfeed",
		href: "https://github.com/ArthurBugan/api.nestfeed",
	},
	{
		label: "nestfeed.extension",
		href: "https://github.com/ArthurBugan/nestfeed.extension",
	},
	{
		label: "nestfeed.application",
		href: "https://github.com/ArthurBugan/nestfeed.application",
	},
];

function Row({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="grid gap-4 border-t py-10 first:border-t-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
			<h2 className="text-sm font-semibold">{title}</h2>
			<div className="max-w-2xl space-y-4 text-pretty text-base leading-relaxed text-muted-foreground">
				{children}
			</div>
		</section>
	);
}

function AboutPage() {
	const { t } = useLanguage();
	const founder = AUTHORS[0];

	return (
		<MarketingLayout>
			<JsonLd data={aboutJsonLd()} />
			<PageHero
				eyebrow={t("about.badge")}
				title={t("about.title")}
				lead={t("about.subtitle")}
			/>

			<div className="container mx-auto px-4 pb-20 pt-6">
				<Row title={t("about.who.title")}>
					<div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-xs">
						{founder.avatar && (
							<img
								src={founder.avatar}
								alt={founder.name}
								width={56}
								height={56}
								className="size-14 rounded-full border bg-muted object-cover"
							/>
						)}
						<div className="min-w-0">
							<div className="font-semibold text-foreground">
								{founder.name}
							</div>
							<div className="text-sm">{t(founder.roleKey)}</div>
							<div className="mt-1 flex gap-3 text-sm">
								{founder.links.map((l) => (
									<a
										key={l.href}
										href={l.href}
										target="_blank"
										rel="noopener noreferrer me"
										className="inline-flex items-center gap-1 text-foreground hover:underline"
									>
										<GithubIcon className="size-3.5" /> {l.label}
									</a>
								))}
							</div>
						</div>
					</div>
					<p>{t("about.who.text")}</p>
				</Row>

				<Row title={t("about.story.title")}>
					<p>{t("about.story.text")}</p>
				</Row>

				<Row title={t("about.mission.title")}>
					<p>{t("about.mission.text")}</p>
				</Row>

				<Row title={t("about.timeline.title")}>
					<ol className="relative space-y-5 border-l pl-6">
						{TIMELINE.map((n) => (
							<li key={n} className="relative">
								<span className="absolute -left-[29px] top-1.5 size-2 rounded-full border-2 border-background bg-primary" />
								<div className="font-mono text-xs uppercase tracking-wider text-primary">
									{t(`about.timeline.${n}.date`)}
								</div>
								<div className="mt-0.5 text-foreground">
									{t(`about.timeline.${n}.text`)}
								</div>
							</li>
						))}
					</ol>
					<Link
						to="/changelog"
						className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
					>
						{t("about.timeline.more")} <ArrowRight className="size-3.5" />
					</Link>
				</Row>

				<Row title={t("about.funding.title")}>
					<p>{t("about.funding.text")}</p>
				</Row>

				<Row title={t("about.oss.title")}>
					<p>{t("about.oss.text")}</p>
					<ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
						{REPOS.map((r) => (
							<li key={r.href}>
								<a
									href={r.href}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2 bg-card px-4 py-3 font-mono text-sm text-foreground transition-colors hover:bg-accent/60"
								>
									<GithubIcon className="size-4 text-muted-foreground" />
									{r.label}
									<ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
								</a>
							</li>
						))}
					</ul>
				</Row>

				<section className="border-t pt-10">
					<h2 className="text-sm font-semibold">{t("about.values.title")}</h2>
					<div className="mt-6 grid overflow-hidden rounded-xl border bg-card shadow-xs sm:grid-cols-3">
						{VALUES.map(({ icon: Icon, titleKey, descKey }, i) => (
							<div
								key={titleKey}
								className={
									i > 0
										? "space-y-2 border-t p-6 sm:border-t-0 sm:border-l"
										: "space-y-2 p-6"
								}
							>
								<Icon
									className="size-4 text-muted-foreground"
									aria-hidden="true"
								/>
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
					className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl border bg-card p-6 shadow-xs sm:flex-row sm:items-center sm:p-8"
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
