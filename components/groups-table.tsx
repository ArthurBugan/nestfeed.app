"use client";

import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	arrayMove,
	SortableContext,
	sortableKeyboardCoordinates,
	useSortable,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Link, useNavigate } from "@tanstack/react-router";
import {
	AlertCircle,
	ArrowDown,
	ArrowUp,
	ArrowUpRight,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	FolderKanban,
	GripVertical,
	Library,
	MoreHorizontal,
	Pencil,
	Plus,
	RotateCw,
	Search,
	Trash2,
	X,
} from "lucide-react";
import type React from "react";
import { Fragment, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState } from "@/components/empty-state";
import { groupCategoryLabel } from "@/components/group-form";
import { IconViewer } from "@/components/icon-picker";
import { localeOf, useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
import { UpgradePlanModal } from "@/components/upgrade-plan-modal";
import {
	type Group as ApiGroup,
	useDeleteGroup,
	useGroups,
	useUpdateGroupsDisplayOrder,
} from "@/hooks/useQuery/useGroups";
import { useUser } from "@/hooks/useQuery/useUser";

interface TableGroup {
	id: string;
	name: string;
	channelCount: number;
	category: string;
	createdAt: string;
	icon: string;
	parentId: string | null;
	enableGroupshelf: boolean;
	expanded: boolean;
	level: number;
	order: number;
}

interface SortableRowProps {
	group: TableGroup;
	children: React.ReactNode;
	canMoveUp: boolean;
	canMoveDown: boolean;
	moveGroup: (group: TableGroup, direction: "up" | "down") => void;
	dragLabel?: string;
}

function SortableRow({ group, children, dragLabel }: SortableRowProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: group.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1,
	};

	return (
		<TableRow
			ref={setNodeRef}
			style={style}
			className="group"
			data-dragging={isDragging || undefined}
		>
			<TableCell className="w-10 pr-0">
				{!group.parentId && (
					<button
						type="button"
						{...attributes}
						{...listeners}
						aria-label={dragLabel}
						className="grid size-6 cursor-grab touch-none place-items-center rounded-sm text-muted-foreground/60 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:cursor-grabbing"
					>
						<GripVertical className="size-4" />
					</button>
				)}
			</TableCell>
			{children}
		</TableRow>
	);
}

