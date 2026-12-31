"use client";

import { Link } from "@tanstack/react-router";
import {
	ExternalLink,
	FolderKanban,
	Loader2,
	MoreHorizontal,
	SearchX,
	Settings,
	Trash2,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { toast } from "sonner";
import { YoutubeIcon } from "@/components/brand-icons";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import {
	formatCompactNumber,
	TableAdRow,
	TableMessageRow,
	TablePaginationFooter,
	TableSearch,
	TableSection,
	TableSkeletonRows,
} from "@/components/library-table-kit";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { GenericCombobox } from "@/components/ui/combobox";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	useAllChannels,
	useDeleteChannelMutation,
	useUpdateChannel,
} from "@/hooks/useQuery/useChannels";
import { useGroups } from "@/hooks/useQuery/useGroups";
import { useCheckGoogleSession } from "@/hooks/useQuery/useSocialLogin";
import { IconViewer } from "./icon-picker";

const COLUMNS = ["", "hidden sm:table-cell", "hidden md:table-cell", "w-12"];

export function AllChannelsTable() {
	const { t, language } = useLanguage();
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(25);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [adIndices, setAdIndices] = useState<number[]>([]);
	// Fetch all groups
	const { data: groupsData } = useGroups({ limit: 100 });
	const { mutate: updateChannel } = useUpdateChannel();
	const { mutate: deleteChannel, isPending: isDeletingChannel } =
		useDeleteChannelMutation();
	// Fetch channels with pagination
	const { data, isLoading, error } = useAllChannels({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});

	// Check Google session status
	const { data: googleSession } = useCheckGoogleSession();

	// Show toast if no channels and Google not connected
	useEffect(() => {
		if (
			!isLoading &&
			(!data?.data || data.data.length === 0) &&
			googleSession &&
			!googleSession.connected
		) {
			toast.info(t("all.channels.notfound"), {
				description: (
					<span>
						{t("all.channels.syncDescription")}{" "}
						<Link
							to="/dashboard/settings/account"
							className="font-medium underline underline-offset-4"
							onClick={(e) => e.stopPropagation()}
						>
							{t("all.channels.sync.link")}
						</Link>
					</span>
				),
				duration: 10000,
			});
		}
	}, [data, isLoading, googleSession]);

	// Handle delete channel
	const handleDeleteChannel = (channelId: string) => {
		deleteChannel({ channelId });
	};

	// Debounce search term
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearchTerm(searchTerm);
			setCurrentPage(1);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	useEffect(() => {
		if (data?.data && data.data.length > 0) {
			const maxAds = Math.min(4, data.data.length);
			const count = Math.floor(Math.random() * maxAds) + 1;
			const indices = new Set<number>();
			while (indices.size < count) {
				indices.add(Math.floor(Math.random() * data.data.length));
			}
			setAdIndices(Array.from(indices));
		}
	}, [data?.data]);

	const handleAssignGroup = (
		channelId: string,
		groupId: string,
		name: string,
		thumbnail: string | undefined,
		url: string | undefined,
	) => {
		updateChannel({
			id: channelId,
			data: {
				id: channelId,
				groupId,
				name,
				thumbnail,
				url,
				contentType: "youtube",
			},
		});
	};

	const groupOptions =
		groupsData?.data.map((group) => ({
			value: group.id,
			label: group.name,
			icon: group.icon,
		})) || [];

	const channels = data?.data ?? [];

	return (
		<div className="space-y-3">
			{error && (
				<div
					role="alert"
					className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
				>
					{t("all.channels.error", { message: error.message })}
				</div>
			)}

			<TableSection
				toolbar={
					<TableSearch
						value={searchTerm}
						onChange={setSearchTerm}
						placeholder={t("all.channels.search")}
					/>
				}
				footer={
					channels.length > 0 && data ? (
						<TablePaginationFooter
							page={currentPage}
							pageSize={itemsPerPage}
							total={data.pagination.total}
							onPageChange={setCurrentPage}
							onPageSizeChange={(size) => {
								setItemsPerPage(size);
								setCurrentPage(1); // Reset to first page when changing items per page
							}}
						/>
					) : null
				}
			>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="pl-4">
								{t("all.channels.channel")}
							</TableHead>
							<TableHead className={COLUMNS[1]}>
								{t("all.channels.group")}
							</TableHead>
							<TableHead className={`${COLUMNS[2]} text-right`}>
								{t("lib2.col.subscribers")}
							</TableHead>
							<TableHead className="w-12 pr-4">
								<span className="sr-only">{t("all.channels.actions")}</span>
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableSkeletonRows columns={COLUMNS} />
						) : channels.length === 0 ? (
							<TableMessageRow colSpan={4}>
								{debouncedSearchTerm ? (
									<EmptyState
										icon={SearchX}
										title={t("common.empty.search", {
											query: debouncedSearchTerm,
										})}
										description={t("common.empty.search.desc")}
									/>
								) : (
									<EmptyState
										icon={YoutubeIcon}
										title={t("all.channels.empty")}
										description={t("lib2.channels.empty.desc")}
										action={
											<Button size="sm" variant="outline" asChild>
												<Link to="/dashboard/settings/account">
													<Settings /> {t("all.channels.sync.link")}
												</Link>
											</Button>
										}
									/>
								)}
							</TableMessageRow>
						) : (
							channels.map((channel, idx) => (
								<Fragment key={channel.id}>
									{adIndices.includes(idx) && <TableAdRow colSpan={4} />}
									<TableRow>
										<TableCell className="pl-4">
											<div className="flex min-w-0 items-center gap-3">
												<Avatar className="size-8 shrink-0 rounded-full border">
													<AvatarImage
														src={channel.thumbnail || "/placeholder.svg"}
														alt=""
													/>
													<AvatarFallback className="bg-muted">
														<YoutubeIcon className="size-4 text-muted-foreground" />
													</AvatarFallback>
												</Avatar>
												<div className="min-w-0">
													<p className="max-w-[14rem] truncate font-medium sm:max-w-xs">
														{channel.name}
													</p>
													<p className="max-w-[14rem] truncate text-xs text-muted-foreground sm:max-w-xs">
														<span className="sm:hidden">
															{channel.groupName
																? `${channel.groupName} · `
																: ""}
														</span>
														{channel.url}
													</p>
												</div>
											</div>
										</TableCell>
										<TableCell className={COLUMNS[1]}>
											{channel.groupId ? (
												<Link
													to="/dashboard/groups/$id"
													params={{ id: channel.groupId }}
													className="inline-flex max-w-[12rem] items-center gap-2 rounded-md text-sm hover:underline hover:underline-offset-4"
												>
													{channel.groupIcon ? (
														<IconViewer icon={channel.groupIcon} size={16} />
													) : (
														<FolderKanban className="size-4 text-muted-foreground" />
													)}
													<span className="truncate">{channel.groupName}</span>
												</Link>
											) : (
												<GenericCombobox
													data={groupOptions}
													value={channel.groupId || ""}
													onValueChange={(value) =>
														handleAssignGroup(
															channel.id,
															value,
															channel.name,
															channel.thumbnail,
															channel.url,
														)
													}
													placeholder={t("all.channels.assign")}
													renderItem={(item) => (
														<div className="flex items-center gap-2">
															{item.icon && (
																<IconViewer icon={item.icon} size={16} />
															)}
															<span className="truncate">{item.label}</span>
														</div>
													)}
												/>
											)}
										</TableCell>
										<TableCell
											className={`${COLUMNS[2]} text-right text-muted-foreground`}
										>
											{channel.subscriberCount != null
												? formatCompactNumber(
														channel.subscriberCount,
														localeOf(language),
													)
												: "—"}
										</TableCell>
										<TableCell className="pr-4 text-right">
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button
														variant="ghost"
														size="icon-sm"
														aria-label={t("all.channels.openmenu")}
													>
														<MoreHorizontal className="text-muted-foreground" />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end" className="w-48">
													<DropdownMenuItem asChild>
														<a
															href={`https://youtube.com/channel/${channel.url?.trim().replace("@", "")}`}
															target="_blank"
															rel="noopener noreferrer"
														>
															<ExternalLink />
															{t("all.channels.visit")}
														</a>
													</DropdownMenuItem>
													<DropdownMenuItem asChild>
														<Link
															to="/dashboard/channels/change-group/$id"
															params={{ id: channel.id }}
														>
															<FolderKanban />
															{t("all.channels.changegroup")}
														</Link>
													</DropdownMenuItem>
													<DropdownMenuSeparator />
													<DropdownMenuItem
														onClick={() => handleDeleteChannel(channel.id)}
														variant="destructive"
														disabled={isDeletingChannel}
													>
														{isDeletingChannel ? (
															<Loader2 className="animate-spin" />
														) : (
															<Trash2 />
														)}
														{t("all.channels.delete")}
													</DropdownMenuItem>
												</DropdownMenuContent>
											</DropdownMenu>
										</TableCell>
									</TableRow>
								</Fragment>
							))
						)}
					</TableBody>
				</Table>
			</TableSection>
		</div>
	);
}
