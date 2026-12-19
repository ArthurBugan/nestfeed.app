"use client";

import {
	ExternalLink,
	Globe,
	Loader2,
	MoreHorizontal,
	SearchX,
	Trash2,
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
	useDeleteWebsiteMutation,
	useWebsites,
} from "@/hooks/useQuery/useWebsites";
import { getChannelUrl } from "@/lib/utils";

const COLUMNS = ["", "hidden md:table-cell", "hidden sm:table-cell", "w-12"];

function displayHost(url: string) {
	try {
		return new URL(getChannelUrl("website", url)).host.replace(/^www\./, "");
	} catch {
		return url;
	}
}

export function AllWebsitesTable() {
	const { t } = useLanguage();
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(25);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [adIndices, setAdIndices] = useState<number[]>([]);

	const { data, isLoading, error } = useWebsites({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});

	const { mutate: deleteWebsite, isPending: isDeletingWebsite } =
		useDeleteWebsiteMutation();

	const handleDeleteWebsite = (websiteId: string) => {
		deleteWebsite({ websiteId });
	};

	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearchTerm(searchTerm);
			setCurrentPage(1);
		}, 300);
		return () => clearTimeout(timer);
	}, [searchTerm]);

	useEffect(() => {
		if (data?.pagination?.total) {
			const total = data.pagination.total;
			const adsCount = Math.floor(total / itemsPerPage);
			const indices: number[] = [];
			for (let i = 1; i <= adsCount; i++) {
				indices.push(i * itemsPerPage);
			}
			setAdIndices(indices);
		}
	}, [data?.pagination?.total, itemsPerPage]);

	const websites = data?.data || [];
	const shouldShowAd = adIndices.includes(currentPage * itemsPerPage);

	if (error) {
		return (
			<div
				role="alert"
				className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
			>
				{t("all.websites.error")}
			</div>
		);
	}

	return (
		<TableSection
			toolbar={
				<TableSearch
					value={searchTerm}
					onChange={setSearchTerm}
					placeholder={t("all.websites.search")}
				/>
			}
			footer={
				websites.length > 0 ? (
					<TablePaginationFooter
						page={currentPage}
						pageSize={itemsPerPage}
						total={data?.pagination?.total ?? websites.length}
						onPageChange={setCurrentPage}
						onPageSizeChange={(size) => {
							setItemsPerPage(size);
							setCurrentPage(1);
						}}
					/>
				) : null
			}
		>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="pl-4">{t("all.websites.website")}</TableHead>
						<TableHead className={COLUMNS[1]}>
							{t("all.websites.url")}
						</TableHead>
						<TableHead className={COLUMNS[2]}>
							{t("all.websites.group")}
						</TableHead>
						<TableHead className="w-12 pr-4">
							<span className="sr-only">{t("all.websites.actions")}</span>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{isLoading ? (
						<TableSkeletonRows columns={COLUMNS} avatar="rounded-md" />
					) : websites.length === 0 ? (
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
									icon={Globe}
									title={t("all.websites.empty")}
									description={t("lib2.websites.empty.desc")}
								/>
							)}
						</TableMessageRow>
					) : (
						websites.map((website, index) => {
							const href = getChannelUrl("website", website.url);
							return (
								<Fragment key={website.id}>
									<TableRow>
										<TableCell className="pl-4">
											<div className="flex min-w-0 items-center gap-3">
												<Avatar className="size-8 shrink-0 rounded-md border">
													<AvatarImage
														src={website.thumbnail || "/placeholder.svg"}
														alt=""
														className="object-cover"
													/>
													<AvatarFallback className="rounded-md bg-muted">
														<Globe className="size-4 text-muted-foreground" />
													</AvatarFallback>
												</Avatar>
												<div className="min-w-0">
													<p className="max-w-[14rem] truncate font-medium sm:max-w-xs">
														{website.name}
													</p>
													<p className="max-w-[14rem] truncate text-xs text-muted-foreground md:hidden">
														{displayHost(website.url)}
														{website.groupName ? (
															<span className="sm:hidden">
																{` · ${website.groupName}`}
															</span>
														) : null}
													</p>
												</div>
											</div>
										</TableCell>
										<TableCell className={COLUMNS[1]}>
											<a
												href={href}
												target="_blank"
												rel="noopener noreferrer"
												className="block max-w-xs truncate text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4"
											>
												{website.url}
											</a>
										</TableCell>
										<TableCell
											className={`${COLUMNS[2]} text-muted-foreground`}
										>
											{website.groupName || "—"}
										</TableCell>
										<TableCell className="pr-4 text-right">
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button
														variant="ghost"
														size="icon-sm"
														aria-label={t("all.websites.openmenu")}
													>
														<MoreHorizontal className="text-muted-foreground" />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end" className="w-44">
													<DropdownMenuItem asChild>
														<a
															href={href}
															target="_blank"
															rel="noopener noreferrer"
														>
															<ExternalLink />
															{t("all.websites.visit")}
														</a>
													</DropdownMenuItem>
													<DropdownMenuSeparator />
													<DropdownMenuItem
														variant="destructive"
														onClick={() => handleDeleteWebsite(website.id)}
														disabled={isDeletingWebsite}
													>
														{isDeletingWebsite ? (
															<Loader2 className="animate-spin" />
														) : (
															<Trash2 />
														)}
														{t("all.websites.delete")}
													</DropdownMenuItem>
												</DropdownMenuContent>
											</DropdownMenu>
										</TableCell>
									</TableRow>
									{index === itemsPerPage - 1 && shouldShowAd && (
										<TableAdRow colSpan={4} />
									)}
								</Fragment>
							);
						})
					)}
				</TableBody>
			</Table>
		</TableSection>
	);
}
