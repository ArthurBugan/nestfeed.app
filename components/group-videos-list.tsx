"use client";

import {
	AlertCircle,
	AlignJustify,
	ChevronLeft,
	ChevronRight,
	Clock,
	Eye,
	LayoutGrid,
	List,
	Play,
	RotateCw,
	Search,
	Trash2,
	X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import { formatCompactNumber } from "@/components/library-table-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useGroup as useGroupDetail } from "@/hooks/useQuery/useGroups";
import {
	useDeleteAllGroupVideos,
	useGroupVideos,
	type VideoKind,
} from "@/hooks/useQuery/useGroupVideos";
import { cn } from "@/lib/utils";

interface GroupVideosListProps {
	groupId: string;
}

/**
 * The kind chip is remembered per group, like in the extension, so "Videos"
 * works as "hide Shorts in this group". Only non-default choices are stored.
 */
const KIND_STORAGE_KEY = "groupVideosKind";

function readSavedKind(groupId: string): VideoKind {
	try {
		const map = JSON.parse(localStorage.getItem(KIND_STORAGE_KEY) || "{}");
		const kind = map?.[groupId];
		return kind === "videos" || kind === "shorts" ? kind : "all";
	} catch {
		return "all";
	}
}

function saveKind(groupId: string, kind: VideoKind) {
	try {
		const map = JSON.parse(localStorage.getItem(KIND_STORAGE_KEY) || "{}");
		const next = map && typeof map === "object" ? map : {};
		if (kind === "all") delete next[groupId];
		else next[groupId] = kind;
		localStorage.setItem(KIND_STORAGE_KEY, JSON.stringify(next));
	} catch {
		// Storage full or blocked: the choice just isn't remembered.
	}
}

function formatDuration(seconds?: number): string {
	if (!seconds) return "";
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor((seconds % 3600) / 60);
	const secs = seconds % 60;

	if (hours > 0) {
		return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
	}
	return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

function formatViewCount(count: number | undefined, locale: string): string {
	return formatCompactNumber(count ?? 0, locale);
}

/** Compact age ("now", "5h", "3d", "2w"), then a short date, in `locale`. */
function formatPublishedDate(dateString: string, locale: string): string {
	const date = new Date(dateString);
	const now = new Date();
	const diffInHours = Math.floor(
		(now.getTime() - date.getTime()) / (1000 * 60 * 60),
	);
	const unit = (value: number, u: "hour" | "day" | "week") =>
		new Intl.NumberFormat(locale, {
			style: "unit",
			unit: u,
			unitDisplay: "narrow",
		}).format(value);

	if (diffInHours < 1)
		return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
			0,
			"second",
		);
	if (diffInHours < 24) return unit(diffInHours, "hour");
	const diffInDays = Math.floor(diffInHours / 24);
	if (diffInDays < 7) return unit(diffInDays, "day");
	if (diffInDays < 30) return unit(Math.floor(diffInDays / 7), "week");
	return date.toLocaleDateString(locale, { month: "short", day: "numeric" });
}

export function GroupVideosList({ groupId }: GroupVideosListProps) {
	const { t, language } = useLanguage();
	const locale = localeOf(language);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(8);
	const [searchQuery, setSearchQuery] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [sortOrder, setSortOrder] = useState<"recent" | "views" | "oldest">(
		"recent",
	);
	const [viewMode, setViewMode] = useState<"grid" | "list" | "compact">("grid");
	const [selectedChannel, setSelectedChannel] = useState<string>("all");
	const [kind, setKind] = useState<VideoKind>("all");
	const [clearAllConfirm, setClearAllConfirm] = useState(false);

	const { data: groupData } = useGroupDetail(groupId);
	const channels = groupData?.channels || [];

	// Debounce search input
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchQuery);
			setCurrentPage(1); // Reset to page 1 on new search
		}, 500);

		return () => clearTimeout(timer);
	}, [searchQuery]);

	const {
		data: videosData,
		isLoading,
		error,
		refetch,
		isFetching,
	} = useGroupVideos(groupId, {
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearch || undefined,
		channelId: selectedChannel !== "all" ? selectedChannel : undefined,
		kind: kind !== "all" ? kind : undefined,
	});

	const deleteAllVideos = useDeleteAllGroupVideos();

	const allVideos = videosData?.data || [];
	const pagination = videosData?.pagination;

	// Instant client-side filter of the current page while the debounced
	// server search catches up.
	const filteredVideos = useMemo(() => {
		if (!searchQuery.trim()) return allVideos;

		const query = searchQuery.toLowerCase();
		return allVideos.filter((video) =>
			video.title.toLowerCase().includes(query),
		);
	}, [allVideos, searchQuery]);

	// Client-side sorting
	const sortedVideos = useMemo(() => {
		const sorted = [...filteredVideos];
		switch (sortOrder) {
			case "recent":
				sorted.sort(
					(a, b) =>
						new Date(b.publishedAt).getTime() -
						new Date(a.publishedAt).getTime(),
				);
				break;
			case "oldest":
				sorted.sort(
					(a, b) =>
						new Date(a.publishedAt).getTime() -
						new Date(b.publishedAt).getTime(),
				);
				break;
			case "views":
				sorted.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
				break;
		}
		return sorted;
	}, [filteredVideos, sortOrder]);

	// Load settings from localStorage on component mount
	useEffect(() => {
		const savedVideoView = localStorage.getItem("groupVideosViewMode");
		if (savedVideoView) {
			setViewMode(savedVideoView as "grid" | "list" | "compact");
		}
		const savedItemsPerPage = localStorage.getItem("groupVideosItemsPerPage");
		if (savedItemsPerPage) {
			setItemsPerPage(Number(savedItemsPerPage));
		}
	}, []);

	useEffect(() => {
		setKind(readSavedKind(groupId));
		setCurrentPage(1);
	}, [groupId]);

	const handleKindChange = (next: VideoKind) => {
		setKind(next);
		saveKind(groupId, next);
		setCurrentPage(1);
	};

	// Save view mode preference
	const handleViewModeChange = (mode: "grid" | "list" | "compact") => {
		setViewMode(mode);
		localStorage.setItem("groupVideosViewMode", mode);
	};

	const handleItemsPerPageChange = (value: string) => {
		const num = Number(value);
		setItemsPerPage(num);
		localStorage.setItem("groupVideosItemsPerPage", value);
		setCurrentPage(1);
	};

	const handlePageChange = (page: number) => {
		setCurrentPage(page);
		// Scroll to top of video list
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const clearFilters = () => {
		setSearchQuery("");
		setSelectedChannel("all");
		handleKindChange("all");
	};

	const totalPages = pagination?.totalPages || 1;
	const totalVideos = pagination?.total || 0;
	const hasFilters =
		searchQuery.trim() !== "" || selectedChannel !== "all" || kind !== "all";
	const rangeFrom =
		totalVideos === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
	const rangeTo = Math.min(currentPage * itemsPerPage, totalVideos);

	const getPageNumbers = () => {
		const pages: (number | string)[] = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) pages.push(i);
		} else {
			pages.push(1);
			if (currentPage > 3) pages.push("...");

			const start = Math.max(2, currentPage - 1);
			const end = Math.min(totalPages - 1, currentPage + 1);
			for (let i = start; i <= end; i++) pages.push(i);

			if (currentPage < totalPages - 2) pages.push("...");
			pages.push(totalPages);
		}
		return pages;
	};

	const durationChip = (seconds?: number, small?: boolean) =>
		seconds ? (
			<span
				className={cn(
					"absolute right-1 bottom-1 rounded-sm bg-foreground/85 px-1 font-medium text-background tabular",
					small ? "text-[10px] leading-4" : "text-[11px] leading-4",
				)}
			>
				{formatDuration(seconds)}
			</span>
		) : null;

	const shortBadge = (isShort?: boolean, small?: boolean) =>
		isShort ? (
			<span
				className={cn(
					"absolute top-1 left-1 rounded-sm bg-red-600 px-1 font-semibold text-white uppercase tracking-wide",
					small ? "text-[9px] leading-4" : "text-[10px] leading-4",
				)}
			>
				{t("groups2.videos.short")}
			</span>
		) : null;

	const thumb = (src: string, alt: string) => (
		<img
			src={src}
			alt={alt}
			loading="lazy"
			className="size-full object-cover transition-opacity group-hover:opacity-90"
		/>
	);

	const renderGridView = () => (
		<div className="grid grid-cols-2 gap-x-3 gap-y-4 p-4 sm:grid-cols-3 lg:grid-cols-4">
			{sortedVideos.map((video) => (
				<a
					key={video.id}
					href={video.url}
					target="_blank"
					rel="noopener noreferrer"
					className="group block min-w-0 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
				>
					<div className="relative aspect-video overflow-hidden rounded-md border bg-muted">
						{thumb(video.thumbnail, video.title)}
						{shortBadge(video.isShort)}
						{durationChip(video.durationSeconds)}
					</div>
					<h3 className="mt-2 line-clamp-2 text-[13px] leading-snug font-medium group-hover:underline group-hover:underline-offset-2">
						{video.title}
					</h3>
					<div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground tabular">
						<Eye className="size-3" />
						{formatViewCount(video.viewsCount, locale)}
						<span aria-hidden="true">·</span>
						{formatPublishedDate(video.publishedAt, locale)}
					</div>
				</a>
			))}
		</div>
	);

	const renderListView = () => (
		<ul className="divide-y">
			{sortedVideos.map((video) => (
				<li key={video.id}>
					<a
						href={video.url}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none"
					>
						<div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md border bg-muted sm:w-32">
							{thumb(video.thumbnail, video.title)}
							{shortBadge(video.isShort, true)}
							{durationChip(video.durationSeconds, true)}
						</div>
						<div className="min-w-0 flex-1">
							<h3 className="line-clamp-2 text-sm font-medium">
								{video.title}
							</h3>
							<div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground tabular">
								<span className="flex items-center gap-1">
									<Eye className="size-3" />
									{formatViewCount(video.viewsCount, locale)}
								</span>
								<span aria-hidden="true">·</span>
								<span className="flex items-center gap-1">
									<Clock className="size-3" />
									{formatPublishedDate(video.publishedAt, locale)}
								</span>
							</div>
						</div>
					</a>
				</li>
			))}
		</ul>
	);

	const renderCompactView = () => (
		<ul className="divide-y">
			{sortedVideos.map((video) => (
				<li key={video.id}>
					<a
						href={video.url}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex items-center gap-3 px-4 py-2 transition-colors hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none"
					>
						<div className="relative h-9 w-16 shrink-0 overflow-hidden rounded-sm bg-muted">
							{thumb(video.thumbnail, video.title)}
						</div>
						<h3 className="min-w-0 flex-1 truncate text-[13px] font-medium">
							{video.title}
						</h3>
						<span className="hidden shrink-0 text-xs text-muted-foreground tabular sm:inline">
							{formatViewCount(video.viewsCount, locale)} ·{" "}
							{formatPublishedDate(video.publishedAt, locale)}
						</span>
					</a>
				</li>
			))}
		</ul>
	);

	const renderSkeleton = () => (
		<div
			className="grid grid-cols-2 gap-x-3 gap-y-4 p-4 sm:grid-cols-3 lg:grid-cols-4"
			aria-busy="true"
		>
			{Array.from({ length: 8 }).map((_, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton tiles
				<div key={i} className="space-y-2">
					<Skeleton className="aspect-video w-full" />
					<Skeleton className="h-3.5 w-full" />
					<Skeleton className="h-3 w-1/2" />
				</div>
			))}
		</div>
	);

	const viewModes = [
		{
			mode: "grid" as const,
			icon: LayoutGrid,
			label: t("groups2.videos.view.grid"),
		},
		{ mode: "list" as const, icon: List, label: t("groups2.videos.view.list") },
		{
			mode: "compact" as const,
			icon: AlignJustify,
			label: t("groups2.videos.view.compact"),
		},
	];

	const kinds = [
		{ id: "all" as const, label: t("groups2.videos.kind.all") },
		{
			id: "videos" as const,
			label: t("groups2.videos.kind.videos"),
			hint: t("groups2.videos.kind.videos.hint"),
		},
		{ id: "shorts" as const, label: t("groups2.videos.kind.shorts") },
	];

	const renderBody = () => {
		if (error) {
			return (
				<div className="p-4">
					<div
						role="alert"
						className="flex flex-col gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:justify-between"
					>
						<div className="flex items-start gap-3">
							<AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
							<div>
								<p className="text-sm font-medium text-destructive">
									{t("groups2.videos.error")}
								</p>
								{error.message && (
									<p className="text-sm text-muted-foreground">
										{error.message}
									</p>
								)}
							</div>
						</div>
						<Button
							variant="outline"
							size="sm"
							onClick={() => refetch()}
							disabled={isFetching}
						>
							<RotateCw /> {t("common.retry")}
						</Button>
					</div>
				</div>
			);
		}
		if (isLoading) return renderSkeleton();
		if (sortedVideos.length === 0) {
			return hasFilters ? (
				<EmptyState
					icon={Search}
					title={
						searchQuery.trim()
							? t("common.empty.search", { query: searchQuery.trim() })
							: kind === "shorts" && selectedChannel === "all"
								? t("groups2.videos.noshorts")
								: t("groups2.videos.nomatch")
					}
					description={t("common.empty.search.desc")}
					action={
						<Button variant="outline" size="sm" onClick={clearFilters}>
							<X /> {t("groups2.filters.clear")}
						</Button>
					}
				/>
			) : (
				<EmptyState
					icon={Play}
					title={t("groups2.videos.empty.title")}
					description={t("groups2.videos.empty.desc")}
				/>
			);
		}
		return (
			<>
				{viewMode === "grid" && renderGridView()}
				{viewMode === "list" && renderListView()}
				{viewMode === "compact" && renderCompactView()}
			</>
		);
	};

	return (
		<>
			<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
				<header className="flex flex-col gap-3 border-b px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
					<div className="flex items-center gap-2">
						<h2 className="text-sm font-semibold">
							{t("groups2.videos.title")}
						</h2>
						{!isLoading && !error && (
							<span className="text-xs text-muted-foreground tabular">
								{totalVideos}
							</span>
						)}
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<div className="relative w-full sm:w-56">
							<Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								type="search"
								placeholder={t("groups2.videos.search")}
								aria-label={t("groups2.videos.search")}
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="h-8 pl-8"
							/>
						</div>

						{/* biome-ignore lint/a11y/useSemanticElements: a toggle bar, like the view-mode one below, not a form fieldset */}
						<div
							role="group"
							aria-label={t("groups2.videos.kind")}
							className="flex h-8 items-center rounded-md border bg-background p-0.5"
						>
							{kinds.map((option) => (
								<button
									key={option.id}
									type="button"
									aria-pressed={kind === option.id}
									title={option.hint}
									onClick={() => handleKindChange(option.id)}
									className={cn(
										"h-full rounded-sm px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
										kind === option.id && "bg-accent text-foreground",
									)}
								>
									{option.label}
								</button>
							))}
						</div>

						{channels.length > 0 && (
							<Select
								value={selectedChannel}
								onValueChange={(v) => {
									setSelectedChannel(v);
									setCurrentPage(1);
								}}
							>
								<SelectTrigger
									className="h-8 w-36 text-xs"
									aria-label={t("videos.all.channels")}
								>
									<SelectValue placeholder={t("videos.all.channels")} />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">
										{t("videos.all.channels")}
									</SelectItem>
									{channels.map((channel) => (
										<SelectItem key={channel.id} value={channel.id}>
											{channel.name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}

						<Select
							value={sortOrder}
							onValueChange={(v) => setSortOrder(v as typeof sortOrder)}
						>
							<SelectTrigger
								className="h-8 w-28 text-xs"
								aria-label={t("groups2.videos.sort")}
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="recent">
									{t("groups2.videos.sort.recent")}
								</SelectItem>
								<SelectItem value="oldest">
									{t("groups2.videos.sort.oldest")}
								</SelectItem>
								<SelectItem value="views">
									{t("groups2.videos.sort.views")}
								</SelectItem>
							</SelectContent>
						</Select>

						<div
							role="group"
							aria-label={t("groups2.videos.view")}
							className="flex h-8 items-center rounded-md border bg-background p-0.5"
						>
							{viewModes.map(({ mode, icon: Icon, label }) => (
								<button
									key={mode}
									type="button"
									aria-label={label}
									aria-pressed={viewMode === mode}
									title={label}
									onClick={() => handleViewModeChange(mode)}
									className={cn(
										"grid h-full w-7 place-items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
										viewMode === mode && "bg-accent text-foreground",
									)}
								>
									<Icon className="size-3.5" />
								</button>
							))}
						</div>

						{allVideos.length > 0 && (
							<Button
								variant="ghost"
								size="sm"
								className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
								onClick={() => setClearAllConfirm(true)}
								disabled={deleteAllVideos.isPending}
							>
								<Trash2 />
								{deleteAllVideos.isPending
									? t("groups2.videos.clearing")
									: t("groups2.videos.clear")}
							</Button>
						)}
					</div>
				</header>

				{renderBody()}

				{!error && !isLoading && totalVideos > 0 && sortedVideos.length > 0 && (
					<footer className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
						<p className="text-xs text-muted-foreground tabular">
							{t("groups2.range", {
								from: String(rangeFrom),
								to: String(rangeTo),
								total: String(totalVideos),
							})}
						</p>
						<div className="flex items-center gap-3">
							<div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
								<span>{t("groups2.rowsperpage")}</span>
								<Select
									value={String(itemsPerPage)}
									onValueChange={handleItemsPerPageChange}
								>
									<SelectTrigger
										className="h-8 w-16 text-xs"
										aria-label={t("groups2.rowsperpage")}
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="6">6</SelectItem>
										<SelectItem value="8">8</SelectItem>
										<SelectItem value="12">12</SelectItem>
										<SelectItem value="24">24</SelectItem>
										<SelectItem value="48">48</SelectItem>
									</SelectContent>
								</Select>
							</div>
							{totalPages > 1 && (
								<div className="flex items-center gap-1">
									<Button
										variant="ghost"
										size="icon-sm"
										aria-label={t("groups2.page.prev")}
										onClick={() =>
											handlePageChange(Math.max(1, currentPage - 1))
										}
										disabled={currentPage === 1 || isFetching}
									>
										<ChevronLeft />
									</Button>
									{getPageNumbers().map((page, i) =>
										page === "..." ? (
											<span
												// biome-ignore lint/suspicious/noArrayIndexKey: ellipses have no identity
												key={`ellipsis-${i}`}
												className="hidden w-6 text-center text-xs text-muted-foreground sm:inline"
											>
												…
											</span>
										) : (
											<Button
												key={`page-${page}`}
												variant={currentPage === page ? "outline" : "ghost"}
												size="icon-sm"
												className="hidden text-xs tabular sm:inline-flex"
												aria-current={currentPage === page ? "page" : undefined}
												onClick={() => handlePageChange(page as number)}
												disabled={isFetching}
											>
												{page}
											</Button>
										),
									)}
									<span className="px-1 text-xs text-muted-foreground tabular sm:hidden">
										{currentPage} / {totalPages}
									</span>
									<Button
										variant="ghost"
										size="icon-sm"
										aria-label={t("groups2.page.next")}
										onClick={() =>
											handlePageChange(Math.min(totalPages, currentPage + 1))
										}
										disabled={currentPage === totalPages || isFetching}
									>
										<ChevronRight />
									</Button>
								</div>
							)}
						</div>
					</footer>
				)}
			</section>

			<ConfirmDialog
				open={clearAllConfirm}
				onOpenChange={(open) => !open && setClearAllConfirm(false)}
				title={t("groups2.videos.clear.title")}
				description={t("groups2.videos.clear.desc")}
				onConfirm={() => {
					deleteAllVideos.mutate(groupId);
					setClearAllConfirm(false);
				}}
				cancelText={t("group.form.cancel")}
				confirmText={t("groups2.videos.clear")}
				variant="destructive"
			/>
		</>
	);
}
