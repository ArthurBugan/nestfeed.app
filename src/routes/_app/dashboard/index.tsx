"use client";

import { sendToBackgroundViaRelay } from "@plasmohq/messaging";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
	ArrowRight,
	Check,
	ChevronRight,
	CreditCard,
	Library,
	Plus,
	Puzzle,
	Share2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { YoutubeIcon } from "@/components/brand-icons";
import { DashboardHeader } from "@/components/dashboard-header";
import { DashboardStats } from "@/components/dashboard-stats";
import { GroupList } from "@/components/group-list";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { UpgradePlanModal } from "@/components/upgrade-plan-modal";
import { useDashboardTotal } from "@/hooks/useQuery/useDashboard";
import { useUser } from "@/hooks/useQuery/useUser";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard/")({
	component: DashboardPage,
	// Browser only: start the page's API requests while its code loads.
	loader: () => {
		if (typeof window !== "undefined") {
			void import("@/hooks/prefetch").then((m) => m.prefetchDashboardHome());
		}
	},
	// Hand-written on purpose: route options are not code-split, so a zod
	// schema here would put zod (~20 KB gzip) in every page's main bundle.
	validateSearch: (search: Record<string, unknown>): { origin?: string } =>
		typeof search.origin === "string" && search.origin
			? { origin: search.origin }
			: {},
});

const EXTENSION_URL =
	"https://chromewebstore.google.com/detail/groupify-youtube-organize/dmdgaegnpjnnkcbdngfgkhlehlccbija";

function useGreeting() {
	const { t } = useLanguage();
	const [greeting, setGreeting] = useState<string | null>(null);
	// Computed after mount: the server's clock/timezone differs from the user's.
	useEffect(() => {
		const hour = new Date().getHours();
		setGreeting(
			hour < 12
				? t("dashboard.greeting.morning")
				: hour < 18
					? t("dashboard.greeting.afternoon")
					: t("dashboard.greeting.evening"),
		);
	}, [t]);
	return greeting;
}

function SetupChecklist({ onCreateGroup }: { onCreateGroup: () => void }) {
	const { t } = useLanguage();
	const { data, isLoading } = useDashboardTotal();
	if (isLoading || !data) return null;

	const steps = [
		{
			done: data.youtubeChannels > 0,
			title: t("dash.setup.connect"),
			desc: t("dash.setup.connect.desc"),
			to: "/dashboard/settings/account",
		},
		{
			done: data.groups > 0,
			title: t("dash.setup.group"),
			desc: t("dash.setup.group.desc"),
			onClick: onCreateGroup,
		},
		{
			done: data.channels > 0,
			title: t("dash.setup.channels"),
			desc: t("dash.setup.channels.desc"),
			to: "/dashboard/groups",
		},
		{
			done: data.sharedGroups > 0,
			title: t("dash.setup.share"),
			desc: t("dash.setup.share.desc"),
			to: "/dashboard/groups",
		},
	];
	const doneCount = steps.filter((s) => s.done).length;
	if (doneCount === steps.length) return null;

	return (
		<section className="rounded-xl border bg-card shadow-xs">
			<header className="flex items-center justify-between gap-3 border-b px-4 py-3">
				<h2 className="text-sm font-semibold">{t("dash.setup.title")}</h2>
				<span className="text-xs text-muted-foreground tabular">
					{t("dash.setup.progress", {
						done: String(doneCount),
						total: String(steps.length),
					})}
				</span>
			</header>
			<div className="px-4 pt-3">
				<div className="h-1 overflow-hidden rounded-full bg-muted">
					<div
						className="h-full rounded-full bg-primary transition-[width] duration-500"
						style={{ width: `${(doneCount / steps.length) * 100}%` }}
					/>
				</div>
			</div>
			<ol className="p-2">
				{steps.map((s) => {
					const content = (
						<>
							<span
								className={cn(
									"mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border",
									s.done
										? "border-primary bg-primary text-primary-foreground"
										: "border-input bg-background",
								)}
							>
								{s.done && <Check className="size-3" strokeWidth={3} />}
							</span>
							<span className="min-w-0 flex-1">
								<span
									className={cn(
										"block text-sm",
										s.done
											? "text-muted-foreground line-through"
											: "font-medium",
									)}
								>
									{s.title}
								</span>
								{!s.done && (
									<span className="block text-xs text-muted-foreground">
										{s.desc}
									</span>
								)}
							</span>
							{!s.done && (
								<ChevronRight className="mt-0.5 size-4 text-muted-foreground/60" />
							)}
						</>
					);
					const cls =
						"flex w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-accent/50";
					return (
						<li key={s.title}>
							{s.done ? (
								<div className="flex items-start gap-3 px-2 py-2.5">
									{content}
								</div>
							) : s.onClick ? (
								<button type="button" onClick={s.onClick} className={cls}>
									{content}
								</button>
							) : (
								<Link to={s.to} className={cls}>
									{content}
								</Link>
							)}
						</li>
					);
				})}
			</ol>
		</section>
	);
}

