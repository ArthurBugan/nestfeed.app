"use client";

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
	ArrowLeft,
	ArrowRight,
	Check,
	Link2,
	Loader2,
	Plus,
	Search,
	X,
} from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { YoutubeIcon } from "@/components/brand-icons";
import { DashboardHeader } from "@/components/dashboard-header";
import { EmptyState } from "@/components/empty-state";
import { useLanguage } from "@/components/language-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UpgradePlanModal } from "@/components/upgrade-plan-modal";
import {
	type Anime,
	getAnimes,
	useAllAnimes,
	useInfiniteAnimes,
} from "@/hooks/useQuery/useAnimes";
import {
	type Channel,
	getChannels,
	useChannels,
	useFetchChannelFromUrl,
	useUpdateChannelsBatch,
} from "@/hooks/useQuery/useChannels";
import { useGroup } from "@/hooks/useQuery/useGroups";
import { useUser } from "@/hooks/useQuery/useUser";
import { getChannelUrl } from "@/lib/utils";

type SelectableChannel = Channel | Anime;

function ChannelAvatar({ channel }: { channel: SelectableChannel }) {
	return (
		<Avatar className="size-9 border">
			<AvatarImage src={channel.thumbnail || "/placeholder.svg"} alt="" />
			<AvatarFallback>
				<YoutubeIcon className="size-4 text-muted-foreground" />
			</AvatarFallback>
		</Avatar>
	);
}

function ChannelMeta({ channel }: { channel: SelectableChannel }) {
	return (
		<div className="min-w-0 flex-1">
			<p className="truncate text-sm font-medium">{channel.name}</p>
			<p className="truncate text-xs text-muted-foreground">
				{getChannelUrl(channel.contentType, channel.url)}
			</p>
		</div>
	);
}

function ListSkeleton() {
	return (
		<ul className="divide-y" aria-busy="true">
			{Array.from({ length: 6 }).map((_, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
				<li key={i} className="flex items-center gap-3 px-4 py-3">
					<Skeleton className="size-9 rounded-full" />
					<div className="flex-1 space-y-1.5">
						<Skeleton className="h-3.5 w-40 max-w-[60%]" />
						<Skeleton className="h-3 w-28 max-w-[40%]" />
					</div>
					<Skeleton className="h-8 w-16" />
				</li>
			))}
		</ul>
	);
}

export const Route = createFileRoute("/_app/dashboard/groups/$id/add-channel/")(
	{
		component: AddChannelPage,
	},
);

