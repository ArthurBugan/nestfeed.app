"use client";

import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	Check,
	ChevronDown,
	ChevronRight,
	Folder,
	FolderOpen,
	Globe,
	Languages,
	Library,
	Link2,
	Play,
	Plus,
	RefreshCw,
	Search,
	Star,
	Tv,
} from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { SiteFooter } from "@/components/site-footer";
import {
	AppStoreIcon,
	ChromeIcon,
	FirefoxIcon,
	GooglePlayIcon,
} from "@/components/store-icons";
import { Button } from "@/components/ui/button";
import { categoryLabel, readTimeLabel } from "@/lib/blog-format";
import type { GuideSummary } from "@/lib/latest-guides";
import { cn } from "@/lib/utils";
import { CompactHeader } from "./compact-header";
import { localeOf, useLanguage } from "./language-provider";

const STORES = [
	{
		href: "https://chromewebstore.google.com/detail/groupify-youtube-organize/dmdgaegnpjnnkcbdngfgkhlehlccbija",
		Icon: ChromeIcon,
		name: "Chrome",
	},
	{
		href: "https://addons.mozilla.org/en-US/firefox/addon/groupify-yt-organize",
		Icon: FirefoxIcon,
		name: "Firefox",
	},
	{
		href: "https://play.google.com/store/apps/details?id=com.groupifyapp",
		Icon: GooglePlayIcon,
		name: "Android",
	},
	{
		href: "https://apps.apple.com/br/app/groupify-yt-subscriptions/id6714452813",
		Icon: AppStoreIcon,
		name: "iOS",
	},
];

function SectionHeading({
	eyebrow,
	title,
	subtitle,
	className,
}: {
	eyebrow: string;
	title: string;
	subtitle?: string;
	className?: string;
}) {
	return (
		<div className={cn("max-w-2xl space-y-3", className)}>
			<p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
				{eyebrow}
			</p>
			<h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
				{title}
			</h2>
			{subtitle && (
				<p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
					{subtitle}
				</p>
			)}
		</div>
	);
}

/* ------------------------------------------------------------------------- */
/* Product preview: a static, honest rendering of the real dashboard layout. */
/* ------------------------------------------------------------------------- */

// Sample data: names are translation keys, so the demo reads in the visitor's
// language. Channel names stay as they are (they are channel names).
const PREVIEW_TREE = [
	{ name: "lp.preview.tree.learning", count: 14, open: true, depth: 0 },
	{ name: "lp.preview.tree.math", count: 6, depth: 1, active: true },
	{ name: "lp.preview.tree.programming", count: 8, depth: 1 },
	{ name: "lp.preview.tree.cooking", count: 9, depth: 0 },
	{ name: "lp.preview.tree.anime", count: 11, depth: 0 },
	{ name: "lp.preview.tree.news", count: 5, depth: 0 },
];

const PREVIEW_VIDEOS = [
	{
		title: "lp.preview.video.1",
		channel: "Small Numbers",
		age: { unit: "hours", count: 2 },
		len: "14:08",
		tone: "bg-chart-1/25",
	},
	{
		title: "lp.preview.video.2",
		channel: "Field Notes",
		age: { unit: "hours", count: 5 },
		len: "22:41",
		tone: "bg-chart-3/25",
	},
	{
		title: "lp.preview.video.3",
		channel: "Small Numbers",
		age: { unit: "days", count: 1 },
		len: "9:57",
		tone: "bg-chart-2/25",
	},
	{
		title: "lp.preview.video.4",
		channel: "Lab Hours",
		age: { unit: "days", count: 2 },
		len: "18:20",
		tone: "bg-chart-4/30",
	},
];

