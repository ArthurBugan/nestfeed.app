import { Link } from "@tanstack/react-router";
import { Library, Pencil, Plus, Share2 } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { groupCategoryLabel } from "@/components/group-form";
import { IconViewer } from "@/components/icon-picker";
import { localeOf, useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGroup } from "@/hooks/useQuery/useGroups";

interface GroupDetailsProps {
	id: string;
}

/** Page header for a single group: title, meta line and primary actions. */
export function GroupDetails({ id }: GroupDetailsProps) {
	const { data: group } = useGroup(id);
	const { t, language } = useLanguage();

	if (!group) {
		return null;
	}

	const createdAt = group.createdAt
		? new Date(group.createdAt).toLocaleDateString(localeOf(language), {
				year: "numeric",
				month: "short",
				day: "numeric",
			})
		: null;

	return (
		<div className="space-y-3">
			<DashboardHeader
				title={
					<span className="flex min-w-0 items-center gap-3">
						<span className="grid size-9 shrink-0 place-items-center rounded-lg border bg-card text-muted-foreground shadow-xs">
							<IconViewer icon={group.icon || "FolderKanban"} size={18} />
						</span>
						<span className="truncate">{group.name}</span>
					</span>
				}
				description={group.description || undefined}
				actions={
					<>
						<Button variant="outline" size="sm" asChild>
							<Link to={"/dashboard/groups/$id/edit"} params={{ id: group.id }}>
								<Pencil />
								{t("group.details.edit")}
							</Link>
						</Button>
						<Button variant="outline" size="sm" asChild>
							<Link to={`/dashboard/groups/$id/share`} params={{ id: group.id }}>
								<Share2 />
								{t("group.details.share")}
							</Link>
						</Button>
						<Button size="sm" data-tour="add-channel-btn" asChild>
							<Link
								to={"/dashboard/groups/$id/add-channel"}
								params={{ id: group.id }}
							>
								<Plus />
								{t("group.details.addchannel")}
							</Link>
						</Button>
					</>
				}
			/>

			<div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
				{group.category && (
					<Badge variant="secondary">
						{groupCategoryLabel(t, group.category)}
					</Badge>
				)}
				{group.enableGroupshelf && (
					<Badge variant="outline">
						<Library />
						{t("group.details.shelf")}
					</Badge>
				)}
				<span className="tabular">
					{t("group.detail.channels.count", {
						count: String(group.channelCount ?? 0),
					})}
				</span>
				{createdAt && (
					<>
						<span aria-hidden="true">·</span>
						<span>
							{t("group.details.created")} {createdAt}
						</span>
					</>
				)}
			</div>
		</div>
	);
}