function AddChannelPage() {
	const router = useNavigate();
	const { id } = Route.useParams();
	const { data: groupData } = useGroup(id);
	const { data: user } = useUser();
	const { t } = useLanguage();
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
	const [step, setStep] = useState<"select" | "review">("select");

	const {
		data: channelsData,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
	} = useChannels({ groupId: id });

	const {
		data: animesData,
		fetchNextPage: fetchNextPageAnimes,
		hasNextPage: hasNextPageAnimes,
		isFetchingNextPage: isFetchingNextPageAnimes,
	} = useInfiniteAnimes({ groupId: id });

	const { data: allAnimesData } = useAllAnimes({
		page: 1,
		limit: 25,
	});

	const channels = useMemo(
		() => channelsData?.pages.flatMap((page) => page.data) || [],
		[channelsData],
	);

	const animes = useMemo(
		() => animesData?.pages.flatMap((page) => page.data) || [],
		[animesData],
	);

	const [activeTab, setActiveTab] = useState("search");
	const [searchQuery, setSearchQuery] = useState("");
	const [urlInput, setUrlInput] = useState("");
	const [isFetchingUrl, setIsFetchingUrl] = useState(false);
	const [fetchError, setFetchError] = useState("");
	const [isSearching, setIsSearching] = useState(false);
	const [searchResults, setSearchResults] = useState<any[]>([]);
	const [animeResults, setAnimeResults] = useState<any[]>([]);

	const items = searchResults.length > 0 ? searchResults : channels;
	const animeItems =
		animeResults.length > 0 ? animeResults : allAnimesData?.data || [];

	const [selectedChannels, setSelectedChannels] = useState<(Channel | Anime)[]>(
		[],
	);
	const [initialChannelsCount, setInitialChannelsCount] = useState(0);
	const [showDiscardDialog, setShowDiscardDialog] = useState(false);
	const { mutateAsync: updateChannelsBatchMutation, isPending: isUpdating } =
		useUpdateChannelsBatch();
	const { mutateAsync: fetchChannelFromUrl } = useFetchChannelFromUrl();
	const groupName = groupData?.name || "";
	useEffect(() => {
		if (!isLoading && groupData?.channels) {
			setSelectedChannels(
				groupData.channels.map((c) => ({
					id: (c.url?.trim() || "").replace("@", "") || "",
					name: c.name,
					channelId: c.channelId,
					thumbnail: c.thumbnail,
					url: c.url,
					groupId: id,
					contentType: c.contentType,
					newContent: false,
				})),
			);
			setInitialChannelsCount(groupData.channels.length);
		}
	}, [groupData, isLoading, id]);

	const handleSearch = async (e?: React.FormEvent) => {
		e?.preventDefault();
		setIsSearching(true);

		if (activeTab === "anime") {
			try {
				const params: { groupId: string; search?: string } = { groupId: id };
				if (searchQuery.trim()) {
					params.search = searchQuery;
				}
				const response = await getAnimes(params);
				setAnimeResults(response.data || []);
			} catch (error) {
				console.error("Error searching animes:", error);
			} finally {
				setIsSearching(false);
			}
			return;
		} else {
			try {
				const params: { groupId: string; search?: string } = { groupId: id };
				if (searchQuery.trim()) {
					params.search = searchQuery;
				}
				const response = await getChannels(params);
				setSearchResults(response.data);
			} catch (error) {
				console.error("Error searching channels:", error);
			} finally {
				setIsSearching(false);
			}
		}
	};

	const handleAddChannel = (channel: Channel | Anime) => {
		setSelectedChannels((prev) => [...prev, channel]);
	};

	const handleRemoveChannel = (channelId: string) => {
		setSelectedChannels((prev) => prev.filter((c) => c.id !== channelId));
	};

	const handleFetchUrl = async (e?: React.FormEvent) => {
		e?.preventDefault();
		if (!urlInput.trim()) return;

		setIsFetchingUrl(true);
		setFetchError("");

		try {
			const response = await fetchChannelFromUrl(urlInput.trim());

			const channelData = {
				id: response.id,
				name: response.name,
				thumbnail: response.thumbnail,
				channelId: response.id,
				url: urlInput.trim(),
				groupId: id,
				contentType: response.contentType ?? ("youtube" as const),
				newContent: false,
			};

			setSelectedChannels((prev) => [...prev, channelData]);
			setUrlInput("");
			toast.success(t("groups2.add.url.success"));
		} catch (_error) {
			setFetchError(t("groups2.add.url.error"));
		} finally {
			setIsFetchingUrl(false);
		}
	};

	const handleSaveChannels = async () => {
		const channelsToUpdate = selectedChannels.map((channel) => {
			const url = channel.url;

			return {
				id: (url?.trim() || "").replace("@", "") || "",
				name: channel.name,
				thumbnail: channel.thumbnail,
				groupId: id,
				contentType: channel.contentType ?? "youtube",
				url: url || "",
				newContent: false,
			};
		});

		await updateChannelsBatchMutation({ channels: channelsToUpdate });

		router({ to: "/dashboard/groups/$id", params: { id: id } });
	};

	const isSelected = (channelId: string) =>
		selectedChannels.some((c) => c.id === channelId);

	const hasUnsavedChanges = selectedChannels.length !== initialChannelsCount;
	const goBackToGroup = () =>
		router({ to: "/dashboard/groups/$id", params: { id: id } });

	const backButton = hasUnsavedChanges ? (
		<Dialog open={showDiscardDialog} onOpenChange={setShowDiscardDialog}>
			<DialogTrigger asChild>
				<Button variant="outline" size="sm">
					<ArrowLeft />
					{t("back_to_group")}
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{t("groups2.add.discard.title")}</DialogTitle>
					<DialogDescription>
						{t("groups2.add.discard.desc", {
							count: String(selectedChannels.length),
						})}
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button variant="outline" onClick={() => setShowDiscardDialog(false)}>
						{t("group.form.cancel")}
					</Button>
					<Button
						variant="destructive"
						onClick={() => {
							setShowDiscardDialog(false);
							goBackToGroup();
						}}
					>
						{t("groups2.add.discard.confirm")}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	) : (
		<Button variant="outline" size="sm" asChild>
			<Link to="..">
				<ArrowLeft />
				{t("back_to_group")}
			</Link>
		</Button>
	);

	const renderSelectableRow = (channel: SelectableChannel) => {
		const selected = isSelected(channel.id);
		return (
			<li
				key={channel.name + channel.id}
				className="flex items-center gap-3 px-4 py-3"
			>
				<ChannelAvatar channel={channel} />
				<ChannelMeta channel={channel} />
				<Button
					size="sm"
					variant={selected ? "ghost" : "outline"}
					className={selected ? "text-primary" : undefined}
					onClick={() => handleAddChannel(channel)}
					disabled={selected}
					data-tour="channel-add-btn"
				>
					{selected ? <Check /> : <Plus />}
					{selected ? t("channels.add.added") : t("channels.add.add")}
				</Button>
			</li>
		);
	};

	const searchForm = (opts: {
		placeholder: string;
		onClear: () => void;
		dataTour?: string;
	}) => (
		<form onSubmit={handleSearch} className="flex gap-2">
			<div className="relative min-w-0 flex-1">
				<Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
				<Input
					placeholder={opts.placeholder}
					aria-label={opts.placeholder}
					data-tour={opts.dataTour}
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="pr-8 pl-8"
				/>
				{searchQuery && (
					<button
						type="button"
						onClick={opts.onClear}
						aria-label={t("groups2.search.clear")}
						className="absolute top-1/2 right-1.5 grid size-6 -translate-y-1/2 place-items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
					>
						<X className="size-3.5" />
					</button>
				)}
			</div>
			<Button
				type="submit"
				variant="secondary"
				disabled={isSearching || !searchQuery.trim()}
			>
				{isSearching ? <Loader2 className="animate-spin" /> : <Search />}
				<span className="hidden sm:inline">{t("channels.add.search")}</span>
			</Button>
		</form>
	);

	const renderResults = () => {
		if (activeTab === "url") {
			return (
				<EmptyState
					icon={Link2}
					title={t("groups2.add.url.title")}
					description={t("groups2.add.url.hint")}
				/>
			);
		}
		const list = activeTab === "search" ? items : animeItems;
		const loadingList = activeTab === "search" ? isLoading : false;
		if (loadingList || isSearching) return <ListSkeleton />;
		if (!list || list.length === 0) {
			return (
				<EmptyState
					icon={Search}
					title={
						searchQuery.trim()
							? t("common.empty.search", { query: searchQuery.trim() })
							: t("groups2.add.empty.title")
					}
					description={
						searchQuery.trim()
							? t("common.empty.search.desc")
							: t("groups2.add.empty.desc")
					}
				/>
			);
		}
		return (
			<>
				<ul className="divide-y">
					{list.map((channel: SelectableChannel) => renderSelectableRow(channel))}
				</ul>
				{activeTab === "search" && hasNextPage && (
					<div className="border-t px-4 py-3">
						<Button
							size="sm"
							variant="ghost"
							onClick={() => fetchNextPage()}
							disabled={isFetchingNextPage}
							className="w-full text-muted-foreground"
						>
							{isFetchingNextPage && <Loader2 className="animate-spin" />}
							{t("groups2.add.loadmore.channels")}
						</Button>
					</div>
				)}
				{activeTab === "anime" && hasNextPageAnimes && (
					<div className="border-t px-4 py-3">
						<Button
							size="sm"
							variant="ghost"
							onClick={() => fetchNextPageAnimes()}
							disabled={isFetchingNextPageAnimes}
							className="w-full text-muted-foreground"
						>
							{isFetchingNextPageAnimes && <Loader2 className="animate-spin" />}
							{t("groups2.add.loadmore.animes")}
						</Button>
					</div>
				)}
			</>
		);
	};

	return (
		<div className="space-y-6">
			<DashboardHeader
				title={
					groupName
						? t("groups2.add.title", { name: groupName })
						: t("groups2.add.title.generic")
				}
				description={
					step === "select"
						? t("groups2.add.desc.select")
						: t("groups2.add.desc.review")
				}
				actions={backButton}
			/>

			{step === "select" ? (
				<>
					<Tabs value={activeTab} onValueChange={setActiveTab}>
						<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
							<header className="space-y-3 border-b px-4 py-3">
								<div className="-mx-1 overflow-x-auto px-1">
									<TabsList>
										<TabsTrigger value="search">
											<YoutubeIcon />
											{t("groups2.add.tab.youtube")}
										</TabsTrigger>
										<TabsTrigger value="anime">
											{t("groups2.add.tab.anime")}
										</TabsTrigger>
										<TabsTrigger value="url">
											<Link2 />
											{t("groups2.add.tab.url")}
										</TabsTrigger>
									</TabsList>
								</div>

								{activeTab === "search" &&
									searchForm({
										placeholder: t("groups2.add.search.youtube"),
										dataTour: "channel-search-input",
										onClear: () => {
											setSearchQuery("");
											setSearchResults([]);
										},
									})}

								{activeTab === "anime" &&
									searchForm({
										placeholder: t("groups2.add.search.anime"),
										onClear: () => {
											setSearchQuery("");
											setAnimeResults([]);
										},
									})}

								{activeTab === "url" && (
									<div className="space-y-2">
										<form onSubmit={handleFetchUrl} className="flex gap-2">
											<Input
												type="url"
												inputMode="url"
												placeholder={t("groups2.add.url.placeholder")}
												aria-label={t("groups2.add.url.placeholder")}
												value={urlInput}
												onChange={(e) => setUrlInput(e.target.value)}
												aria-invalid={!!fetchError || undefined}
												className="min-w-0 flex-1"
											/>
											<Button
												type="submit"
												variant="secondary"
												disabled={isFetchingUrl || !urlInput.trim()}
											>
												{isFetchingUrl && <Loader2 className="animate-spin" />}
												{isFetchingUrl
													? t("channels.add.fetching")
													: t("channels.add.fetch")}
											</Button>
										</form>
										{fetchError && (
											<p className="text-xs text-destructive">{fetchError}</p>
										)}
									</div>
								)}
							</header>

							{renderResults()}
						</section>
					</Tabs>

					{selectedChannels.length > 0 && (
						<div className="sticky bottom-4 z-20 flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-2.5 shadow-lg">
							<div className="flex min-w-0 items-center gap-3">
								<div className="hidden -space-x-2 sm:flex">
									{selectedChannels.slice(-4).map((c) => (
										<Avatar key={c.id} className="size-6 border-2 border-card">
											<AvatarImage src={c.thumbnail || "/placeholder.svg"} alt="" />
											<AvatarFallback className="text-[10px]">
												{c.name.slice(0, 1)}
											</AvatarFallback>
										</Avatar>
									))}
								</div>
								<p className="truncate text-sm">
									<span className="font-medium tabular">
										{selectedChannels.length}
									</span>{" "}
									<span className="text-muted-foreground">
										{t("groups2.add.selected")}
									</span>
								</p>
							</div>
							<Button size="sm" onClick={() => setStep("review")}>
								{t("groups2.add.review")}
								<ArrowRight />
							</Button>
						</div>
					)}
				</>
			) : (
				<>
					<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
						<header className="flex items-center justify-between border-b px-4 py-3">
							<h2 className="text-sm font-semibold">
								{t("groups2.add.review.title")}
							</h2>
							<span className="text-xs text-muted-foreground tabular">
								{selectedChannels.length}
							</span>
						</header>

						{selectedChannels.length === 0 ? (
							<EmptyState
								icon={YoutubeIcon}
								title={t("groups2.add.review.empty.title")}
								description={t("groups2.add.review.empty.desc")}
								action={
									<Button variant="outline" size="sm" onClick={() => setStep("select")}>
										<ArrowLeft />
										{t("groups2.add.review.back")}
									</Button>
								}
							/>
						) : (
							<>
								<ol className="max-h-[480px] divide-y overflow-y-auto">
									{selectedChannels.map((channel, index) => (
										<li key={channel.id} className="flex items-center gap-3 px-4 py-2.5">
											<span className="w-5 shrink-0 text-right text-xs text-muted-foreground tabular">
												{index + 1}
											</span>
											<ChannelAvatar channel={channel} />
											<ChannelMeta channel={channel} />
											<Button
												variant="ghost"
												size="icon-sm"
												className="text-muted-foreground hover:text-destructive"
												onClick={() => handleRemoveChannel(channel.id)}
												aria-label={t("groups2.add.remove", { name: channel.name })}
											>
												<X />
											</Button>
										</li>
									))}
								</ol>

								<footer className="flex flex-col-reverse gap-2 border-t px-4 py-3 sm:flex-row sm:justify-end">
									<Button variant="outline" size="sm" onClick={() => setStep("select")}>
										<ArrowLeft />
										{t("groups2.add.review.more")}
									</Button>
									<Button
										size="sm"
										disabled={isUpdating}
										onClick={() => {
											if (user?.canAddChannel === false) {
												setUpgradeModalOpen(true);
											} else {
												handleSaveChannels();
											}
										}}
									>
										{isUpdating && <Loader2 className="animate-spin" />}
										{t("groups2.add.save", {
											count: String(selectedChannels.length),
										})}
									</Button>
								</footer>
							</>
						)}
					</section>

					{user?.canAddChannel === false && (
						<UpgradePlanModal
							open={upgradeModalOpen}
							onOpenChange={setUpgradeModalOpen}
							type="channel"
						/>
					)}
				</>
			)}
		</div>
	);
}