function ProductPreview() {
	const { t } = useLanguage();
	return (
		<div className="relative">
			<div className="overflow-hidden rounded-xl border bg-card shadow-xl ring-1 ring-black/[0.02]">
				{/* window chrome */}
				<div className="flex items-center gap-3 border-b bg-muted/40 px-3 py-2">
					<div className="flex gap-1.5" aria-hidden="true">
						<span className="size-2.5 rounded-full bg-foreground/15" />
						<span className="size-2.5 rounded-full bg-foreground/15" />
						<span className="size-2.5 rounded-full bg-foreground/15" />
					</div>
					<div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md border bg-card px-2 font-mono text-[11px] text-muted-foreground">
						nestfeed.app/dashboard/groups
					</div>
					<div className="w-10" />
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
					{/* group tree */}
					<aside className="hidden border-r bg-sidebar p-3 sm:block">
						<div className="mb-2 flex items-center justify-between px-1.5">
							<span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
								{t("lp.preview.groups")}
							</span>
							<Plus className="size-3.5 text-muted-foreground" />
						</div>
						<ul className="space-y-0.5 text-[13px]">
							{PREVIEW_TREE.map((g) => (
								<li
									key={g.name}
									className={cn(
										"flex items-center gap-1.5 rounded-md px-1.5 py-1",
										g.active
											? "bg-sidebar-accent font-medium text-foreground"
											: "text-sidebar-foreground",
									)}
									style={{ paddingLeft: `${6 + g.depth * 14}px` }}
								>
									{g.depth === 0 ? (
										g.open ? (
											<ChevronDown className="size-3 text-muted-foreground" />
										) : (
											<ChevronRight className="size-3 text-muted-foreground" />
										)
									) : (
										<span className="w-3" />
									)}
									{g.open || g.active ? (
										<FolderOpen
											className={cn(
												"size-3.5",
												g.active ? "text-primary" : "text-muted-foreground",
											)}
										/>
									) : (
										<Folder className="size-3.5 text-muted-foreground" />
									)}
									<span className="truncate">{t(g.name)}</span>
									<span className="ml-auto font-mono text-[10px] text-muted-foreground">
										{g.count}
									</span>
								</li>
							))}
						</ul>
					</aside>

					{/* video list */}
					<div className="min-w-0 p-4">
						<div className="mb-3 flex items-center justify-between gap-3">
							<div className="min-w-0">
								<div className="flex items-center gap-1 text-[11px] text-muted-foreground">
									{t("lp.preview.tree.learning")}{" "}
									<ChevronRight className="size-3" />{" "}
									{t("lp.preview.tree.math")}
								</div>
								<div className="text-sm font-semibold">
									{t("lp.preview.latest")}
								</div>
							</div>
							<div className="hidden h-7 w-40 items-center gap-1.5 rounded-md border bg-background px-2 text-[11px] text-muted-foreground md:flex">
								<Search className="size-3" /> {t("lp.preview.search")}
							</div>
						</div>
						<ul className="divide-y">
							{PREVIEW_VIDEOS.map((v) => (
								<li key={v.title} className="flex items-center gap-3 py-2.5">
									<div
										className={cn(
											"relative aspect-video w-24 shrink-0 overflow-hidden rounded-md sm:w-28",
											v.tone,
										)}
									>
										<Play className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 fill-foreground/50 text-transparent" />
										<span className="absolute bottom-1 right-1 rounded bg-foreground/80 px-1 font-mono text-[9px] text-background">
											{v.len}
										</span>
									</div>
									<div className="min-w-0">
										<p className="truncate text-[13px] font-medium">
											{t(v.title)}
										</p>
										<p className="text-[11px] text-muted-foreground">
											{v.channel} ·{" "}
											{t(`lp.preview.age.${v.age.unit}`, {
												count: String(v.age.count),
											})}
										</p>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------------- */
/* Feature tiles with small illustrative mocks instead of emoji/icon blobs.   */
/* ------------------------------------------------------------------------- */

function NestedMock() {
	const { t } = useLanguage();
	const rows = [
		{ d: 0, n: "lp.mock.nested.tech" },
		{ d: 1, n: "lp.mock.nested.reviews" },
		{ d: 2, n: "lp.mock.nested.phones", a: true },
		{ d: 2, n: "lp.mock.nested.laptops" },
		{ d: 1, n: "lp.mock.nested.tutorials" },
	];
	return (
		<ul className="space-y-1 font-mono text-xs">
			{rows.map((r) => (
				<li
					key={r.n}
					className={cn(
						"flex items-center gap-2 rounded-md border bg-background px-2 py-1.5",
						r.a && "border-primary/40 bg-primary/5 text-foreground",
					)}
					style={{ marginLeft: r.d * 18 }}
				>
					<Folder
						className={cn(
							"size-3.5",
							r.a ? "text-primary" : "text-muted-foreground",
						)}
					/>
					{t(r.n)}
				</li>
			))}
		</ul>
	);
}

function ShareMock() {
	const { t } = useLanguage();
	return (
		<div className="space-y-2">
			<div className="flex items-center gap-2 rounded-md border bg-background px-2.5 py-2 font-mono text-xs">
				<Link2 className="size-3.5 text-primary" />
				<span className="truncate text-muted-foreground">
					nestfeed.app/share/g/
				</span>
				<span className="truncate">cooking-weeknights</span>
				<span className="ml-auto rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
					{t("lp.mock.share.copied")}
				</span>
			</div>
			<div className="flex -space-x-1.5 pl-1">
				{["A", "M", "J", "+4"].map((c) => (
					<span
						key={c}
						className="grid size-6 place-items-center rounded-full border-2 border-card bg-muted text-[10px] font-medium text-muted-foreground"
					>
						{c}
					</span>
				))}
			</div>
		</div>
	);
}

function ExtensionMock() {
	const { t, language } = useLanguage();
	const subscribers = new Intl.NumberFormat(localeOf(language), {
		notation: "compact",
	}).format(412_000);
	return (
		<div className="rounded-md border bg-background p-2.5 text-xs">
			<div className="flex items-center gap-2">
				<span className="grid size-7 place-items-center rounded-full bg-muted font-medium">
					LH
				</span>
				<div className="min-w-0">
					<div className="font-medium">Low Heat Kitchen</div>
					<div className="text-[11px] text-muted-foreground">
						{t("lp.mock.ext.subscribers", { count: subscribers })}
					</div>
				</div>
				<span className="ml-auto inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground">
					<Plus className="size-3" /> {t("lp.mock.ext.add")}
				</span>
			</div>
			<div className="mt-2 flex items-center gap-1.5 rounded border border-primary/30 bg-primary/5 px-2 py-1 text-[11px]">
				<Check className="size-3 text-primary" /> {t("lp.mock.ext.added")}{" "}
				<b className="font-medium">{t("lp.preview.tree.cooking")}</b>
			</div>
		</div>
	);
}

export function LandingPage({ guides = [] }: { guides?: GuideSummary[] }) {
	const { t } = useLanguage();

	const smallFeatures = [
		{
			icon: Library,
			title: t("lp.f.library.title"),
			desc: t("lp.f.library.desc"),
		},
		{ icon: RefreshCw, title: t("lp.f.sync.title"), desc: t("lp.f.sync.desc") },
		{ icon: Tv, title: t("lp.f.shelf.title"), desc: t("lp.f.shelf.desc") },
		{ icon: Languages, title: t("lp.f.i18n.title"), desc: t("lp.f.i18n.desc") },
	];

	const steps = [
		{ title: t("lp.how.1.title"), desc: t("lp.how.1.desc") },
		{ title: t("lp.how.2.title"), desc: t("lp.how.2.desc") },
		{ title: t("lp.how.3.title"), desc: t("lp.how.3.desc") },
	];

	const repos = [
		{ name: t("lp.oss.web"), desc: t("lp.oss.web.desc"), slug: "nestfeed.app" },
		{ name: t("lp.oss.api"), desc: t("lp.oss.api.desc"), slug: "api.nestfeed" },
		{
			name: t("lp.oss.ext"),
			desc: t("lp.oss.ext.desc"),
			slug: "nestfeed.extension",
		},
		{
			name: t("lp.oss.app"),
			desc: t("lp.oss.app.desc"),
			slug: "nestfeed.application",
		},
	];

	const pricing = [
		{
			name: t("landing.pricing.free.name"),
			price: "$0",
			period: t("lp.pricing.forever"),
			desc: t("pricing.free.desc"),
			features: [
				t("lp.pricing.free.f1"),
				t("lp.pricing.free.f2"),
				t("lp.pricing.free.f3"),
			],
			cta: t("landing.pricing.cta.free"),
		},
		{
			name: t("landing.pricing.pro.name"),
			price: "$3.99",
			period: t("lp.pricing.month"),
			desc: t("pricing.pro.desc"),
			features: [
				t("lp.pricing.pro.f1"),
				t("lp.pricing.pro.f2"),
				t("lp.pricing.pro.f3"),
				t("lp.pricing.pro.f4"),
			],
			cta: t("landing.pricing.cta.pro"),
			popular: true,
		},
		{
			name: t("landing.pricing.business.name"),
			price: "$9.99",
			period: t("lp.pricing.month"),
			desc: t("pricing.business.desc"),
			features: [
				t("lp.pricing.biz.f1"),
				t("lp.pricing.biz.f2"),
				t("lp.pricing.biz.f3"),
				t("lp.pricing.biz.f4"),
			],
			cta: t("landing.pricing.cta.business"),
		},
	];

	return (
		<div className="min-h-screen bg-background">
			<CompactHeader />

			<main>
				{/* Hero */}
				<section className="relative overflow-hidden border-b">
					<div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
					<div className="container relative mx-auto px-4 pb-16 pt-16 sm:pt-24 lg:pb-24">
						<div className="max-w-4xl">
							<p className="reveal-t mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground shadow-xs">
								<span className="size-1.5 rounded-full bg-primary" />
								{t("lp.hero.eyebrow")}
							</p>
							<h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[64px]">
								{t("lp.hero.title")}
							</h1>
							<p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
								{t("lp.hero.subtitle")}
							</p>
							<div
								className="reveal-t mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
								style={{ animationDelay: "100ms" }}
							>
								<Button size="lg" asChild>
									<Link to="/register">
										{t("lp.hero.cta")} <ArrowRight />
									</Link>
								</Button>
								<Button size="lg" variant="ghost" asChild>
									<a
										href="https://youtu.be/Hz-F6q0SZqU"
										target="_blank"
										rel="noopener noreferrer"
									>
										<Play /> {t("lp.hero.demo")}
									</a>
								</Button>
							</div>
							<p className="mt-4 text-sm text-muted-foreground">
								{t("lp.hero.note")}
							</p>
						</div>

						<div
							className="reveal-t mt-14 lg:mt-16"
							style={{ animationDelay: "180ms" }}
						>
							<ProductPreview />
						</div>
					</div>
				</section>

				{/* Platforms */}
				<section aria-label={t("lp.platforms.label")} className="border-b">
					<div className="container mx-auto flex flex-col items-start gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
						<p className="text-sm text-muted-foreground">
							{t("lp.platforms.label")}
						</p>
						<ul className="flex flex-wrap items-center gap-2">
							{STORES.map(({ href, Icon, name }) => (
								<li key={name}>
									<a
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm text-muted-foreground shadow-xs transition-colors hover:text-foreground"
									>
										<Icon className="size-4" /> {name}
									</a>
								</li>
							))}
							<li>
								<Link
									to="/register"
									className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm text-muted-foreground shadow-xs transition-colors hover:text-foreground"
								>
									<Globe className="size-4" /> {t("lp.platforms.web")}
								</Link>
							</li>
						</ul>
					</div>
				</section>

				{/* Features */}
				<section id="features" className="scroll-mt-16 py-20 lg:py-28">
					<div className="container mx-auto px-4">
						<SectionHeading
							eyebrow={t("lp.features.eyebrow")}
							title={t("lp.features.title")}
							subtitle={t("lp.features.subtitle")}
						/>

						<div className="reveal-view mt-12 grid gap-4 lg:grid-cols-3">
							{[
								{
									title: t("lp.f.nested.title"),
									desc: t("lp.f.nested.desc"),
									mock: <NestedMock />,
								},
								{
									title: t("lp.f.share.title"),
									desc: t("lp.f.share.desc"),
									mock: <ShareMock />,
								},
								{
									title: t("lp.f.extension.title"),
									desc: t("lp.f.extension.desc"),
									mock: <ExtensionMock />,
								},
							].map((f) => (
								<article
									key={f.title}
									className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs"
								>
									<div className="bg-dots border-b bg-muted/30 p-5">
										<div className="min-h-[148px]">{f.mock}</div>
									</div>
									<div className="space-y-1.5 p-5">
										<h3 className="font-semibold tracking-tight">{f.title}</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{f.desc}
										</p>
									</div>
								</article>
							))}
						</div>

						<dl className="reveal-view mt-4 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
							{smallFeatures.map((f) => (
								<div key={f.title} className="bg-card p-5">
									<dt className="flex items-center gap-2 text-sm font-semibold">
										<f.icon className="size-4 text-primary" /> {f.title}
									</dt>
									<dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
										{f.desc}
									</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				{/* How it works */}
				<section
					id="how-it-works"
					className="scroll-mt-16 border-y bg-muted/30 py-20 lg:py-28"
				>
					<div className="container mx-auto px-4">
						<SectionHeading
							eyebrow={t("lp.how.eyebrow")}
							title={t("lp.how.title")}
						/>
						<ol className="reveal-view mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
							{steps.map((s, i) => (
								<li
									key={s.title}
									className="relative border-t border-foreground/15 pt-6"
								>
									<span className="font-mono text-xs text-primary">
										0{i + 1}
									</span>
									<h3 className="mt-2 text-lg font-semibold tracking-tight">
										{s.title}
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
										{s.desc}
									</p>
								</li>
							))}
						</ol>
					</div>
				</section>

				{/* Pricing */}
				<section id="pricing" className="scroll-mt-16 py-20 lg:py-28">
					<div className="container mx-auto px-4">
						<SectionHeading
							eyebrow={t("lp.pricing.eyebrow")}
							title={t("lp.pricing.title")}
						/>
						<div className="reveal-view mt-12 grid gap-4 lg:grid-cols-3">
							{pricing.map((p) => (
								<div
									key={p.name}
									className={cn(
										"relative flex flex-col rounded-xl border bg-card p-6 shadow-xs",
										p.popular &&
											"border-primary/50 shadow-md ring-1 ring-primary/20",
									)}
								>
									<div className="flex items-center justify-between">
										<h3 className="font-semibold">{p.name}</h3>
										{p.popular && (
											<span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
												{t("lp.pricing.popular")}
											</span>
										)}
									</div>
									<div className="mt-4 flex items-baseline gap-1">
										<span className="text-4xl font-semibold tracking-tight tabular">
											{p.price}
										</span>
										<span className="text-sm text-muted-foreground">
											{p.period}
										</span>
									</div>
									<p className="mt-2 min-h-10 text-sm text-muted-foreground">
										{p.desc}
									</p>
									<ul className="mt-6 flex-1 space-y-2.5 border-t pt-6">
										{p.features.map((f) => (
											<li key={f} className="flex items-center gap-2.5 text-sm">
												<Check className="size-4 shrink-0 text-primary" />
												{f}
											</li>
										))}
									</ul>
									<Button
										className="mt-8 w-full"
										variant={p.popular ? "default" : "outline"}
										asChild
									>
										<Link to="/register">{p.cta}</Link>
									</Button>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Latest guides */}
				{guides.length > 0 && (
					<section className="border-t py-20 lg:py-24">
						<div className="container mx-auto px-4">
							<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
								<SectionHeading
									eyebrow={t("lp.guides.eyebrow")}
									title={t("lp.guides.title")}
									subtitle={t("lp.guides.subtitle")}
								/>
								<Button variant="outline" asChild>
									<Link to="/blog">
										{t("lp.guides.all")} <ArrowRight />
									</Link>
								</Button>
							</div>
							<ul className="mt-10 grid gap-4 md:grid-cols-3">
								{guides.map((g) => (
									<li key={g.slug}>
										<Link
											to="/blog/$slug"
											params={{ slug: g.slug }}
											className="group flex h-full flex-col rounded-xl border bg-card p-5 shadow-xs transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
										>
											<p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
												<span className="text-primary">
													{categoryLabel(g.category, t)}
												</span>
												{g.date ? ` · ${g.date}` : ""}
											</p>
											<h3 className="mt-3 text-balance font-semibold leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4">
												{g.title}
											</h3>
											<p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
												{g.description}
											</p>
											<p className="mt-4 text-xs text-muted-foreground">
												{readTimeLabel(g.readTime, t)}
											</p>
										</Link>
									</li>
								))}
							</ul>
						</div>
					</section>
				)}

				{/* Open source */}
				<section className="border-t py-20 lg:py-24">
					<div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_1.2fr] lg:items-end">
						<SectionHeading
							eyebrow={t("lp.oss.eyebrow")}
							title={t("lp.oss.title")}
							subtitle={t("lp.oss.subtitle")}
						/>
						<ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
							{repos.map((r) => (
								<li key={r.slug}>
									<a
										href={`https://github.com/ArthurBugan/${r.slug}`}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex h-full items-start gap-3 bg-card p-4 transition-colors hover:bg-accent/60"
									>
										<GithubIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
										<div className="min-w-0 flex-1">
											<div className="flex items-center gap-1 text-sm font-medium">
												{r.name}
												<ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
											</div>
											<div className="mt-0.5 font-mono text-xs text-muted-foreground">
												{r.desc}
											</div>
										</div>
										<Star className="size-4 text-muted-foreground/60 group-hover:text-warning" />
									</a>
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Final CTA */}
				<section className="pb-20 lg:pb-28">
					<div className="container mx-auto px-4">
						<div className="relative overflow-hidden rounded-2xl bg-foreground px-6 py-14 text-background sm:px-12">
							<div className="relative max-w-xl">
								<h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
									{t("lp.cta.title")}
								</h2>
								<p className="mt-3 text-background/70">
									{t("lp.cta.subtitle")}
								</p>
								<div className="mt-8 flex flex-col gap-3 sm:flex-row">
									<Button size="lg" asChild>
										<Link to="/register">
											{t("lp.hero.cta")} <ArrowRight />
										</Link>
									</Button>
									<Button
										size="lg"
										variant="ghost"
										className="text-background hover:bg-background/10 hover:text-background"
										asChild
									>
										<a
											href="https://discord.gg/Hp4MvPanwr"
											target="_blank"
											rel="noopener noreferrer"
										>
											{t("lp.cta.secondary")}
										</a>
									</Button>
								</div>
							</div>
							<svg
								aria-hidden="true"
								viewBox="0 0 200 200"
								className="pointer-events-none absolute -right-10 -top-10 hidden size-80 text-background/[0.06] md:block"
							>
								<rect
									x="20"
									y="40"
									width="160"
									height="22"
									rx="11"
									fill="currentColor"
								/>
								<rect
									x="60"
									y="90"
									width="120"
									height="22"
									rx="11"
									fill="currentColor"
								/>
								<rect
									x="100"
									y="140"
									width="80"
									height="22"
									rx="11"
									fill="currentColor"
								/>
							</svg>
						</div>
					</div>
				</section>
			</main>

			<SiteFooter showBadges />
		</div>
	);
}
