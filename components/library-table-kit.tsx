"use client";

import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { localeOf, useLanguage } from "@/components/language-provider";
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
import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const AD_CLIENT = "ca-pub-4077364511521347";

/** "12.3K" style counts, locale-aware. */
export function formatCompactNumber(
	value: number | null | undefined,
	locale = "en",
): string {
	if (value === null || value === undefined || Number.isNaN(value)) return "";
	return new Intl.NumberFormat(locale, {
		notation: "compact",
		maximumFractionDigits: 1,
	}).format(value);
}

/** Section card wrapper used by every library table. */
export function TableSection({
	toolbar,
	footer,
	children,
	className,
}: {
	toolbar?: ReactNode;
	footer?: ReactNode;
	children: ReactNode;
	className?: string;
}) {
	return (
		<section
			className={cn(
				"overflow-hidden rounded-xl border bg-card shadow-xs",
				className,
			)}
		>
			{toolbar && (
				<div className="flex flex-col gap-2 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
					{toolbar}
				</div>
			)}
			{children}
			{footer}
		</section>
	);
}

/** Search field with leading icon and a clear button. */
export function TableSearch({
	value,
	onChange,
	placeholder,
	className,
}: {
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
	className?: string;
}) {
	const { t } = useLanguage();
	return (
		<div className={cn("relative w-full sm:max-w-xs", className)}>
			<Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
			<Input
				type="search"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder={placeholder}
				aria-label={placeholder}
				className="h-8 pl-8 pr-8 [&::-webkit-search-cancel-button]:hidden"
			/>
			{value && (
				<button
					type="button"
					onClick={() => onChange("")}
					aria-label={t("lib2.search.clear")}
					className="absolute right-1 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<X className="size-3.5" />
				</button>
			)}
		</div>
	);
}

/**
 * Placeholder rows while a table loads. `columns` holds one className per
 * column (use it to mirror responsive `hidden md:table-cell` columns).
 * The first column renders an avatar + two lines, the last a small square.
 */
export function TableSkeletonRows({
	columns,
	rows = 6,
	avatar = "rounded-full",
}: {
	columns: string[];
	rows?: number;
	avatar?: string;
}) {
	return (
		<>
			{Array.from({ length: rows }).map((_, r) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
				<TableRow key={r} className="hover:bg-transparent">
					{columns.map((cls, c) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton cells
						<TableCell key={c} className={cls}>
							{c === 0 ? (
								<div className="flex items-center gap-3">
									<Skeleton className={cn("size-8 shrink-0", avatar)} />
									<div className="space-y-1.5">
										<Skeleton className="h-3.5 w-36" />
										<Skeleton className="h-3 w-24" />
									</div>
								</div>
							) : c === columns.length - 1 ? (
								<Skeleton className="ml-auto size-6" />
							) : (
								<Skeleton className="h-3.5 w-20" />
							)}
						</TableCell>
					))}
				</TableRow>
			))}
		</>
	);
}

/** Full-width table row containing an empty state / message. */
export function TableMessageRow({
	colSpan,
	children,
}: {
	colSpan: number;
	children: ReactNode;
}) {
	return (
		<TableRow className="hover:bg-transparent">
			<TableCell colSpan={colSpan} className="p-0">
				{children}
			</TableCell>
		</TableRow>
	);
}

/**
 * In-table AdSense slot. The ad lives in an absolutely positioned box so its
 * fixed width never widens the table (no horizontal scroll on mobile); the
 * whole row hides itself when AdSense reports the slot as unfilled.
 */
export function TableAdRow({ colSpan }: { colSpan: number }) {
	const adRef = useRef<HTMLModElement>(null);
	useEffect(() => {
		const w =
			typeof window !== "undefined"
				? (window as unknown as { adsbygoogle?: { push: (v: object) => void } })
				: null;
		if (
			w?.adsbygoogle &&
			adRef.current &&
			!adRef.current.getAttribute("data-adsbygoogle-status")
		) {
			try {
				w.adsbygoogle.push({});
			} catch (_) {}
		}
	}, []);
	return (
		<TableRow className="hover:bg-transparent ad-slot">
			<TableCell colSpan={colSpan} className="px-0 py-2">
				<div className="relative h-[69px]">
					<div className="absolute inset-0 flex justify-center overflow-hidden">
						<ins
							className="adsbygoogle max-w-full"
							style={{ display: "inline-block", width: 1200, height: 69 }}
							data-ad-client={AD_CLIENT}
							data-ad-slot="2439256813"
							ref={adRef}
						/>
					</div>
				</div>
			</TableCell>
		</TableRow>
	);
}

