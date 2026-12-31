"use client";

import {
	AlignJustify,
	ExternalLink,
	LayoutGrid,
	List,
	Loader2,
	MoreHorizontal,
	SearchX,
	Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { YoutubeIcon } from "@/components/brand-icons";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import {
	formatCompactNumber,
	TableMessageRow,
	TableSearch,
	TableSkeletonRows,
} from "@/components/library-table-kit";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useDeleteChannelMutation } from "@/hooks/useQuery/useChannels";
import { type Channel, useGroup } from "@/hooks/useQuery/useGroups";
import { cn, getChannelUrl } from "@/lib/utils";

interface ChannelsTableProps {
	groupId: string;
}

const LIST_COLUMNS = ["", "hidden md:table-cell", "w-12"];

export function ChannelsTable({ groupId }: ChannelsTableProps) {
	const { t, language } = useLanguage();
	const { data: groupData, isLoading } = useGroup(groupId);
	const [searchTerm, setSearchTerm] = useState("");
	const [channels, setChannels] = useState<Channel[]>(
		groupData?.channels || [],
	);
	const [viewMode, setViewMode] = useState("grid"); // grid, list, compact
	const [sortOrder, setSortOrder] = useState("recent"); // Default sort by name ascending

	const { mutate: deleteChannel, isPending: isDeletingChannel } =
		useDeleteChannelMutation();

	useEffect(() => {
		if (groupData?.channels) {
			setChannels(groupData.channels);
		}
	}, [groupData?.channels]);

	const filteredAndSortedChannels = useMemo(() => {
		const filtered = channels.filter((channel) =>
			channel.name.toLowerCase().includes(searchTerm.toLowerCase()),
		);

		switch (sortOrder) {
			case "name-asc":
				filtered.sort((a, b) => a.name.localeCompare(b.name));
				break;
			case "name-desc":
				filtered.sort((a, b) => b.name.localeCompare(a.name));
				break;
			case "recent":
				filtered.sort(
					(a, b) =>
						new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
				);
				break;
			default:
				break;
		}
		return filtered;
	}, [channels, searchTerm, sortOrder]);

	// Load settings from localStorage on component mount
	useEffect(() => {
		const savedSettings = localStorage.getItem("groupSettings");
		if (savedSettings) {
			try {
				const settings = JSON.parse(savedSettings);
				setViewMode(settings.defaultView || "grid");
				setSortOrder(settings.sortOrder || "name-asc");
			} catch (error) {
				console.error("Error loading settings:", error);
			}
		}
	}, []);

	const handleRemoveChannel = (channelId: string) => {
		deleteChannel({ channelId });
	};

	const isEmpty = filteredAndSortedChannels.length === 0;
	const showSkeleton = isLoading && channels.length === 0;

	const emptyState = searchTerm ? (
		<EmptyState
			icon={SearchX}
			title={t("common.empty.search", { query: searchTerm })}
			description={t("common.empty.search.desc")}
		/>
	) : (
		<EmptyState
			icon={YoutubeIcon}
			title={t("channels.table.empty")}
			description={t("lib2.group.channels.empty.desc")}
		/>
	);

	const subscribers = (channel: Channel) =>
		channel.subscriberCount != null
			? t("lib2.subscribers", {
					count: formatCompactNumber(
						channel.subscriberCount,
						localeOf(language),
					),
				})
			: channel.url;

	const renderAvatar = (channel: Channel, className?: string) => (
		<Avatar className={cn("size-8 shrink-0 rounded-full border", className)}>
			<AvatarImage src={channel.thumbnail || "/placeholder.svg"} alt="" />
			<AvatarFallback className="bg-muted">
				<YoutubeIcon className="size-4 text-muted-foreground" />
			</AvatarFallback>
		</Avatar>
	);

	const renderMenu = (channel: Channel) => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label={t("channels.table.openmenu")}
				>
					<MoreHorizontal className="text-muted-foreground" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-48">
				<DropdownMenuItem asChild>
					<a
						href={getChannelUrl(channel.contentType, channel.url)}
						target="_blank"
						rel="noopener noreferrer"
					>
						<ExternalLink />
						{t("channels.table.visit")}
					</a>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					variant="destructive"
					onClick={() => handleRemoveChannel(channel.id)}
					disabled={isDeletingChannel}
				>
					{isDeletingChannel ? (
						<Loader2 className="animate-spin" />
					) : (
						<Trash2 />
					)}
					{t("channels.table.remove")}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);

	const renderTableView = () => (
		<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="pl-4">
							{t("channels.table.channel")}
						</TableHead>
						<TableHead className={`${LIST_COLUMNS[1]} text-right`}>
							{t("lib2.col.subscribers")}
						</TableHead>
						<TableHead className="w-12 pr-4">
							<span className="sr-only">{t("channels.table.actions")}</span>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{showSkeleton ? (
						<TableSkeletonRows columns={LIST_COLUMNS} />
					) : isEmpty ? (
						<TableMessageRow colSpan={3}>{emptyState}</TableMessageRow>
					) : (
						filteredAndSortedChannels.map((channel) => (
							<TableRow key={channel.id}>
								<TableCell className="pl-4">
									<div className="flex min-w-0 items-center gap-3">
										{renderAvatar(channel)}
										<div className="min-w-0">
											<p className="max-w-[14rem] truncate font-medium sm:max-w-md">
												{channel.name}
											</p>
											<p className="max-w-[14rem] truncate text-xs text-muted-foreground sm:max-w-md">
												{channel.url}
											</p>
										</div>
									</div>
								</TableCell>
								<TableCell
									className={`${LIST_COLUMNS[1]} text-right text-muted-foreground`}
								>
									{channel.subscriberCount != null
										? formatCompactNumber(
												channel.subscriberCount,
												localeOf(language),
											)
										: "—"}
								</TableCell>
								<TableCell className="pr-4 text-right">
									{renderMenu(channel)}
								</TableCell>
							</TableRow>
						))
					)}
				</TableBody>
			</Table>
		</section>
	);

	const renderGridView = () =>
		showSkeleton ? (
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{Array.from({ length: 6 }).map((_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeletons
					<div
						key={i}
						className="flex items-center gap-3 rounded-xl border bg-card p-3"
					>
						<Skeleton className="size-10 rounded-full" />
						<div className="flex-1 space-y-1.5">
							<Skeleton className="h-3.5 w-32" />
							<Skeleton className="h-3 w-20" />
						</div>
					</div>
				))}
			</div>
		) : isEmpty ? (
			<div className="rounded-xl border bg-card shadow-xs">{emptyState}</div>
		) : (
			<ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{filteredAndSortedChannels.map((channel) => (
					<li
						key={channel.id}
						className="group flex items-center gap-3 rounded-xl border bg-card p-3 shadow-xs transition-colors hover:border-foreground/15"
					>
						{renderAvatar(channel, "size-10")}
						<a
							href={getChannelUrl(channel.contentType, channel.url)}
							target="_blank"
							rel="noopener noreferrer"
							className="min-w-0 flex-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							<p className="truncate text-sm font-medium">{channel.name}</p>
							<p className="truncate text-xs text-muted-foreground tabular">
								{subscribers(channel)}
							</p>
						</a>
						{renderMenu(channel)}
					</li>
				))}
			</ul>
		);

	const renderCompactView = () => (
		<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
			{showSkeleton ? (
				<ul className="divide-y">
					{Array.from({ length: 6 }).map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeletons
						<li key={i} className="flex items-center gap-2.5 px-3 py-2">
							<Skeleton className="size-6 rounded-full" />
							<Skeleton className="h-3.5 w-40" />
						</li>
					))}
				</ul>
			) : isEmpty ? (
				emptyState
			) : (
				<ul className="divide-y">
					{filteredAndSortedChannels.map((channel) => (
						<li
							key={channel.id}
							className="flex items-center justify-between gap-2 px-3 py-1.5 transition-colors hover:bg-muted/40"
						>
							<div className="flex min-w-0 items-center gap-2.5">
								{renderAvatar(channel, "size-6")}
								<p className="truncate text-sm">{channel.name}</p>
							</div>
							<div className="flex shrink-0 items-center gap-0.5">
								<Button
									variant="ghost"
									size="icon-sm"
									className="size-7 text-muted-foreground"
									asChild
								>
									<a
										href={getChannelUrl(channel.contentType, channel.url)}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={t("channels.table.visit")}
									>
										<ExternalLink className="size-3.5" />
									</a>
								</Button>
								<Button
									variant="ghost"
									size="icon-sm"
									className="size-7 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
									onClick={() => handleRemoveChannel(channel.id)}
									disabled={isDeletingChannel}
									aria-label={t("channels.table.remove")}
								>
									{isDeletingChannel ? (
										<Loader2 className="size-3.5 animate-spin" />
									) : (
										<Trash2 className="size-3.5" />
									)}
								</Button>
							</div>
						</li>
					))}
				</ul>
			)}
		</section>
	);

	const views = [
		{ key: "grid", icon: LayoutGrid, label: t("channels.table.view.grid") },
		{ key: "list", icon: List, label: t("channels.table.view.list") },
		{
			key: "compact",
			icon: AlignJustify,
			label: t("channels.table.view.compact"),
		},
	];

	return (
		<div className="space-y-3">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
				<TableSearch
					value={searchTerm}
					onChange={setSearchTerm}
					placeholder={t("channels.table.search")}
				/>
				<div className="flex items-center gap-2">
					<Select value={sortOrder} onValueChange={setSortOrder}>
						<SelectTrigger className="h-8 w-full text-xs sm:w-[160px]">
							<SelectValue />
						</SelectTrigger>
						<SelectContent align="end">
							<SelectItem value="recent">
								{t("channels.table.sort.recent")}
							</SelectItem>
							<SelectItem value="name-asc">
								{t("channels.table.sort.nameaz")}
							</SelectItem>
							<SelectItem value="name-desc">
								{t("channels.table.sort.nameza")}
							</SelectItem>
						</SelectContent>
					</Select>
					<div
						role="group"
						aria-label={t("lib2.view")}
						className="flex shrink-0 items-center gap-0.5 rounded-md border bg-card p-0.5 shadow-xs"
					>
						{views.map((v) => (
							<button
								key={v.key}
								type="button"
								aria-pressed={viewMode === v.key}
								aria-label={v.label}
								title={v.label}
								onClick={() => setViewMode(v.key)}
								className={cn(
									"grid size-7 place-items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									viewMode === v.key && "bg-accent text-foreground",
								)}
							>
								<v.icon className="size-4" />
							</button>
						))}
					</div>
				</div>
			</div>

			{viewMode === "list" && renderTableView()}
			{viewMode === "grid" && renderGridView()}
			{viewMode === "compact" && renderCompactView()}
		</div>
	);
}
