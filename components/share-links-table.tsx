"use client";

import { Link } from "@tanstack/react-router";
import {
	Copy,
	ExternalLink,
	Eye,
	FolderKanban,
	Loader2,
	MoreHorizontal,
	Pencil,
	SearchX,
	Share2,
	ShieldCheck,
	Trash2,
	Users,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import {
	TableAdRow,
	TableMessageRow,
	TablePaginationFooter,
	TableSearch,
	TableSection,
	TableSkeletonRows,
} from "@/components/library-table-kit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
	useDeleteShareLink,
	useShareLinks,
} from "@/hooks/useQuery/useShareLinks";
import { ConfirmDialog } from "./confirm-dialog";
import { IconViewer } from "./icon-picker";

const COLUMNS = [
	"",
	"hidden sm:table-cell",
	"hidden md:table-cell",
	"hidden lg:table-cell",
	"hidden lg:table-cell",
	"w-12",
];

function shareUrl(linkType: string, linkCode: string) {
	const origin = typeof window !== "undefined" ? window.location.origin : "";
	return `${origin}/share/${linkType}/${linkCode}`;
}

export function ShareLinksTable({ onCreate }: { onCreate?: () => void } = {}) {
	const { t, language } = useLanguage();
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(25);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [adIndices, setAdIndices] = useState<number[]>([]);
	const [deleteConfirm, setDeleteConfirm] = useState<{
		linkId: string;
		linkCode: string;
	} | null>(null);
	const { mutate: deleteShareLink, isPending: isDeletingLink } =
		useDeleteShareLink();

	// Fetch share links with pagination
	const { data, isLoading, error } = useShareLinks({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});

	// Handle delete share link
	const handleDeleteShareLink = (linkId: string, linkCode: string) => {
		setDeleteConfirm({ linkId, linkCode });
	};

	const handleConfirmDeleteShareLink = () => {
		if (!deleteConfirm) return;
		deleteShareLink({ id: deleteConfirm.linkId });
		setDeleteConfirm(null);
	};

	// Handle copy link to clipboard
	const handleCopyLink = (linkCode: string, linkType: string) => {
		navigator.clipboard.writeText(shareUrl(linkType, linkCode));
		toast.success(t("lib2.sharelinks.copied"), {
			description: t("lib2.sharelinks.copied.desc"),
		});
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
	}, [data]);

	const formatDate = (dateString?: string) =>
		new Date(dateString as string).toLocaleDateString(localeOf(language), {
			day: "numeric",
			month: "short",
			year: "numeric",
		});

	const links = data?.data ?? [];

	const permissionBadge = (permission?: string) => {
		if (!permission) return null;
		if (permission === "admin")
			return (
				<Badge variant="warning">
					<ShieldCheck /> {t("lib2.sharelinks.perm.admin")}
				</Badge>
			);
		if (permission === "edit")
			return (
				<Badge variant="secondary">
					<Pencil /> {t("lib2.sharelinks.perm.edit")}
				</Badge>
			);
		return (
			<Badge variant="outline">
				<Eye /> {t("lib2.sharelinks.perm.view")}
			</Badge>
		);
	};

	const typeBadge = (linkType: string) =>
		linkType === "collaborate" ? (
			<Badge variant="secondary">
				<Users /> {t("lib2.sharelinks.type.collaborate")}
			</Badge>
		) : (
			<Badge variant="outline">
				<Copy /> {t("lib2.sharelinks.type.copy")}
			</Badge>
		);

	return (
		<>
			<div className="space-y-3">
				{error && (
					<div
						role="alert"
						className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
					>
						{t("lib2.sharelinks.error", { message: error.message })}
					</div>
				)}

				<TableSection
					toolbar={
						<TableSearch
							value={searchTerm}
							onChange={setSearchTerm}
							placeholder={t("lib2.sharelinks.search")}
						/>
					}
					footer={
						data && links.length > 0 ? (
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
									{t("lib2.sharelinks.col.link")}
								</TableHead>
								<TableHead className={COLUMNS[1]}>
									{t("lib2.sharelinks.col.group")}
								</TableHead>
								<TableHead className={COLUMNS[2]}>
									{t("lib2.sharelinks.col.access")}
								</TableHead>
								<TableHead className={COLUMNS[3]}>
									{t("lib2.sharelinks.col.created")}
								</TableHead>
								<TableHead className={COLUMNS[4]}>
									{t("lib2.sharelinks.col.expires")}
								</TableHead>
								<TableHead className="w-12 pr-4">
									<span className="sr-only">
										{t("lib2.sharelinks.col.actions")}
									</span>
								</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{isLoading ? (
								<TableSkeletonRows columns={COLUMNS} avatar="rounded-md" />
							) : links.length === 0 ? (
								<TableMessageRow colSpan={6}>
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
											icon={Share2}
											title={t("lib2.sharelinks.empty.title")}
											description={t("lib2.sharelinks.empty.desc")}
											action={
												onCreate ? (
													<Button
														size="sm"
														variant="outline"
														onClick={onCreate}
													>
														<Share2 /> {t("sharelinks.create")}
													</Button>
												) : undefined
											}
										/>
									)}
								</TableMessageRow>
							) : (
								links.map((link, idx) => (
									<Fragment key={link.id}>
										{adIndices.includes(idx) && <TableAdRow colSpan={6} />}
										<TableRow>
											<TableCell className="pl-4">
												<div className="flex min-w-0 items-center gap-2">
													<code className="max-w-[10rem] truncate rounded-md border bg-muted/50 px-1.5 py-0.5 font-mono text-xs">
														{link.linkCode}
													</code>
													<Button
														variant="ghost"
														size="icon-sm"
														className="size-7"
														onClick={() =>
															handleCopyLink(link.linkCode, link.linkType)
														}
														aria-label={t("lib2.sharelinks.copy")}
													>
														<Copy className="size-3.5 text-muted-foreground" />
													</Button>
												</div>
												{link.groupName && (
													<p className="mt-1 max-w-[14rem] truncate text-xs text-muted-foreground sm:hidden">
														{link.groupName}
													</p>
												)}
											</TableCell>
											<TableCell className={COLUMNS[1]}>
												<Link
													to="/dashboard/groups/$id"
													params={{ id: link.group_id }}
													className="inline-flex max-w-[14rem] items-center gap-2 hover:underline hover:underline-offset-4"
												>
													{link.groupIcon ? (
														<IconViewer icon={link.groupIcon} size={16} />
													) : (
														<FolderKanban className="size-4 text-muted-foreground" />
													)}
													<span className="truncate">
														{link.groupName || t("sharelinks.unknown")}
													</span>
												</Link>
											</TableCell>
											<TableCell className={COLUMNS[2]}>
												<div className="flex flex-wrap items-center gap-1.5">
													{typeBadge(link.linkType)}
													{permissionBadge(link.permission)}
												</div>
											</TableCell>
											<TableCell
												className={`${COLUMNS[3]} text-muted-foreground`}
											>
												{link.createdAt
													? formatDate(link.createdAt)
													: t("sharelinks.unknown")}
											</TableCell>
											<TableCell
												className={`${COLUMNS[4]} text-muted-foreground`}
											>
												{link.expiresAt
													? formatDate(link.expiresAt)
													: t("sharelinks.noexpiration")}
											</TableCell>
											<TableCell className="pr-4 text-right">
												<DropdownMenu>
													<DropdownMenuTrigger asChild>
														<Button
															variant="ghost"
															size="icon-sm"
															aria-label={t("lib2.sharelinks.menu")}
														>
															<MoreHorizontal className="text-muted-foreground" />
														</Button>
													</DropdownMenuTrigger>
													<DropdownMenuContent align="end" className="w-44">
														<DropdownMenuItem
															onClick={() =>
																handleCopyLink(link.linkCode, link.linkType)
															}
														>
															<Copy />
															{t("lib2.sharelinks.copy")}
														</DropdownMenuItem>
														<DropdownMenuItem asChild>
															<a
																href={shareUrl(link.linkType, link.linkCode)}
																target="_blank"
																rel="noopener noreferrer"
															>
																<ExternalLink />
																{t("lib2.sharelinks.open")}
															</a>
														</DropdownMenuItem>
														<DropdownMenuSeparator />
														<DropdownMenuItem
															onClick={() =>
																handleDeleteShareLink(link.id, link.linkCode)
															}
															variant="destructive"
															disabled={isDeletingLink}
														>
															{isDeletingLink ? (
																<Loader2 className="animate-spin" />
															) : (
																<Trash2 />
															)}
															{t("lib2.sharelinks.delete")}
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

			<ConfirmDialog
				open={!!deleteConfirm}
				onOpenChange={(open) => !open && setDeleteConfirm(null)}
				title={t("lib2.sharelinks.delete.title")}
				description={t("lib2.sharelinks.delete.desc", {
					code: deleteConfirm?.linkCode ?? "",
				})}
				onConfirm={handleConfirmDeleteShareLink}
				cancelText={t("lib2.cancel")}
				confirmText={t("lib2.delete")}
				variant="destructive"
			/>
		</>
	);
}
