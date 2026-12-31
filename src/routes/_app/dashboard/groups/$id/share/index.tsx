"use client";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, Info, LinkIcon, Users } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { toast } from "sonner";
import { DashboardHeader } from "@/components/dashboard-header";
import { groupCategoryLabel } from "@/components/group-form";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGroup } from "@/hooks/useQuery/useGroups";
import { useGenerateShareLink } from "@/hooks/useQuery/useShare";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard/groups/$id/share/")({
	component: ShareGroupPage,
});

function ShareGroupPage() {
	const radioId = useId();
	const { t } = useLanguage();
	const { id } = Route.useParams();
	const { data: groupData, isLoading } = useGroup(id);

	const [activeTab, setActiveTab] = useState("collaborate");
	const [group, setGroup] = useState({
		id: id,
		name: "",
		description: "",
		category: "",
		channelCount: 0,
	});

	const [shareLink, setShareLink] = useState("");
	const [linkCopied, setLinkCopied] = useState(false);
	const [sharePermission, setSharePermission] = useState("view");
	const [copyDestination] = useState("new");
	const generateShareLinkMutation = useGenerateShareLink();

	useEffect(() => {
		if (groupData) {
			setGroup({
				id: groupData.id ?? id,
				name: groupData.name ?? "",
				description: groupData.description ?? "",
				category: groupData.category ?? "",
				channelCount: groupData.channelCount ?? 0,
			});
		}
	}, [groupData, id]);

	const generateShareLink = async () => {
		generateShareLinkMutation.mutate(
			{
				id: group.id,
				linkType: activeTab === "collaborate" ? sharePermission : "copy",
				permission: activeTab === "collaborate" ? sharePermission : "",
			},
			{
				onSuccess: ({ data }) => {
					setShareLink(data?.shareLink || "");
				},
				onError: (error) => {
					toast.error(t("groups2.share.error"), { description: error.message });
				},
			},
		);
	};

	const isGeneratingLink = generateShareLinkMutation.isPending;

	const copyLinkToClipboard = async () => {
		try {
			await navigator.clipboard.writeText(shareLink);
			setLinkCopied(true);
			setTimeout(() => setLinkCopied(false), 2000);
		} catch {
			toast.error(t("groups2.share.copy.error"));
		}
	};

	const permissions = [
		{ value: "view", role: t("role_viewer"), desc: t("perm_view") },
		{ value: "edit", role: t("role_editor"), desc: t("perm_edit") },
		{ value: "admin", role: t("role_admin"), desc: t("perm_admin") },
	];

	const linkField = (hint: string) => (
		<div className="space-y-2">
			<div className="flex gap-2">
				<Input
					value={shareLink}
					readOnly
					aria-label={t("share_link_title")}
					onFocus={(e) => e.currentTarget.select()}
					className="min-w-0 flex-1 font-mono text-xs"
				/>
				<Button variant="outline" onClick={copyLinkToClipboard}>
					{linkCopied ? <Check className="text-primary" /> : <Copy />}
					{linkCopied ? t("copied") : t("copy")}
				</Button>
			</div>
			<p className="text-xs text-muted-foreground">{hint}</p>
		</div>
	);

	const generateButton = (label: string) => (
		<Button onClick={generateShareLink} disabled={isGeneratingLink}>
			<LinkIcon />
			{isGeneratingLink ? t("generating") : label}
		</Button>
	);

	return (
		<div className="space-y-6">
			<DashboardHeader
				title={
					groupData
						? t("groups2.share.title", { name: group.name })
						: t("share_group_title")
				}
				description={t("share_group_description")}
				actions={
					<Button variant="outline" size="sm" asChild>
						<Link to="..">
							<ArrowLeft />
							{t("back_to_group")}
						</Link>
					</Button>
				}
			/>

			<div className="grid gap-6 lg:grid-cols-3">
				<div className="min-w-0 lg:col-span-2">
					<Tabs
						value={activeTab}
						onValueChange={(value) => {
							setActiveTab(value);
							setShareLink("");
						}}
						className="space-y-4"
					>
						<TabsList>
							<TabsTrigger value="collaborate">
								<Users />
								{t("collaborate_tab_title")}
							</TabsTrigger>
							<TabsTrigger value="copy">
								<Copy />
								{t("copy_group_tab_title")}
							</TabsTrigger>
						</TabsList>

						<TabsContent value="collaborate" className="mt-0 space-y-4">
							<section className="rounded-xl border bg-card shadow-xs">
								<header className="border-b px-4 py-3">
									<h2 className="text-sm font-semibold">
										{t("default_permission_title")}
									</h2>
								</header>
								<RadioGroup
									value={sharePermission}
									onValueChange={(v) => {
										setSharePermission(v);
										setShareLink("");
									}}
									className="gap-2 p-4"
									aria-label={t("default_permission_title")}
								>
									{permissions.map((p) => (
										<Label
											key={p.value}
											htmlFor={`${radioId}-${p.value}`}
											className={cn(
												"flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 font-normal transition-colors hover:bg-accent/40",
												sharePermission === p.value &&
													"border-primary/40 bg-primary/5 hover:bg-primary/5",
											)}
										>
											<RadioGroupItem
												value={p.value}
												id={`${radioId}-${p.value}`}
												className="mt-0.5"
											/>
											<span className="space-y-0.5">
												<span className="block text-sm font-medium">{p.role}</span>
												<span className="block text-xs text-muted-foreground">
													{p.desc}
												</span>
											</span>
										</Label>
									))}
								</RadioGroup>
							</section>

							<section className="rounded-xl border bg-card shadow-xs">
								<header className="border-b px-4 py-3">
									<h2 className="text-sm font-semibold">{t("share_link_title")}</h2>
									<p className="mt-0.5 text-xs text-muted-foreground">
										{t("share_link_desc")}
									</p>
								</header>
								<div className="p-4">
									{shareLink
										? linkField(t("join_as", { role: sharePermission }))
										: generateButton(t("groups2.share.generate"))}
								</div>
							</section>
						</TabsContent>

						<TabsContent value="copy" className="mt-0 space-y-4">
							<section className="rounded-xl border bg-card shadow-xs">
								<header className="border-b px-4 py-3">
									<h2 className="text-sm font-semibold">{t("copy_link_title")}</h2>
									<p className="mt-0.5 text-xs text-muted-foreground">
										{t("copy_link_desc")}
									</p>
								</header>
								<div className="space-y-4 p-4">
									<div className="flex items-start gap-2.5 rounded-lg border bg-muted/40 px-3 py-2.5 text-sm">
										<Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
										<p>
											{t("copy_alert_desc", {
												count: String(group.channelCount),
											})}
										</p>
									</div>
									{shareLink
										? linkField(t("copy_alert_info"))
										: generateButton(t("generate_copy_link"))}
								</div>
							</section>
						</TabsContent>
					</Tabs>
				</div>

				<aside className="lg:pt-13">
					<section className="rounded-xl border bg-card shadow-xs lg:sticky lg:top-6">
						<header className="border-b px-4 py-3">
							<h2 className="text-sm font-semibold">{t("group_details_title")}</h2>
						</header>
						<dl className="divide-y text-sm">
							<div className="space-y-1.5 px-4 py-3">
								<div className="flex items-center justify-between gap-2">
									{isLoading ? (
										<Skeleton className="h-4 w-32" />
									) : (
										<dt className="truncate font-medium">{group.name}</dt>
									)}
									{isLoading ? (
										<Skeleton className="h-5 w-16" />
									) : (
										group.category && (
											<Badge variant="secondary">
												{groupCategoryLabel(t, group.category)}
											</Badge>
										)
									)}
								</div>
								{isLoading ? (
									<Skeleton className="h-3.5 w-full" />
								) : (
									group.description && (
										<dd className="text-xs text-muted-foreground">
											{group.description}
										</dd>
									)
								)}
							</div>
							<div className="flex items-center justify-between px-4 py-3">
								<dt className="text-muted-foreground">{t("share.channels")}</dt>
								<dd className="font-medium tabular">
									{isLoading ? <Skeleton className="h-4 w-8" /> : group.channelCount}
								</dd>
							</div>
							<div className="space-y-1 px-4 py-3">
								<dt className="text-xs font-medium">{t("share_settings_title")}</dt>
								<dd className="text-xs text-muted-foreground">
									{activeTab === "collaborate"
										? t("share_settings_collab", {
												permission: sharePermission,
											})
										: t("share_settings_copy", {
												destination: t(`destination_${copyDestination}`),
											})}
								</dd>
							</div>
						</dl>
					</section>
				</aside>
			</div>
		</div>
	);
}
