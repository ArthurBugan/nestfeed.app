"use client";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, FolderKanban, Play, Users } from "lucide-react";
import { Fragment, useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import { ChannelsTable } from "@/components/channels-table";
import { GroupDetails } from "@/components/group-details";
import { GroupVideosList } from "@/components/group-videos-list";
import { IconViewer } from "@/components/icon-picker";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	useGroup,
	useGroups,
	useSyncGroupVideos,
} from "@/hooks/useQuery/useGroups";
import { useGroupVideos } from "@/hooks/useQuery/useGroupVideos";

export const Route = createFileRoute("/_app/dashboard/groups/$id/")({
	component: GroupDetailPage,
	// Browser only: start loading the group while the page's code loads.
	loader: ({ params }) => {
		if (typeof window !== "undefined") {
			void import("@/hooks/prefetch").then((m) => m.prefetchGroup(params.id));
		}
	},
});

function GroupDetailPage() {
	const { t } = useLanguage();
	const { id } = Route.useParams();
	const { data: group, isLoading } = useGroup(id);
	const { data: groupsData } = useGroups({ limit: 100 });
	const { data: videosData } = useGroupVideos(id, { limit: 1 });
	const syncVideos = useSyncGroupVideos();
	const syncedIdRef = useRef<string | null>(null);

	const videoCount = videosData?.pagination?.total || 0;

	const breadcrumbs = useMemo(() => {
		if (!group || !groupsData?.data) return [];
		const crumbs: (typeof group)[] = [];
		let current: typeof group | undefined = group;
		while (current) {
			crumbs.unshift(current);
			current = groupsData.data.find((g) => g.id === current!.parentId);
		}
		return crumbs;
	}, [group, groupsData]);

	const childGroups = useMemo(() => {
		if (!groupsData?.data || !group) return [];
		const getAllDescendants = (parentId: string): (typeof group)[] => {
			const directChildren = groupsData.data.filter(
				(g) => g.parentId === parentId,
			);
			const descendants: (typeof group)[] = [];
			for (const child of directChildren) {
				if (child) {
					descendants.push(child);
					descendants.push(...getAllDescendants(child.id));
				}
			}
			return descendants;
		};
		return getAllDescendants(id);
	}, [groupsData, id, group]);

	useEffect(() => {
		if (syncedIdRef.current !== id) {
			syncedIdRef.current = id;
			syncVideos.mutate(id, {
				onError: () => toast.error(t("group.detail.sync.error")),
			});
		}
	}, [id, syncVideos]);

	useEffect(() => {
		const urlParams = new URLSearchParams(window.location.search);
		if (urlParams.get("settings-saved") === "true") {
			toast.info(t("group.detail.settings.applied"), {
				description: t("group.detail.settings.desc"),
			});
			window.history.replaceState({}, document.title, window.location.pathname);
		}
	}, []);

	if (!group && !isLoading) return null;

	if (isLoading) {
		return (
			<div className="space-y-6" aria-busy="true">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div className="flex items-center gap-3">
						<Skeleton className="size-9 rounded-lg" />
						<div className="space-y-2">
							<Skeleton className="h-6 w-48" />
							<Skeleton className="h-4 w-64 max-w-full" />
						</div>
					</div>
					<div className="flex gap-2">
						<Skeleton className="h-8 w-24" />
						<Skeleton className="h-8 w-20" />
						<Skeleton className="h-8 w-28" />
					</div>
				</div>
				<Skeleton className="h-9 w-56" />
				<div className="overflow-hidden rounded-xl border bg-card shadow-xs">
					{Array.from({ length: 5 }).map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
						<div
							key={i}
							className="flex items-center gap-3 border-b px-4 py-3 last:border-0"
						>
							<Skeleton className="size-8 rounded-full" />
							<Skeleton className="h-3.5 w-48 max-w-[50%]" />
						</div>
					))}
				</div>
			</div>
		);
	}

	if (!group) return null;

	// Only show the trail when the group is nested; the layout breadcrumb covers the rest.
	const parentTrail = breadcrumbs.slice(0, -1);

	return (
		<div className="space-y-6">
			{/* Trail and header share one block: a negative margin on the trail
			    overlapped the header under Tailwind v4's space-y (margin-bottom). */}
			<div className="space-y-2.5">
				{parentTrail.length > 0 && (
					<nav
						aria-label={t("groups2.parents")}
						className="flex min-w-0 flex-wrap items-center gap-1 text-xs text-muted-foreground"
					>
						<Link
							to="/dashboard/groups"
							className="rounded-sm transition-colors hover:text-foreground"
						>
							{t("groups.title")}
						</Link>
						{parentTrail.map((crumb) => (
							<Fragment key={crumb.id}>
								<ChevronRight className="size-3 shrink-0" />
								<Link
									to="/dashboard/groups/$id"
									params={{ id: crumb.id }}
									className="max-w-[12rem] truncate rounded-sm transition-colors hover:text-foreground"
								>
									{crumb.name}
								</Link>
							</Fragment>
						))}
					</nav>
				)}

				<GroupDetails id={id} />
			</div>

			{childGroups.length > 0 && (
				<section className="rounded-xl border bg-card shadow-xs">
					<header className="flex items-center justify-between border-b px-4 py-3">
						<h2 className="text-sm font-semibold">{t("groups2.subgroups")}</h2>
						<span className="text-xs text-muted-foreground tabular">
							{childGroups.length}
						</span>
					</header>
					<ul className="divide-y">
						{childGroups.map((child) => (
							<li key={child.id}>
								<Link
									to="/dashboard/groups/$id"
									params={{ id: child.id }}
									className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none"
								>
									<span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground">
										{child.icon ? (
											<IconViewer icon={child.icon} size={16} />
										) : (
											<FolderKanban className="size-4" />
										)}
									</span>
									<span className="min-w-0 flex-1">
										<span className="block truncate text-sm font-medium">
											{child.name}
										</span>
										<span className="block text-xs text-muted-foreground tabular">
											{t("group.detail.channels.count", {
												count: String(child.channelCount ?? 0),
											})}
										</span>
									</span>
									<ChevronRight className="size-4 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}

			<Tabs defaultValue="channels" className="space-y-4">
				<TabsList>
					<TabsTrigger value="channels">
						<Users /> {t("group.detail.tab.channels")}
						<Badge variant="outline" className="ml-0.5 px-1 py-0 tabular">
							{group.channels?.length || 0}
						</Badge>
					</TabsTrigger>
					<TabsTrigger value="videos">
						<Play /> {t("group.detail.tab.videos")}
						<Badge variant="outline" className="ml-0.5 px-1 py-0 tabular">
							{videoCount}
						</Badge>
					</TabsTrigger>
				</TabsList>

				<TabsContent value="channels" className="mt-0">
					<ChannelsTable groupId={id} />
				</TabsContent>

				<TabsContent value="videos" className="mt-0">
					<GroupVideosList groupId={id} />
				</TabsContent>
			</Tabs>
		</div>
	);
}
