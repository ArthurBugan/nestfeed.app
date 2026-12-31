import { Link } from "@tanstack/react-router";
import { localeOf, useLanguage } from "@/components/language-provider";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardTotal } from "@/hooks/useQuery/useDashboard";

export function DashboardStats() {
	const { data, isLoading } = useDashboardTotal();
	const { t, language } = useLanguage();
	const numberFormat = new Intl.NumberFormat(localeOf(language));

	const stats = [
		{ label: t("dash.stats.groups"), value: data?.groups, to: "/dashboard/groups" },
		{ label: t("dash.stats.channels"), value: data?.channels, to: "/dashboard/channels" },
		{ label: t("dash.stats.youtube"), value: data?.youtubeChannels, to: "/dashboard/channels" },
		{ label: t("dash.stats.shared"), value: data?.sharedGroups, to: "/dashboard/share-links" },
		{ label: t("dash.stats.anime"), value: data?.animeChannels, to: "/dashboard/animes" },
	];

	return (
		<dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border shadow-xs sm:grid-cols-3 lg:grid-cols-5">
			{stats.map((s, i) => (
				<Link
					key={s.label}
					to={s.to}
					className={
						"group bg-card p-4 transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" +
						(i === stats.length - 1 ? " col-span-2 sm:col-span-1" : "")
					}
				>
					<dt className="truncate text-xs text-muted-foreground group-hover:text-foreground">
						{s.label}
					</dt>
					<dd className="mt-1.5 text-2xl font-semibold tracking-tight tabular">
						{isLoading ? (
							<Skeleton className="h-7 w-12" />
						) : (
							numberFormat.format(s.value ?? 0)
						)}
					</dd>
				</Link>
			))}
		</dl>
	);
}
