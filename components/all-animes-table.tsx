"use client";

import { Link } from "@tanstack/react-router";
import {
	ExternalLink,
	FolderKanban,
	Loader2,
	MoreHorizontal,
	SearchX,
	Trash2,
	Tv,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { useLanguage } from "@/components/language-provider";
import {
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
import { useAllAnimes } from "@/hooks/useQuery/useAnimes";
import {
	useDeleteChannelMutation,
	useUpdateChannel,
} from "@/hooks/useQuery/useChannels";
import { useGroups } from "@/hooks/useQuery/useGroups";
import { IconViewer } from "./icon-picker";

const COLUMNS = ["", "hidden sm:table-cell", "w-12"];

export function AllAnimesTable() {
	const { t } = useLanguage();
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(25);
	const [searchTerm, setSearchTerm] = useState("");

	const { mutate: updateChannel } = useUpdateChannel();
	const { mutate: deleteAnime, isPending: isDeletingAnime } =
		useDeleteChannelMutation();
	const { data: groupsData } = useGroups({ limit: 100 });
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [adIndices, setAdIndices] = useState<number[]>([]);

	// Fetch animes with pagination
	const {
		data: animesData,
		isLoading,
		error,
	} = useAllAnimes({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});

	const data = animesData?.data;
	const animes = data ?? [];
	const pagination = animesData?.pagination;

	// Handle delete anime
	const handleDeleteAnime = (animeId: string) => {
		deleteAnime({ channelId: animeId });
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
		if (data && data.length > 0) {
			const maxAds = Math.min(4, data.length);
			const count = Math.floor(Math.random() * maxAds) + 1;
			const indices = new Set<number>();
			while (indices.size < count) {
				indices.add(Math.floor(Math.random() * data.length));
			}
			setAdIndices(Array.from(indices));
		}
	}, [data]);

	const handleAssignGroup = (
		animeId: string,
		groupId: string,
		name: string,
		thumbnail: string | undefined,
		url: string | undefined,
	) => {
		updateChannel({
			id: animeId,
			data: {
				id: animeId,
				groupId,
				name,
				thumbnail,
				url,
				contentType: "anime",
			},
		});
	};

	const groupOptions =
		groupsData?.data.map((group) => ({
			value: group.id,
			label: group.name,
			icon: group.icon,
		})) || [];

	return (
		<div className="space-y-3">
			{error && (
				<div
					role="alert"
					className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
				>
					{t("all.animes.error", { message: error.message })}
				</div>
			)}

			<TableSection
				toolbar={
					<TableSearch
						value={searchTerm}
						onChange={setSearchTerm}
						placeholder={t("all.animes.search")}
					/>
				}
				footer={
					animes.length > 0 ? (
						<TablePaginationFooter
							page={currentPage}
							pageSize={itemsPerPage}
							total={pagination?.total || 0}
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
							<TableHead className="pl-4">{t("all.animes.channel")}</TableHead>
							<TableHead className={COLUMNS[1]}>
								{t("all.animes.group")}
							</TableHead>
							<TableHead className="w-12 pr-4">
								<span className="sr-only">{t("all.animes.actions")}</span>
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableSkeletonRows columns={COLUMNS} avatar="rounded-md" />
						) : animes.length === 0 ? (
							<TableMessageRow colSpan={3}>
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
										icon={Tv}
										title={t("all.animes.empty")}
										description={t("lib2.animes.empty.desc")}
									/>
								)}
							</TableMessageRow>
						) : (
							animes.map((anime, idx) => (
								<Fragment key={anime.id}>
									{adIndices.includes(idx) && <TableAdRow colSpan={3} />}
									<TableRow>
										<TableCell className="pl-4">
											<div className="flex min-w-0 items-center gap-3">
												<Avatar className="size-8 shrink-0 rounded-md border">
													<AvatarImage
														src={anime.thumbnail || "/placeholder.svg"}
														alt=""
														className="object-cover"
													/>
													<AvatarFallback className="rounded-md bg-muted">
														<Tv className="size-4 text-muted-foreground" />
													</AvatarFallback>
												</Avatar>
												<div className="min-w-0">
													<p className="max-w-[14rem] truncate font-medium sm:max-w-sm">
														{anime.name}
													</p>
													<p className="max-w-[14rem] truncate text-xs text-muted-foreground sm:max-w-sm">
														<span className="sm:hidden">
															{anime.groupName ? `${anime.groupName} · ` : ""}
														</span>
														crunchyroll.com
													</p>
												</div>
											</div>
										</TableCell>
										<TableCell className={COLUMNS[1]}>
											{anime.groupId ? (
												<Link
													to="/dashboard/groups/$id"
													params={{ id: anime.groupId }}
													className="inline-flex max-w-[12rem] items-center gap-2 text-sm hover:underline hover:underline-offset-4"
												>
													{anime.groupIcon ? (
														<IconViewer icon={anime.groupIcon} size={16} />
													) : (
														<FolderKanban className="size-4 text-muted-foreground" />
													)}
													<span className="truncate">{anime.groupName}</span>
												</Link>
											) : (
												<GenericCombobox
													data={groupOptions}
													value={anime.groupId || ""}
													onValueChange={(value) =>
														handleAssignGroup(
															anime.id,
															value,
															anime.name,
															anime.thumbnail ?? "",
															anime.id,
														)
													}
													placeholder={t("all.animes.assign")}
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
										<TableCell className="pr-4 text-right">
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button
														variant="ghost"
														size="icon-sm"
														aria-label={t("all.animes.openmenu")}
													>
														<MoreHorizontal className="text-muted-foreground" />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end" className="w-48">
													<DropdownMenuItem asChild>
														<a
															href={`https://crunchyroll.com/series/${anime.id}`}
															target="_blank"
															rel="noopener noreferrer"
														>
															<ExternalLink />
															{t("all.animes.visit")}
														</a>
													</DropdownMenuItem>
													<DropdownMenuItem asChild>
														<Link
															to="/dashboard/animes/change-group/$id"
															params={{ id: anime.id }}
														>
															<FolderKanban />
															{t("all.animes.changegroup")}
														</Link>
													</DropdownMenuItem>
													<DropdownMenuSeparator />
													<DropdownMenuItem
														onClick={() => handleDeleteAnime(anime.id)}
														variant="destructive"
														disabled={isDeletingAnime}
													>
														{isDeletingAnime ? (
															<Loader2 className="animate-spin" />
														) : (
															<Trash2 />
														)}
														{t("all.animes.delete")}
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
