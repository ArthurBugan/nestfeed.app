"use client";

import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowLeft, FolderKanban, Loader2, SearchX } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { EmptyState } from "@/components/empty-state";
import { IconViewer } from "@/components/icon-picker";
import { useLanguage } from "@/components/language-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { useChannel, useUpdateChannel } from "@/hooks/useQuery/useChannels";
import { useGroups } from "@/hooks/useQuery/useGroups";
import { cn } from "@/lib/utils";

/**
 * Shared "move to another group" screen for channels and animes (both are
 * stored as channels; only the return route and fallback icon differ).
 */
export function ChangeGroupForm({
	id,
	backTo,
	fallbackIcon: FallbackIcon,
}: {
	id: string;
	backTo: "/dashboard/channels" | "/dashboard/animes";
	fallbackIcon: React.ElementType;
}) {
	const { t } = useLanguage();
	const navigate = useNavigate();
	const router = useRouter();

	const [isSaving, setIsSaving] = useState(false);
	const [selectedGroup, setSelectedGroup] = useState("");

	const { data: channel, isLoading: isChannelLoading } = useChannel(id);
	const patchChannel = useUpdateChannel();
	const { data: groups, isLoading: isGroupsLoading } = useGroups();

	useEffect(() => {
		if (channel) {
			setSelectedGroup(channel.groupId || "");
		}
	}, [channel]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSaving(true);
		try {
			if (channel && selectedGroup !== channel.groupId) {
				await patchChannel.mutateAsync({
					id: channel.id,
					data: { id: channel.id, groupId: selectedGroup },
				});
			}
			navigate({ to: backTo });
		} finally {
			setIsSaving(false);
		}
	};

	const header = (
		<DashboardHeader
			title={t("lib2.changegroup.title")}
			description={t("lib2.changegroup.desc")}
			actions={
				<Button variant="outline" size="sm" asChild>
					<Link to={backTo}>
						<ArrowLeft /> {t("lib2.back")}
					</Link>
				</Button>
			}
		/>
	);

	if (isChannelLoading || isGroupsLoading) {
		return (
			<div className="space-y-6">
				{header}
				<div className="mx-auto max-w-2xl space-y-3 rounded-xl border bg-card p-4 shadow-xs">
					<div className="flex items-center gap-3">
						<Skeleton className="size-10 rounded-full" />
						<div className="space-y-1.5">
							<Skeleton className="h-4 w-40" />
							<Skeleton className="h-3 w-28" />
						</div>
					</div>
					{Array.from({ length: 4 }).map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeletons
						<Skeleton key={i} className="h-12 w-full rounded-lg" />
					))}
				</div>
			</div>
		);
	}

	if (!channel || !groups) {
		return (
			<div className="space-y-6">
				{header}
				<div className="rounded-xl border bg-card shadow-xs">
					<EmptyState icon={SearchX} title={t("lib2.changegroup.notfound")} />
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			{header}

			<form
				onSubmit={handleSubmit}
				className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-card shadow-xs"
			>
				<div className="flex items-center gap-3 border-b px-4 py-3">
					<Avatar className="size-10 shrink-0 rounded-full border">
						<AvatarImage src={channel.thumbnail || "/placeholder.svg"} alt="" />
						<AvatarFallback className="bg-muted">
							<FallbackIcon className="size-4 text-muted-foreground" />
						</AvatarFallback>
					</Avatar>
					<div className="min-w-0">
						<p className="truncate text-sm font-semibold">{channel.name}</p>
						<p className="truncate text-xs text-muted-foreground">
							{channel.groupName
								? t("lib2.changegroup.currently", { group: channel.groupName })
								: channel.url}
						</p>
					</div>
				</div>

				<fieldset className="p-2">
					<legend className="px-2 pb-1 pt-2 text-xs font-medium text-muted-foreground">
						{t("lib2.changegroup.select")}
					</legend>
					{groups.data.length === 0 ? (
						<EmptyState
							icon={FolderKanban}
							title={t("sharelinks.nogroups")}
							className="py-8"
						/>
					) : (
						<RadioGroup
							value={selectedGroup}
							onValueChange={setSelectedGroup}
							className="gap-0.5"
						>
							{groups.data.map((group) => (
								<label
									key={group.id}
									htmlFor={`group-${group.id}`}
									className={cn(
										"flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-accent/50",
										selectedGroup === group.id && "bg-accent/60",
									)}
								>
									<RadioGroupItem value={group.id} id={`group-${group.id}`} />
									<span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground">
										{group.icon ? (
											<IconViewer icon={group.icon} size={16} />
										) : (
											<FolderKanban className="size-4" />
										)}
									</span>
									<span className="min-w-0 flex-1">
										<span className="block truncate text-sm font-medium">
											{group.name}
										</span>
										{group.category && (
											<span className="block truncate text-xs text-muted-foreground">
												{group.category}
											</span>
										)}
									</span>
								</label>
							))}
						</RadioGroup>
					)}
				</fieldset>

				<div className="flex flex-col-reverse gap-2 border-t bg-muted/20 px-4 py-3 sm:flex-row sm:justify-end">
					<Button
						variant="ghost"
						size="sm"
						type="button"
						onClick={() => router.history.back()}
					>
						{t("lib2.cancel")}
					</Button>
					<Button
						type="submit"
						size="sm"
						disabled={isSaving || selectedGroup === channel.groupId}
					>
						{isSaving && <Loader2 className="animate-spin" />}
						{isSaving ? t("lib2.saving") : t("lib2.save")}
					</Button>
				</div>
			</form>
		</div>
	);
}