/** Page-level 728x90 AdSense slot, collapses when unfilled. */
export function PageAdSlot({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"flex justify-center overflow-hidden ad-slot",
				className,
			)}
		>
			<ins
				className="adsbygoogle max-w-full"
				style={{ display: "inline-block", width: "728px", height: "90px" }}
				data-ad-client={AD_CLIENT}
				data-ad-slot="5153442110"
			/>
		</div>
	);
}

function pageList(current: number, totalPages: number): (number | "gap")[] {
	if (totalPages <= 5) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}
	const pages: (number | "gap")[] = [1];
	if (current > 3) pages.push("gap");
	for (
		let i = Math.max(2, current - 1);
		i <= Math.min(totalPages - 1, current + 1);
		i++
	) {
		pages.push(i);
	}
	if (current < totalPages - 2) pages.push("gap");
	pages.push(totalPages);
	return pages;
}

/** Footer bar: "x–y of z" at left, page size + page controls at right. */
export function TablePaginationFooter({
	page,
	pageSize,
	total,
	onPageChange,
	onPageSizeChange,
	pageSizeOptions = [10, 25, 50, 100],
	totalPages: totalPagesProp,
}: {
	page: number;
	pageSize: number;
	total: number;
	onPageChange: (page: number) => void;
	onPageSizeChange?: (size: number) => void;
	pageSizeOptions?: number[];
	totalPages?: number;
}) {
	const { t, language } = useLanguage();
	const totalPages = Math.max(
		1,
		totalPagesProp ?? Math.ceil(total / Math.max(pageSize, 1)),
	);
	const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const to = Math.min(page * pageSize, total);
	const fmt = (n: number) => n.toLocaleString(localeOf(language));

	return (
		<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-4 py-3">
			<p className="text-xs text-muted-foreground tabular">
				{t("lib2.pagination.range", {
					from: fmt(from),
					to: fmt(to),
					total: fmt(total),
				})}
			</p>
			<div className="flex items-center gap-3">
				{onPageSizeChange && (
					<div className="hidden items-center gap-2 sm:flex">
						<span className="text-xs text-muted-foreground">
							{t("lib2.pagination.rows")}
						</span>
						<Select
							value={String(pageSize)}
							onValueChange={(v) => onPageSizeChange(Number(v))}
						>
							<SelectTrigger
								className="h-7 w-[68px] px-2 text-xs tabular"
								aria-label={t("lib2.pagination.rows")}
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent align="end">
								{pageSizeOptions.map((o) => (
									<SelectItem key={o} value={String(o)} className="tabular">
										{o}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				)}
				<nav
					aria-label={t("lib2.pagination.label")}
					className="flex items-center gap-1"
				>
					<Button
						variant="ghost"
						size="icon-sm"
						className="size-7"
						onClick={() => onPageChange(Math.max(1, page - 1))}
						disabled={page <= 1}
						aria-label={t("lib2.pagination.prev")}
					>
						<ChevronLeft />
					</Button>
					<span className="px-1 text-xs text-muted-foreground tabular sm:hidden">
						{page} / {totalPages}
					</span>
					<div className="hidden items-center gap-1 sm:flex">
						{pageList(page, totalPages).map((p, i) =>
							p === "gap" ? (
								<span
									// biome-ignore lint/suspicious/noArrayIndexKey: gaps have no identity
									key={`gap-${i}`}
									className="w-5 text-center text-xs text-muted-foreground"
								>
									…
								</span>
							) : (
								<Button
									key={p}
									variant={p === page ? "outline" : "ghost"}
									size="sm"
									className={cn(
										"h-7 min-w-7 px-2 text-xs tabular",
										p !== page && "text-muted-foreground",
									)}
									aria-current={p === page ? "page" : undefined}
									onClick={() => onPageChange(p)}
								>
									{p}
								</Button>
							),
						)}
					</div>
					<Button
						variant="ghost"
						size="icon-sm"
						className="size-7"
						onClick={() => onPageChange(Math.min(totalPages, page + 1))}
						disabled={page >= totalPages}
						aria-label={t("lib2.pagination.next")}
					>
						<ChevronRight />
					</Button>
				</nav>
			</div>
		</div>
	);
}
