import {
	createFileRoute,
	Link,
	Outlet,
	useLocation,
} from "@tanstack/react-router";
import { CreditCard, FolderTree, Palette, UserRound } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard/settings")({
	component: SettingsPage,
});

const TABS = [
	{ value: "account", icon: UserRound, label: "settings.tab.account" },
	{ value: "billing", icon: CreditCard, label: "settings.tab.billing" },
	{ value: "appearance", icon: Palette, label: "settings.tab.appearance" },
	{ value: "groups", icon: FolderTree, label: "settings.tab.groups" },
] as const;

function SettingsPage() {
	const { t } = useLanguage();
	const location = useLocation();
	const activeTab = location.pathname.split("/")[3] ?? "";

	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("settings.title")}
				description={t("settings.desc")}
			/>

			<div className="flex flex-col gap-6 md:flex-row md:gap-10">
				<nav
					aria-label={t("settings.title")}
					className="-mx-4 overflow-x-auto border-b px-4 md:mx-0 md:w-48 md:shrink-0 md:overflow-visible md:border-0 md:px-0"
				>
					<ul className="flex gap-1 md:sticky md:top-20 md:flex-col md:gap-0.5">
						{TABS.map(({ value, icon: Icon, label }) => {
							const active = activeTab === value;
							return (
								<li key={value} className="shrink-0">
									<Link
										to={`/dashboard/settings/${value}`}
										aria-current={active ? "page" : undefined}
										className={cn(
											"relative flex h-9 items-center gap-2 whitespace-nowrap rounded-md px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
											"after:absolute after:inset-x-1 after:-bottom-px after:h-0.5 after:rounded-full md:after:hidden",
											active
												? "font-medium text-foreground after:bg-primary md:bg-accent"
												: "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
										)}
									>
										<Icon
											className={cn(
												"size-4",
												active ? "text-foreground" : "text-muted-foreground",
											)}
										/>
										{t(label)}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="min-w-0 max-w-3xl flex-1 space-y-6">
					<Outlet />
				</div>
			</div>
		</div>
	);
}
