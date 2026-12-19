import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/changelog")({
	component: ChangelogPage,
	head: () => ({
		meta: [
			{ title: "Changelog – NestFeed" },
			{
				name: "description",
				content:
					"What's new in NestFeed: a running log of shipped features — groups, share links, groupshelf, video sync, i18n and more.",
			},
		],
		links: [{ rel: "canonical", href: "https://nestfeed.app/changelog" }],
	}),
});

const RELEASES: Array<{ date: string; title: string; items: string[] }> = [
	{
		date: "August 2026",
		title: "Site trust & compliance overhaul",
		items: [
			"New About and Contact pages",
			"Cookie consent banner with non-personalized ads by default",
			"SEO cleanup: canonical URLs, per-page descriptions and clean sitemap",
			"Dependency refresh across the whole web app",
		],
	},
	{
		date: "May 2026",
		title: "Onboarding, languages & billing",
		items: [
			"Guided onboarding tour for new accounts",
			"Interface translated to English, Portuguese and Spanish",
			"Language switcher in the sidebar",
			"Invoice history and refreshed billing settings",
		],
	},
	{
		date: "April 2026",
		title: "Groupshelf & channel power tools",
		items: [
			"Groupshelf: browse, share and copy curated group collections",
			"Drag-and-drop reordering for channels",
			"YouTube connect modal with clearer account status",
			"Faster, smarter search across channels and groups",
		],
	},
	{
		date: "February 2026",
		title: "Videos that stay up to date",
		items: [
			"Automatic video sync when you open a group",
			"Paginated, filterable video list per group",
			"Redesigned dashboard built on live data",
		],
	},
	{
		date: "January 2026",
		title: "Sharing & the new blog",
		items: [
			"Share links management page",
			"Blog migrated to the API with server-side search and pagination",
		],
	},
	{
		date: "December 2025",
		title: "Account controls & analytics",
		items: [
			"Account deletion and password update from settings",
			"Billing settings rework",
			"Analytics groundwork: page views and product events",
		],
	},
	{
		date: "October 2025",
		title: "Groups & channels management",
		items: [
			"Full CRUD for groups with pagination and search",
			"Channel management with infinite scroll",
		],
	},
	{
		date: "September 2025",
		title: "The v2 rewrite",
		items: [
			"Migrated the site to TanStack Start",
			"Discord sign-in and password reset flows",
		],
	},
];

function ChangelogPage() {
	return (
		<MarketingLayout>
			<PageHero
				eyebrow="Changelog"
				title="What's new"
				lead="Everything we ship, in one place. NestFeed is under active development — here is what changed and when."
			/>

			<div className="container mx-auto px-4 py-16 sm:py-20">
				<ol className="max-w-3xl">
					{RELEASES.map((release, i) => (
						<li
							key={release.date}
							className="relative grid gap-2 pb-12 pl-6 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8 sm:pl-0"
						>
							{/* rail + node */}
							<span
								aria-hidden="true"
								className="absolute top-2 bottom-0 left-[3px] w-px bg-border sm:left-[calc(9rem+1rem-0.5px)] [li:last-child>&]:hidden"
							/>
							<span
								aria-hidden="true"
								className={
									"absolute top-1.5 left-0 size-[7px] rounded-full ring-4 ring-background sm:left-[calc(9rem+1rem-3.5px)] " +
									(i === 0 ? "bg-primary" : "bg-muted-foreground/50")
								}
							/>
							<time className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-0.5 sm:text-right sm:pr-4">
								{release.date}
							</time>
							<section aria-label={release.title} className="sm:pl-4">
								<h2 className="text-base font-semibold tracking-tight">
									{release.title}
								</h2>
								<ul className="mt-3 space-y-1.5">
									{release.items.map((item) => (
										<li
											key={item}
											className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
										>
											<span
												aria-hidden="true"
												className="mt-[9px] h-px w-2 shrink-0 bg-muted-foreground/50"
											/>
											{item}
										</li>
									))}
								</ul>
							</section>
						</li>
					))}
				</ol>
			</div>
		</MarketingLayout>
	);
}
