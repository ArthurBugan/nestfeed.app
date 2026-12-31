"use client";

import { Link } from "@tanstack/react-router";
import { ChevronRight, FolderKanban, Plus } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { groupCategoryLabel } from "@/components/group-form";
import { IconViewer } from "@/components/icon-picker";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGroups } from "@/hooks/useQuery/useGroups";

export function GroupList({ onCreateGroup }: { onCreateGroup: () => void }) {
	const { data: groupsData, isLoading } = useGroups({ limit: 6 });
	const { t } = useLanguage();
	const groups = groupsData?.data || [];

	if (isLoading) {
		return (
			<ul className="divide-y">
				{Array.from({ length: 4 }).map((_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
					<li key={i} className="flex items-center gap-3 px-4 py-3">
						<Skeleton className="size-8 rounded-md" />
						<div className="flex-1 space-y-1.5">
							<Skeleton className="h-3.5 w-40" />
							<Skeleton className="h-3 w-20" />
						</div>
					</li>
				))}
			</ul>
		);
	}

	if (groups.length === 0) {
		return (
			<EmptyState
				icon={FolderKanban}
				title={t("group.list.empty.title")}
				description={t("group.list.empty.desc")}
				action={
					<Button size="sm" onClick={onCreateGroup}>
						<Plus /> {t("group.list.create")}
					</Button>
				}
			/>
		);
	}

	return (
		<ul className="divide-y">
			{groups.slice(0, 6).map((group) => (
				<li key={group.id}>
					<Link
						to="/dashboard/groups/$id"
						params={{ id: group.id }}
						className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none"
					>
						<span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground">
							{group.icon ? (
								<IconViewer icon={group.icon} size={16} />
							) : (
								<FolderKanban className="size-4" />
							)}
						</span>
						<span className="min-w-0 flex-1">
							<span className="block truncate text-sm font-medium">{group.name}</span>
							<span className="block truncate text-xs text-muted-foreground">
								{t("group.list.channels", { count: String(group.channelCount || 0) })}
								{group.category
									? ` · ${groupCategoryLabel(t, group.category)}`
									: ""}
							</span>
						</span>
						<ChevronRight className="size-4 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
					</Link>
				</li>
			))}
		</ul>
	);
}
