import { createFileRoute } from "@tanstack/react-router";
import { Copy, Library, Loader2, SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardHeader } from "@/components/dashboard-header";
import { EmptyState } from "@/components/empty-state";
import { IconViewer } from "@/components/icon-picker";
import { localeOf, useLanguage } from "@/components/language-provider";
import {
	TablePaginationFooter,
	TableSearch,
} from "@/components/library-table-kit";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
	type GroupShelf,
	useCopyShelf,
	useGroupShelves,
} from "@/hooks/useQuery/useGroupShelf";

export const Route = createFileRoute("/_app/dashboard/groupshelf/")({
	component: GroupShelfPage,
});

function useRelativeTime() {
	const { language } = useLanguage();
	return (date: string) => {
		const then = new Date(date).getTime();
		if (Number.isNaN(then)) return "";
		const diff = (then - Date.now()) / 1000;
		const rtf = new Intl.RelativeTimeFormat(localeOf(language), {
			numeric: "auto",
		});
		const units: [Intl.RelativeTimeFormatUnit, number][] = [
			["year", 31536000],
			["month", 2592000],
			["week", 604800],
			["day", 86400],
			["hour", 3600],
			["minute", 60],
		];
		for (const [unit, secs] of units) {
			if (Math.abs(diff) >= secs)
				return rtf.format(Math.round(diff / secs), unit);
		}
		return rtf.format(0, "minute");
	};
}

function ShelfCard({
	shelf,
	onCopy,
	copying,
}: {
	shelf: GroupShelf;
	onCopy: () => void;
	copying: boolean;
}) {
	const { t } = useLanguage();
	const relative = useRelativeTime();
	return (
		<li className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs transition-colors hover:border-foreground/15">
			<div className="relative grid aspect-video place-items-center border-b bg-muted/40">
				<span className="grid size-14 place-items-center rounded-xl border bg-background shadow-xs">
					<IconViewer icon={shelf.icon || "lucide:library"} size={28} />
				</span>
			</div>
			<div className="flex flex-1 flex-col gap-1 p-4">
				<h3 className="line-clamp-2 text-sm font-medium leading-snug">
					{shelf.name}
				</h3>
				{shelf.description && (
					<p className="line-clamp-2 text-xs text-muted-foreground">
						{shelf.description}
					</p>
				)}
				<div className="mt-auto flex items-center justify-between gap-2 pt-3">
					<p className="truncate text-xs text-muted-foreground tabular">
						{t("lib2.shelf.channels", {
							count: String(shelf.channelCount ?? 0),
						})}
						{shelf.createdAt ? ` · ${relative(shelf.createdAt)}` : ""}
					</p>
					<Button
						variant="outline"
						size="sm"
						className="h-7 shrink-0 px-2.5 text-xs"
						onClick={onCopy}
						disabled={copying}
						aria-label={t("lib2.shelf.copy.aria", { name: shelf.name })}
					>
						{copying ? <Loader2 className="animate-spin" /> : <Copy />}
						{t("lib2.shelf.copy")}
					</Button>
				</div>
			</div>
		</li>
	);
}

function GroupShelfPage() {
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(24);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [copyingId, setCopyingId] = useState<string | null>(null);

	const { t } = useLanguage();
	const { data, isLoading, error } = useGroupShelves({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});
	const copyShelf = useCopyShelf();

	const handleCopy = (shelfId: string, shelfName: string) => {
		setCopyingId(shelfId);
		copyShelf.mutate(shelfId, {
			onSuccess: () => {
				toast.success(t("copied"), {
					description: t("lib2.shelf.copied.desc", { name: shelfName }),
				});
			},
			onSettled: () => setCopyingId(null),
		});
	};

	// Debounce search (the previous inline timer was never cleared).
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearchTerm(searchTerm);
			setCurrentPage(1);
		}, 300);
		return () => clearTimeout(timer);
	}, [searchTerm]);

	const shelves = data?.data ?? [];

	const header = (
		<DashboardHeader
			title={t("groupshelf.title")}
			description={t("lib2.shelf.desc")}
		/>
	);

	if (error) {
		return (
			<div className="space-y-6">
				{header}
				<div
					role="alert"
					className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3"
				>
					<p className="text-sm font-medium text-destructive">
						{t("lib2.shelf.error.title")}
					</p>
					<p className="mt-0.5 text-sm text-destructive/80">
						{error.message || t("lib2.shelf.error.desc")}
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			{header}

			<div className="flex items-center justify-between gap-3">
				<TableSearch
					value={searchTerm}
					onChange={setSearchTerm}
					placeholder={t("lib2.shelf.search")}
				/>
				{data?.pagination && data.pagination.total > 0 && (
					<p className="hidden shrink-0 text-xs text-muted-foreground tabular sm:block">
						{t("lib2.shelf.count", { count: String(data.pagination.total) })}
					</p>
				)}
			</div>

			{isLoading ? (
				<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{Array.from({ length: 8 }).map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeletons
						<li key={i} className="overflow-hidden rounded-xl border bg-card">
							<Skeleton className="aspect-video rounded-none" />
							<div className="space-y-2 p-4">
								<Skeleton className="h-3.5 w-3/4" />
								<Skeleton className="h-3 w-1/2" />
								<Skeleton className="mt-4 h-3 w-1/3" />
							</div>
						</li>
					))}
				</ul>
			) : shelves.length === 0 ? (
				<div className="rounded-xl border bg-card shadow-xs">
					{debouncedSearchTerm ? (
						<EmptyState
							icon={SearchX}
							title={t("common.empty.search", { query: debouncedSearchTerm })}
							description={t("common.empty.search.desc")}
						/>
					) : (
						<EmptyState
							icon={Library}
							title={t("lib2.shelf.empty.title")}
							description={t("lib2.shelf.empty.desc")}
						/>
					)}
				</div>
			) : (
				<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{shelves.map((shelf) => (
						<ShelfCard
							key={shelf.id}
							shelf={shelf}
							onCopy={() => handleCopy(shelf.id, shelf.name)}
							copying={copyShelf.isPending && copyingId === shelf.id}
						/>
					))}
				</ul>
			)}

			{data?.pagination && data.pagination.total > 0 && (
				<div className="overflow-hidden rounded-xl border bg-card shadow-xs [&>div]:border-t-0">
					<TablePaginationFooter
						page={currentPage}
						pageSize={itemsPerPage}
						total={data.pagination.total}
						totalPages={data.pagination.totalPages}
						onPageChange={setCurrentPage}
						onPageSizeChange={(size) => {
							setItemsPerPage(size);
							setCurrentPage(1);
						}}
						pageSizeOptions={[12, 24, 48, 96]}
					/>
				</div>
			)}
		</div>
	);
}
