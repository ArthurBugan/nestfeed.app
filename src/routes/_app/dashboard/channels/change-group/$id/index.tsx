"use client";

import { createFileRoute } from "@tanstack/react-router";
import { YoutubeIcon } from "@/components/brand-icons";
import { ChangeGroupForm } from "@/components/change-group-form";

export const Route = createFileRoute(
	"/_app/dashboard/channels/change-group/$id/",
)({
	component: ChangeGroupPage,
});

function ChangeGroupPage() {
	const { id } = Route.useParams();
	return (
		<ChangeGroupForm
			id={id}
			backTo="/dashboard/channels"
			fallbackIcon={YoutubeIcon}
		/>
	);
}
