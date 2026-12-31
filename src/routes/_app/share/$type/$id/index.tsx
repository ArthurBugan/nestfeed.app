"use client";

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Copy, Folder, Link2Off, Users } from "lucide-react";
import { type ReactNode, useState } from "react";
import { CompactHeader } from "@/components/compact-header";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useConsumeShareLink, useShareLink } from "@/hooks/useQuery/useShare";

export const Route = createFileRoute("/_app/share/$type/$id/")({
	component: ShareLinkPage,
});

function ShareLinkPage() {
	const { t } = useLanguage();
	const { id, type } = Route.useParams();
	const router = useNavigate();
	const { data: shareLink, isLoading, error } = useShareLink(id);
	const { mutate: consumeShareLink, isPending: isConsuming } =
		useConsumeShareLink();
	const [isExpired] = useState(false);

	if (isLoading) {
		return (
			<ShareShell>
				<div
					className="overflow-hidden rounded-xl border bg-card shadow-xs"
					aria-busy="true"
				>
					<span className="sr-only">{t("share.loading.desc")}</span>
					<div className="space-y-3 border-b p-5">
						<Skeleton className="h-3 w-24" />
						<Skeleton className="h-6 w-2/3" />
						<Skeleton className="h-4 w-full" />
					</div>
					<div className="space-y-3 p-5">
						{Array.from({ length: 4 }, (_, i) => (
							<div key={i} className="flex items-center gap-3">
								<Skeleton className="size-7 rounded-full" />
								<Skeleton className="h-4 flex-1" />
							</div>
						))}
					</div>
				</div>
			</ShareShell>
		);
	}

	if (error) {
		return (
			<ShareShell>
				<div className="rounded-xl border bg-card p-6 text-center shadow-xs">
					<span className="mx-auto grid size-10 place-items-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
						{isExpired ? <Clock className="size-5" /> : <Link2Off className="size-5" />}
					</span>
					<h1 className="mt-4 text-lg font-semibold tracking-tight">
						{isExpired ? t("share.error.expired") : t("share.error.title")}
					</h1>
					<p className="mt-1.5 text-sm text-muted-foreground">
						{isExpired
							? t("share.error.expired.desc")
							: t("share.error.loading.desc")}
					</p>
					{isExpired && (
						<p className="mt-4 rounded-lg border bg-muted/40 p-3 text-left text-sm text-muted-foreground">
							{t("share.alert.expired")}
						</p>
					)}
					<Button className="mt-6 w-full" onClick={() => router({ to: "/dashboard" })}>
						{t("share.button.dashboard")}
					</Button>
				</div>
			</ShareShell>
		);
	}

	const isCopy = type === "copy";
	const groupName = shareLink?.groupName || t("share.group.unknown");
	const channelCount = shareLink?.channelCount ?? shareLink?.channels?.length ?? 0;

	function handleConsume() {
		consumeShareLink({
			linkCode: id,
			linkType: type,
		});
	}

	return (
		<ShareShell>
			<div className="overflow-hidden rounded-xl border bg-card shadow-xs">
				<header className="border-b p-5">
					<p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
						{isCopy ? t("share.card.copy") : t("share.card.collab")}
					</p>
					<div className="mt-3 flex items-start gap-3">
						<span className="grid size-9 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground">
							<Folder className="size-4" />
						</span>
						<div className="min-w-0">
							<h1 className="truncate text-lg font-semibold tracking-tight">
								{groupName}
							</h1>
							<p className="mt-0.5 text-sm text-muted-foreground">
								{shareLink?.groupDescription || t("share.desc.none")}
							</p>
						</div>
					</div>
				</header>

				<div className="space-y-4 p-5">
					<p className="text-sm text-muted-foreground">
						{isCopy
							? t("share.card.copy.desc", { name: groupName })
							: t("share.card.collab.desc", { name: groupName })}
					</p>

					<div className="overflow-hidden rounded-lg border">
						<div className="flex items-center justify-between border-b bg-muted/40 px-3 py-2 text-xs">
							<span className="font-medium text-muted-foreground">
								{t("share.channels")}
							</span>
							<span className="tabular font-medium">{channelCount}</span>
						</div>
						{shareLink?.channels && shareLink.channels.length > 0 ? (
							<ul className="max-h-56 divide-y overflow-y-auto">
								{shareLink.channels.map((channel) => (
									<li
										key={channel.id}
										className="flex items-center gap-2.5 px-3 py-2 text-sm"
									>
										{channel.thumbnail ? (
											<img
												src={channel.thumbnail}
												alt=""
												loading="lazy"
												className="size-6 shrink-0 rounded-full border object-cover"
											/>
										) : (
											<span className="grid size-6 shrink-0 place-items-center rounded-full border bg-muted text-[10px] font-medium uppercase text-muted-foreground">
												{channel.name?.[0]}
											</span>
										)}
										<span className="truncate">{channel.name}</span>
									</li>
								))}
							</ul>
						) : (
							<p className="px-3 py-4 text-center text-sm text-muted-foreground">
								—
							</p>
						)}
					</div>

					<div className="flex items-start gap-2.5 rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
						{isCopy ? (
							<Copy className="mt-0.5 size-4 shrink-0" />
						) : (
							<Users className="mt-0.5 size-4 shrink-0" />
						)}
						<p>
							{isCopy
								? t("share.copy.alert", { count: String(channelCount) })
								: [
										t("share.permission.alert", {
											permission:
												shareLink?.permission === "view" ||
												shareLink?.permission === "edit" ||
												shareLink?.permission === "admin"
													? t(`share.permission.name.${shareLink.permission}`)
													: shareLink?.permission || "",
										}),
										shareLink?.permission === "view"
											? t("share.permission.view")
											: shareLink?.permission === "edit"
												? t("share.permission.edit")
												: shareLink?.permission === "admin"
													? t("share.permission.admin")
													: "",
									].join("")}
						</p>
					</div>
				</div>

				<footer className="flex flex-col-reverse gap-2 border-t bg-muted/40 px-5 py-3 sm:flex-row sm:justify-end">
					<Button variant="outline" onClick={() => router({ to: "/dashboard" })}>
						{t("share.cancel")}
					</Button>
					<Button onClick={handleConsume} disabled={isConsuming}>
						{isConsuming
							? isCopy
								? t("share.copying")
								: t("share.joining")
							: isCopy
								? t("share.copy.btn")
								: t("share.join")}
					</Button>
				</footer>
			</div>
		</ShareShell>
	);
}

function ShareShell({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-dvh flex-col bg-background">
			<CompactHeader showGetStarted={false} />
			<main className="flex flex-1 items-start justify-center px-4 py-12 sm:items-center sm:py-16">
				<div className="w-full max-w-md">{children}</div>
			</main>
		</div>
	);
}
