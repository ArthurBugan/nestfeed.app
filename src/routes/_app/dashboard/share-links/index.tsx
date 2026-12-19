import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, FolderKanban, Plus } from "lucide-react";
import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { EmptyState } from "@/components/empty-state";
import { IconViewer } from "@/components/icon-picker";
import { useLanguage } from "@/components/language-provider";
import { PageAdSlot } from "@/components/library-table-kit";
import { ShareLinksTable } from "@/components/share-links-table";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useGroups } from "@/hooks/useQuery/useGroups";

export const Route = createFileRoute("/_app/dashboard/share-links/")({
	component: ShareLinksPage,
});

function ShareLinksPage() {
	const { t } = useLanguage();
	const navigate = useNavigate();
	const { data: groupsData } = useGroups({ limit: 100 });
	const [open, setOpen] = useState(false);

	const groups = groupsData?.data || [];

	const handleSelectGroup = (groupId: string) => {
		setOpen(false);
		navigate({ to: "/dashboard/groups/$id/share", params: { id: groupId } });
	};

	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("sharelinks.page.title")}
				description={t("sharelinks.page.desc")}
				actions={
					<Dialog open={open} onOpenChange={setOpen}>
						<DialogTrigger asChild>
							<Button size="sm">
								<Plus />
								{t("sharelinks.create")}
							</Button>
						</DialogTrigger>
						<DialogContent className="max-w-md gap-0 p-0">
							<DialogHeader className="border-b px-5 py-4">
								<DialogTitle>{t("sharelinks.select.title")}</DialogTitle>
								<DialogDescription>
									{t("sharelinks.select.desc")}
								</DialogDescription>
							</DialogHeader>
							<div className="max-h-[60vh] overflow-y-auto p-2">
								{groups.length === 0 ? (
									<EmptyState
										icon={FolderKanban}
										title={t("sharelinks.nogroups")}
										className="py-8"
										action={
											<Button size="sm" variant="outline" asChild>
												<Link
													to="/dashboard/groups/new"
													search={{ parentId: undefined }}
													onClick={() => setOpen(false)}
												>
													<Plus /> {t("groups.new")}
												</Link>
											</Button>
										}
									/>
								) : (
									<ul>
										{groups.map((group) => (
											<li key={group.id}>
												<button
													type="button"
													onClick={() => handleSelectGroup(group.id)}
													className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:outline-none"
												>
													<span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground">
														{group.icon ? (
															<IconViewer icon={group.icon} size={16} />
														) : (
															<FolderKanban className="size-4" />
														)}
													</span>
													<span className="min-w-0 flex-1">
														<span className="block truncate text-sm font-medium">
															{group.name}
														</span>
														<span className="block text-xs text-muted-foreground tabular">
															{t("sharelinks.channels", {
																count: String(group.channelCount ?? 0),
															})}
														</span>
													</span>
													<ChevronRight className="size-4 text-muted-foreground/50 group-hover:text-muted-foreground" />
												</button>
											</li>
										))}
									</ul>
								)}
							</div>
						</DialogContent>
					</Dialog>
				}
			/>

			<PageAdSlot />

			<ShareLinksTable onCreate={() => setOpen(true)} />
		</div>
	);
}