const AdRow: React.FC<{ colSpan: number }> = ({ colSpan }) => {
	const adRef = useRef<any>(null);
	useEffect(() => {
		const w: any = typeof window !== "undefined" ? (window as any) : null;
		if (
			w &&
			w.adsbygoogle &&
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
			<TableCell colSpan={colSpan} className="max-w-0 p-0">
				<div className="flex max-w-full justify-center overflow-hidden py-2">
					<ins
						className="adsbygoogle max-w-full"
						style={{ display: "inline-block", width: 1200, height: 69 }}
						data-ad-client="ca-pub-4077364511521347"
						data-ad-slot="2439256813"
						ref={adRef}
					/>
				</div>
			</TableCell>
		</TableRow>
	);
};

export function GroupsTable() {
	const { t, language } = useLanguage();
	const navigate = useNavigate();
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(25);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
	const [deleteConfirm, setDeleteConfirm] = useState<{
		groupId: string;
		groupName: string;
	} | null>(null);

	const {
		data: apiGroups,
		isLoading,
		error,
		refetch,
		isFetching,
	} = useGroups({
		page: currentPage,
		limit: itemsPerPage,
		search: debouncedSearchTerm || undefined,
	});

	const { data: user } = useUser();

	const updateGroupsDisplayOrder = useUpdateGroupsDisplayOrder();
	const deleteGroup = useDeleteGroup();

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
		}),
	);

	const handleNewGroup = () => {
		if (user?.canAddGroup === false) {
			setUpgradeModalOpen(true);
		} else {
			navigate({
				to: "/dashboard/groups/new",
				search: { parentId: undefined },
			});
		}
	};

	const handleAddSubgroup = (parentId: string) => {
		if (user?.canAddGroup === false) {
			setUpgradeModalOpen(true);
		} else {
			navigate({ to: "/dashboard/groups/new", search: { parentId } });
		}
	};

	// Transform API groups to table format
	const transformApiGroups = (apiGroups?: ApiGroup[]): TableGroup[] => {
		if (!apiGroups) return [];

		return apiGroups?.map((group, index) => ({
			id: group.id,
			name: group.name,
			channelCount: group.channelCount || 0,
			category: group.category || "General",
			createdAt: new Date(group.createdAt).toLocaleDateString(
				localeOf(language),
			),
			icon: group.icon || "FolderKanban",
			parentId: group.parentId || null,
			enableGroupshelf: group.enableGroupshelf || false,
			expanded: false,
			level: group.nestingLevel || 0,
			order: group.displayOrder || index,
		}));
	};

	const initialGroups: TableGroup[] = transformApiGroups(apiGroups?.data);

	const [groups, setGroups] = useState(initialGroups);
	const [adIndices, setAdIndices] = useState<number[]>([]);
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearchTerm(searchTerm);
			setCurrentPage(1);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	useEffect(() => {
		setCurrentPage(1);
	}, []);

	// Update groups when API data changes
	// biome-ignore lint/correctness/useExhaustiveDependencies: <cant apply the rule as the transformApiGroups changes on every render>
	useEffect(() => {
		if (apiGroups?.data) {
			const newGroups = transformApiGroups(apiGroups.data);
			const savedOrder = localStorage.getItem("groupsOrder");

			if (savedOrder) {
				try {
					const orderData = JSON.parse(savedOrder);
					setGroups(
						newGroups.map((group) => ({
							...group,
							order: orderData[group.id] ?? group.order,
						})),
					);
				} catch (error) {
					console.error("Error loading groups order:", error);
					setGroups(newGroups);
				}
			} else {
				setGroups(newGroups);
			}
		}
	}, [apiGroups?.data]);

	// Save groups order to localStorage
	useEffect(() => {
		const savedOrder = localStorage.getItem("groupsOrder");
		if (savedOrder) {
			try {
				const orderData = JSON.parse(savedOrder);
				setGroups((prevGroups) => {
					return prevGroups.map((group) => ({
						...group,
						order: orderData[group.id] ?? group.order,
					}));
				});
			} catch (error) {
				console.error("Error loading groups order:", error);
			}
		}
	}, []);

	// Toggle expand/collapse for a group
	const toggleExpand = (id: string) => {
		setGroups(
			groups.map((group) =>
				group.id === id ? { ...group, expanded: !group.expanded } : group,
			),
		);
	};

	// Note: isVisible logic is now handled within getSortedGroups function
	// This function is kept for reference but not used in rendering
	const isVisible = (group: TableGroup) => {
		if (group.parentId === null) return true;
		if (debouncedSearchTerm) return true;

		// If parent doesn't exist in current dataset, show the group as a root-level item
		const parent = groups.find((g) => g.id === group.parentId);
		if (!parent) return true; // Parent not in current dataset, show as root

		return parent?.expanded;
	};

	// Get sorted groups
	// Handles pagination scenarios where parent and child groups might be split across pages
	const getSortedGroups = () => {
		const result: TableGroup[] = [];
		const processedGroups = new Set<string>();

		// First, add all groups that don't have parents in the current dataset
		// This includes actual root groups and orphaned child groups whose parents are on other pages
		const groupsWithoutParentsInDataset = groups.filter((group) => {
			if (group.parentId === null) return true;
			// Check if parent exists in current dataset
			const parentExists = groups.some((g) => g.id === group.parentId);
			return !parentExists;
		});

		// Sort groups without parents by order
		const sortedRootGroups = groupsWithoutParentsInDataset.sort(
			(a, b) => a.order - b.order,
		);

		const addGroupAndChildren = (group: TableGroup) => {
			if (processedGroups.has(group.id)) return;

			result.push(group);
			processedGroups.add(group.id);

			// Add children if expanded (only if they exist in current dataset)
			if (group.expanded) {
				const children = groups
					.filter((g) => g.parentId === group.id)
					.sort((a, b) => a.order - b.order);
				children.forEach(addGroupAndChildren);
			}
		};

		sortedRootGroups.forEach(addGroupAndChildren);
		return result;
	};

	// dnd-kit drag end handler for manual sorting
	const handleDndDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;

		if (over && active.id !== over.id) {
			const activeId = active.id as string;
			const overId = over.id as string;

			// Use sorted groups for finding indices
			const sortedGroups = getSortedGroups();
			const oldIndex = sortedGroups.findIndex((i) => i.id === activeId);
			const newIndex = sortedGroups.findIndex((i) => i.id === overId);

			if (oldIndex === -1 || newIndex === -1) return;

			// Create a new array with the moved item
			const newItems = [...sortedGroups];
			const [movedItem] = newItems.splice(oldIndex, 1);
			newItems.splice(newIndex, 0, movedItem);

			// Update order values based on sorted positions
			const orderData: Record<string, number> = {};
			const orders: { groupId: string; displayOrder: number }[] = [];

			newItems.forEach((group, index) => {
				const originalGroup = groups.find((g) => g.id === group.id);
				if (originalGroup) {
					originalGroup.order = index;
				}
				orderData[group.id] = index;
				orders.push({ groupId: group.id, displayOrder: index });
			});

			// Sort orders by current order value (smallest to biggest)
			const sortedOrders = [...orders].sort(
				(a, b) => a.displayOrder - b.displayOrder,
			);

			setGroups([...groups]);
			localStorage.setItem("groupsOrder", JSON.stringify(orderData));

			// Bulk update all groups' display order via API
			updateGroupsDisplayOrder.mutate(sortedOrders, {
				onSuccess: () => {
					toast.success(t("groups.table.updated"), {
						description: t("groups.table.updated.desc"),
					});
				},
				onError: (error) => {
					toast.error(t("groups.table.update.error"), {
						description: t("groups.table.update.error.desc"),
					});
					console.error("Error updating group display order:", error);
				},
			});
		}
	};

	const handleDeleteGroup = (groupId: string, groupName: string) => {
		setDeleteConfirm({ groupId, groupName });
	};

	const handleConfirmDelete = () => {
		if (!deleteConfirm) return;
		const { groupId, groupName } = deleteConfirm;
		deleteGroup.mutate(groupId, {
			onSuccess: () => {
				toast.success(t("groups.table.deleted"), {
					description: t("groups.table.deleted.desc", { name: groupName }),
				});
			},
			onError: (error) => {
				toast.error(t("groups.table.delete.error"), {
					description: t("groups.table.delete.error.desc"),
				});
				console.error("Error deleting group:", error);
			},
		});
		setDeleteConfirm(null);
	};

	const moveGroup = (group: TableGroup, direction: "up" | "down") => {
		const siblingGroups = groups
			.filter((g) => g.parentId === group.parentId)
			.sort((a, b) => a.order - b.order);
		const currentIndex = siblingGroups.findIndex((g) => g.id === group.id);

		if (
			(direction === "up" && currentIndex === 0) ||
			(direction === "down" && currentIndex === siblingGroups.length - 1)
		) {
			return;
		}

		const newGroups = [...groups];
		const targetIndex =
			direction === "up" ? currentIndex - 1 : currentIndex + 1;
		const targetGroup = siblingGroups[targetIndex];

		// Swap order values
		const groupIndex = newGroups.findIndex((g) => g.id === group.id);
		const targetGroupIndex = newGroups.findIndex(
			(g) => g.id === targetGroup.id,
		);

		const tempOrder = newGroups[groupIndex].order;
		newGroups[groupIndex].order = newGroups[targetGroupIndex].order;
		newGroups[targetGroupIndex].order = tempOrder;

		setGroups(newGroups);

		// Save order to localStorage
		const orderData: Record<string, number> = {};
		const orders: { groupId: string; displayOrder: number }[] = [];
		newGroups.forEach((g) => {
			orderData[g.id] = g.order;
			orders.push({ groupId: g.id, displayOrder: g.order });
		});
		localStorage.setItem("groupsOrder", JSON.stringify(orderData));

		// Bulk update all groups' display order via API
		updateGroupsDisplayOrder.mutate(orders, {
			onSuccess: () => {
				toast.success(t("groups.table.moved"), {
					description: t(
						direction === "up"
							? "groups.table.moved.up.desc"
							: "groups.table.moved.down.desc",
						{ name: group.name },
					),
				});
			},
			onError: (error) => {
				toast.error(t("groups.table.move.error"), {
					description: t("groups.table.move.error.desc"),
				});
				console.error("Error updating group display order:", error);
			},
		});
	};

	const getPaginationPages = (): (number | string)[] => {
		if (!apiGroups?.data) return [];

		const totalPages = Math.ceil(apiGroups.pagination.total / itemsPerPage);
		const pages: (number | string)[] = [];
		const maxVisiblePages = 5;

		if (totalPages <= maxVisiblePages) {
			// Show all pages if there are few pages
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			// Show first page
			pages.push(1);

			if (currentPage > 3) {
				pages.push("...");
			}

			// Show pages around current page
			const startPage = Math.max(2, currentPage - 1);
			const endPage = Math.min(totalPages - 1, currentPage + 1);

			for (let i = startPage; i <= endPage; i++) {
				pages.push(i);
			}

			if (currentPage < totalPages - 2) {
				pages.push("...");
			}

			// Show last page
			pages.push(totalPages);
		}

		return pages;
	};

	const sortedGroups = getSortedGroups();

	useEffect(() => {
		if (sortedGroups.length > 0) {
			const maxAds = Math.min(4, sortedGroups.length);
			const count = Math.floor(Math.random() * maxAds) + 1;
			const indices = new Set<number>();
			while (indices.size < count) {
				indices.add(Math.floor(Math.random() * sortedGroups.length));
			}
			setAdIndices(Array.from(indices));
		}
	}, [sortedGroups.length]);

	const total = apiGroups?.pagination.total ?? 0;
	const totalPages = Math.max(1, Math.ceil(total / itemsPerPage));
	const rangeFrom = total === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
	const rangeTo = Math.min(currentPage * itemsPerPage, total);
	const visibleGroups = sortedGroups.filter(isVisible);

	return (
		<>
			<section className="overflow-hidden rounded-xl border bg-card shadow-xs">
				<header className="flex items-center gap-2 border-b px-4 py-3">
					<div className="relative w-full sm:max-w-xs">
						<Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							type="search"
							placeholder={t("groups.table.search")}
							aria-label={t("groups.table.search")}
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="h-8 pl-8"
						/>
					</div>
				</header>

				{error ? (
					<div className="p-4">
						<div
							role="alert"
							className="flex flex-col gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:justify-between"
						>
							<div className="flex items-start gap-3">
								<AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
								<div>
									<p className="text-sm font-medium text-destructive">
										{t("groups.error.title")}
									</p>
									<p className="text-sm text-muted-foreground">
										{error.message || t("groups.error.description")}
									</p>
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
				) : isLoading ? (
					<ul
						className="divide-y"
						aria-busy="true"
						aria-label={t("groups.table.loading")}
					>
						{Array.from({ length: 6 }).map((_, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
							<li key={i} className="flex items-center gap-3 px-4 py-3">
								<Skeleton className="size-4 rounded-sm" />
								<Skeleton className="size-5 rounded-md" />
								<Skeleton className="h-3.5 w-40 max-w-[40%]" />
								<Skeleton className="ml-auto hidden h-5 w-20 md:block" />
								<Skeleton className="hidden h-3.5 w-8 sm:block" />
								<Skeleton className="hidden h-3.5 w-20 lg:block" />
								<Skeleton className="size-6 rounded-md" />
							</li>
						))}
					</ul>
				) : visibleGroups.length === 0 ? (
					debouncedSearchTerm ? (
						<EmptyState
							icon={Search}
							title={t("common.empty.search", { query: debouncedSearchTerm })}
							description={t("groups.table.noresults.hint")}
							action={
								<Button
									variant="outline"
									size="sm"
									onClick={() => setSearchTerm("")}
								>
									<X /> {t("groups2.search.clear")}
								</Button>
							}
						/>
					) : (
						<EmptyState
							icon={FolderKanban}
							title={t("group.list.empty.title")}
							description={t("group.list.empty.desc")}
							action={
								<Button size="sm" onClick={handleNewGroup}>
									<Plus /> {t("group.list.create")}
								</Button>
							}
						/>
					)
				) : (
					<DndContext
						sensors={sensors}
						collisionDetection={closestCenter}
						onDragEnd={handleDndDragEnd}
					>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-10">
										<span className="sr-only">{t("groups2.reorder")}</span>
									</TableHead>
									<TableHead>{t("groups.table.name")}</TableHead>
									<TableHead className="hidden md:table-cell">
										{t("groups.table.category")}
									</TableHead>
									<TableHead className="hidden text-right sm:table-cell">
										{t("groups.table.channels")}
									</TableHead>
									<TableHead className="hidden lg:table-cell">
										{t("groups.table.created")}
									</TableHead>
									<TableHead className="w-12">
										<span className="sr-only">{t("groups.table.actions")}</span>
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								<SortableContext
									items={sortedGroups.map((g) => g.id)}
									strategy={verticalListSortingStrategy}
								>
									{visibleGroups.map((group, idx) => {
										const siblingGroups = groups
											.filter((g) => g.parentId === group.parentId)
											.sort((a, b) => a.order - b.order);
										const currentIndex = siblingGroups.findIndex(
											(g) => g.id === group.id,
										);
										const canMoveUp = currentIndex > 0;
										const canMoveDown = currentIndex < siblingGroups.length - 1;
										const hasChildren = groups.some(
											(g) => g.parentId === group.id,
										);
										const isOrphan =
											!!group.parentId &&
											!groups.some((g) => g.id === group.parentId);

										return (
											<Fragment key={group.id}>
												{adIndices.includes(idx) && <AdRow colSpan={6} />}
												<SortableRow
													group={group}
													canMoveUp={canMoveUp}
													canMoveDown={canMoveDown}
													moveGroup={moveGroup}
													dragLabel={t("groups2.reorder")}
												>
													<TableCell className="max-w-0 w-full">
														<div
															className="flex min-w-0 items-center gap-1.5"
															style={{
																paddingLeft: `${isOrphan ? 0 : group.level * 1.25}rem`,
															}}
														>
															{hasChildren ? (
																<Button
																	variant="ghost"
																	size="icon-sm"
																	className="size-6 shrink-0 text-muted-foreground"
																	onClick={() => toggleExpand(group.id)}
																	aria-expanded={group.expanded}
																	aria-label={
																		group.expanded
																			? t("groups2.collapse")
																			: t("groups2.expand")
																	}
																>
																	{group.expanded ? (
																		<ChevronDown />
																	) : (
																		<ChevronRight />
																	)}
																</Button>
															) : (
																<span className="w-6 shrink-0" />
															)}

															<span className="grid size-6 shrink-0 place-items-center text-muted-foreground">
																<IconViewer icon={group.icon} size={16} />
															</span>
															<Link
																to={`/dashboard/groups/$id`}
																data-tour={
																	idx === 0 ? "first-group-link" : undefined
																}
																params={{ id: group.id }}
																className="min-w-0 truncate font-medium underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
															>
																{group.name}
															</Link>
															{isOrphan && (
																<span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
																	{t("groups.table.subgroup")}
																</span>
															)}
															{group.enableGroupshelf && (
																<Library
																	className="size-3.5 shrink-0 text-muted-foreground"
																	aria-label={t("group.details.shelf")}
																/>
															)}

															<Button
																variant="ghost"
																size="icon-sm"
																className="ml-auto size-7 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-sm:hidden"
																onClick={() => handleAddSubgroup(group.id)}
																aria-label={t("groups.table.addsubgroup.sr")}
																title={t("groups.table.addsubgroup.sr")}
															>
																<Plus />
															</Button>
														</div>
													</TableCell>
													<TableCell className="hidden md:table-cell">
														<Badge variant="outline">
															{groupCategoryLabel(t, group.category)}
														</Badge>
													</TableCell>
													<TableCell className="hidden text-right sm:table-cell">
														{group.channelCount}
													</TableCell>
													<TableCell className="hidden whitespace-nowrap text-muted-foreground lg:table-cell">
														{group.createdAt}
													</TableCell>
													<TableCell className="text-right">
														<DropdownMenu>
															<DropdownMenuTrigger asChild>
																<Button
																	variant="ghost"
																	size="icon-sm"
																	className="text-muted-foreground"
																	aria-label={`${t("groups.table.openmenu")}: ${group.name}`}
																>
																	<MoreHorizontal />
																</Button>
															</DropdownMenuTrigger>
															<DropdownMenuContent align="end" className="w-48">
																<DropdownMenuItem asChild>
																	<Link
																		to={`/dashboard/groups/$id`}
																		params={{ id: group.id }}
																	>
																		<ArrowUpRight />
																		{t("groups.table.viewdetails")}
																	</Link>
																</DropdownMenuItem>
																<DropdownMenuItem asChild>
																	<Link
																		to={`/dashboard/groups/$id/edit`}
																		params={{ id: group.id }}
																	>
																		<Pencil />
																		{t("groups.table.edit")}
																	</Link>
																</DropdownMenuItem>
																<DropdownMenuItem
																	onClick={() => handleAddSubgroup(group.id)}
																>
																	<Plus />
																	{t("groups.table.addsubgroup.menu")}
																</DropdownMenuItem>
																<DropdownMenuSeparator />
																<DropdownMenuItem
																	onClick={() => moveGroup(group, "up")}
																	disabled={
																		!canMoveUp || debouncedSearchTerm !== ""
																	}
																>
																	<ArrowUp />
																	{t("groups.table.moveup")}
																</DropdownMenuItem>
																<DropdownMenuItem
																	onClick={() => moveGroup(group, "down")}
																	disabled={
																		!canMoveDown || debouncedSearchTerm !== ""
																	}
																>
																	<ArrowDown />
																	{t("groups.table.movedown")}
																</DropdownMenuItem>
																<DropdownMenuSeparator />
																<DropdownMenuItem
																	variant="destructive"
																	onClick={() =>
																		handleDeleteGroup(group.id, group.name)
																	}
																	disabled={deleteGroup.isPending}
																>
																	<Trash2 />
																	{t("groups.table.delete")}
																</DropdownMenuItem>
															</DropdownMenuContent>
														</DropdownMenu>
													</TableCell>
												</SortableRow>
											</Fragment>
										);
									})}
								</SortableContext>
							</TableBody>
						</Table>
					</DndContext>
				)}

				{!error && total > 0 && (
					<footer className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
						<p className="text-xs text-muted-foreground tabular">
							{t("groups2.range", {
								from: String(rangeFrom),
								to: String(rangeTo),
								total: String(total),
							})}
						</p>
						<div className="flex items-center gap-3">
							<div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
								<span>{t("groups2.rowsperpage")}</span>
								<Select
									value={itemsPerPage.toString()}
									onValueChange={(value) => {
										setItemsPerPage(Number(value));
										setCurrentPage(1);
									}}
								>
									<SelectTrigger
										className="h-8 w-[70px] text-xs"
										aria-label={t("groups2.rowsperpage")}
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="10">10</SelectItem>
										<SelectItem value="25">25</SelectItem>
										<SelectItem value="50">50</SelectItem>
										<SelectItem value="100">100</SelectItem>
									</SelectContent>
								</Select>
							</div>
							<div className="flex items-center gap-1">
								<Button
									variant="ghost"
									size="icon-sm"
									onClick={() =>
										setCurrentPage((prev) => Math.max(prev - 1, 1))
									}
									disabled={currentPage <= 1}
									aria-label={t("groups2.page.prev")}
								>
									<ChevronLeft />
								</Button>
								{getPaginationPages().map((page, i) =>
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
											onClick={() => setCurrentPage(page as number)}
											aria-current={currentPage === page ? "page" : undefined}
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
									onClick={() =>
										setCurrentPage((prev) => Math.min(prev + 1, totalPages))
									}
									disabled={currentPage >= totalPages}
									aria-label={t("groups2.page.next")}
								>
									<ChevronRight />
								</Button>
							</div>
						</div>
					</footer>
				)}
			</section>

			{user?.canAddGroup === false && (
				<UpgradePlanModal
					open={upgradeModalOpen}
					onOpenChange={setUpgradeModalOpen}
					type="group"
				/>
			)}

			<ConfirmDialog
				open={!!deleteConfirm}
				onOpenChange={(open) => !open && setDeleteConfirm(null)}
				title={t("groups2.delete.title")}
				description={t("groups.table.delete.confirm", {
					name: deleteConfirm?.groupName ?? "",
				})}
				onConfirm={handleConfirmDelete}
				cancelText={t("group.form.cancel")}
				confirmText={t("groups.table.delete")}
				variant="destructive"
			/>
		</>
	);
}
