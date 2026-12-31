import { createFileRoute } from "@tanstack/react-router";
import { localeOf, useLanguage } from "@/components/language-provider";
import { pageHead } from "@/lib/seo";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/changelog")({
	component: ChangelogPage,
	head: () =>
		pageHead({
			title: "NestFeed Changelog – New Features and Updates",
			path: "/changelog",
			description:
				"Everything shipped in NestFeed, newest first: channel groups, share links, Group Shelf, video sync, onboarding, languages and billing.",
		}),
});

// Each release's visible text is translated: `changelog.<month>.title` and
// `changelog.<month>.<n>` for its items. `month` is formatted in the reader's
// locale (UTC, so server and client render the same day).
const RELEASES: Array<{ month: string; items: number }> = [
	{ month: "2026-08", items: 4 },
	{ month: "2026-05", items: 4 },
	{ month: "2026-04", items: 4 },
	{ month: "2026-02", items: 3 },
	{ month: "2026-01", items: 2 },
	{ month: "2025-12", items: 3 },
	{ month: "2025-10", items: 2 },
	{ month: "2025-09", items: 2 },
];

function formatMonth(month: string, locale: string): string {
	const [year, monthIndex] = month.split("-").map(Number);
	return new Date(Date.UTC(year, monthIndex - 1, 1)).toLocaleDateString(
		locale,
		{ timeZone: "UTC", month: "long", year: "numeric" },
	);
}

function ChangelogPage() {
	const { t, language } = useLanguage();
	const locale = localeOf(language);

	return (
		<MarketingLayout>
			<PageHero
				eyebrow={t("footer.changelog")}
				title={t("changelog.title")}
				lead={t("changelog.lead")}
			/>

			<div className="container mx-auto px-4 py-16 sm:py-20">
				<ol className="max-w-3xl">
					{RELEASES.map((release, i) => {
						const title = t(`changelog.${release.month}.title`);
						const items = Array.from({ length: release.items }, (_, n) =>
							t(`changelog.${release.month}.${n + 1}`),
						);
						return (
							<li
								key={release.month}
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
								<time
									dateTime={release.month}
									className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-0.5 sm:text-right sm:pr-4"
								>
									{formatMonth(release.month, locale)}
								</time>
								<section aria-label={title} className="sm:pl-4">
									<h2 className="text-base font-semibold tracking-tight">
										{title}
									</h2>
									<ul className="mt-3 space-y-1.5">
										{items.map((item) => (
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
						);
					})}
				</ol>
			</div>
		</MarketingLayout>
	);
}
