"use client";

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, SearchX } from "lucide-react";
import type React from "react";
import { useEffect, useId, useState } from "react";
import { YoutubeIcon } from "@/components/brand-icons";
import { DashboardHeader } from "@/components/dashboard-header";
import { EmptyState } from "@/components/empty-state";
import { useLanguage } from "@/components/language-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useChannel, useUpdateChannel } from "@/hooks/useQuery/useChannels";

export const Route = createFileRoute("/_app/dashboard/channels/edit/$id/")({
	component: ChannelEditPage,
});

// Previously rendered hard-coded mock channels; now edits the real record.
function ChannelEditPage() {
	const { id } = Route.useParams();
	const { t } = useLanguage();
	const navigate = useNavigate();
	const nameId = useId();
	const urlId = useId();
	const { data: channel, isLoading } = useChannel(id);
	const updateChannel = useUpdateChannel();
	const [name, setName] = useState("");
	const [url, setUrl] = useState("");

	useEffect(() => {
		if (channel) {
			setName(channel.name ?? "");
			setUrl(channel.url ?? "");
		}
	}, [channel]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!channel) return;
		await updateChannel.mutateAsync({
			id: channel.id,
			data: { id: channel.id, name, url },
		});
		navigate({ to: "/dashboard/channels" });
	};

	const header = (
		<DashboardHeader
			title={t("lib2.editchannel.title")}
			description={t("lib2.editchannel.desc")}
			actions={
				<Button variant="outline" size="sm" asChild>
					<Link to="/dashboard/channels">
						<ArrowLeft /> {t("lib2.back")}
					</Link>
				</Button>
			}
		/>
	);

	if (isLoading) {
		return (
			<div className="space-y-6">
				{header}
				<div className="mx-auto max-w-2xl space-y-4 rounded-xl border bg-card p-4 shadow-xs">
					<Skeleton className="h-10 w-56" />
					<Skeleton className="h-9 w-full" />
					<Skeleton className="h-9 w-full" />
				</div>
			</div>
		);
	}

	if (!channel) {
		return (
			<div className="space-y-6">
				{header}
				<div className="rounded-xl border bg-card shadow-xs">
					<EmptyState icon={SearchX} title={t("lib2.changegroup.notfound")} />
				</div>
			</div>
		);
	}

	const saving = updateChannel.isPending;

	return (
		<div className="space-y-6">
			{header}

			<form
				onSubmit={handleSubmit}
				className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-card shadow-xs"
			>
				<div className="flex items-center gap-3 border-b px-4 py-3">
					<Avatar className="size-10 shrink-0 rounded-full border">
						<AvatarImage src={channel.thumbnail || "/placeholder.svg"} alt="" />
						<AvatarFallback className="bg-muted">
							<YoutubeIcon className="size-4 text-muted-foreground" />
						</AvatarFallback>
					</Avatar>
					<div className="min-w-0">
						<p className="truncate text-sm font-semibold">{channel.name}</p>
						<p className="truncate text-xs text-muted-foreground">
							{channel.url}
						</p>
					</div>
				</div>

				<div className="grid gap-4 p-4">
					<div className="grid gap-1.5">
						<Label htmlFor={nameId}>{t("lib2.editchannel.name")}</Label>
						<Input
							id={nameId}
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
						/>
					</div>
					<div className="grid gap-1.5">
						<Label htmlFor={urlId}>{t("lib2.editchannel.url")}</Label>
						<Input
							id={urlId}
							value={url}
							onChange={(e) => setUrl(e.target.value)}
							required
						/>
					</div>
				</div>

				<div className="flex flex-col-reverse gap-2 border-t bg-muted/20 px-4 py-3 sm:flex-row sm:justify-end">
					<Button
						variant="ghost"
						size="sm"
						type="button"
						onClick={() => navigate({ to: "/dashboard/channels" })}
					>
						{t("lib2.cancel")}
					</Button>
					<Button type="submit" size="sm" disabled={saving}>
						{saving && <Loader2 className="animate-spin" />}
						{saving ? t("lib2.saving") : t("lib2.save")}
					</Button>
				</div>
			</form>
		</div>
	);
}