function Shortcuts() {
	const { t } = useLanguage();
	const items = [
		{
			icon: YoutubeIcon,
			label: t("dash.shortcut.channels"),
			to: "/dashboard/channels",
		},
		{
			icon: Library,
			label: t("dash.shortcut.shelf"),
			to: "/dashboard/groupshelf",
		},
		{
			icon: Share2,
			label: t("dashboard.share.links"),
			to: "/dashboard/share-links",
		},
		{
			icon: CreditCard,
			label: t("dash.shortcut.billing"),
			to: "/dashboard/settings/billing",
		},
	];
	return (
		<section className="rounded-xl border bg-card shadow-xs">
			<h2 className="border-b px-4 py-3 text-sm font-semibold">
				{t("dash.shortcuts")}
			</h2>
			<ul className="p-2">
				{items.map((i) => (
					<li key={i.to}>
						<Link
							to={i.to}
							className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
						>
							<i.icon className="size-4" />
							{i.label}
						</Link>
					</li>
				))}
				<li>
					<a
						href={EXTENSION_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
					>
						<Puzzle className="size-4" />
						{t("dash.shortcut.extension")}
					</a>
				</li>
			</ul>
		</section>
	);
}

function DashboardPage() {
	const { t } = useLanguage();
	const navigate = useNavigate();
	const { origin } = Route.useSearch();
	const { data: user } = useUser();
	const greeting = useGreeting();
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

	useEffect(() => {
		if (user) {
			localStorage.setItem("user", JSON.stringify(user));
			void import("@/lib/openobserve").then((m) => m.setOpenObserveUser());
		}
	}, [user]);

	useEffect(() => {
		if (origin) {
			const token =
				document.cookie
					.split(";")
					.find((c) => c.includes("auth-token"))
					?.trim() || "";
			sendToBackgroundViaRelay({
				extensionId: import.meta.env.VITE_EXTENSION_ID,
				name: "save-auth" as never,
				body: { token },
			});
		}
	}, [origin]);

	const handleNewGroup = () => {
		if (user?.canAddGroup === false) {
			setUpgradeModalOpen(true);
		} else {
			navigate({
				to: "/dashboard/groups/new",
				search: { parentId: undefined },
			});
		}
	};

	const name = user?.username || user?.email?.split("@")[0];

	return (
		<div className="space-y-8">
			<UpgradePlanModal
				open={upgradeModalOpen}
				onOpenChange={setUpgradeModalOpen}
				type="group"
			/>

			<div data-tour="welcome-section">
				<DashboardHeader
					title={
						<span className="block min-h-8">
							{greeting ? `${greeting}${name ? `, ${name}` : ""}` : "\u00a0"}
						</span>
					}
					description={t("dashboard.greeting.subtitle")}
					actions={
						<>
							<Button variant="outline" size="sm" asChild>
								<Link to="/dashboard/share-links">
									<Share2 /> {t("dashboard.share.links")}
								</Link>
							</Button>
							<Button
								size="sm"
								onClick={handleNewGroup}
								data-tour="new-group-btn"
							>
								<Plus /> {t("groups.new")}
							</Button>
						</>
					}
				/>
			</div>

			<DashboardStats />

			<div className="grid gap-6 lg:grid-cols-3">
				<section className="overflow-hidden rounded-xl border bg-card shadow-xs lg:col-span-2">
					<header className="flex items-center justify-between border-b px-4 py-3">
						<h2 className="text-sm font-semibold">{t("dash.recent.title")}</h2>
						<Button
							size="sm"
							variant="ghost"
							className="h-7 text-muted-foreground"
							asChild
						>
							<Link to="/dashboard/groups">
								{t("dash.recent.viewall")} <ArrowRight />
							</Link>
						</Button>
					</header>
					<GroupList onCreateGroup={handleNewGroup} />
				</section>

				<div className="space-y-6">
					<SetupChecklist onCreateGroup={handleNewGroup} />
					<Shortcuts />
				</div>
			</div>
		</div>
	);
}
