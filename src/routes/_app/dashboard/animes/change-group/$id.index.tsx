"use client";

import { createFileRoute } from "@tanstack/react-router";
import { Tv } from "lucide-react";
import { ChangeGroupForm } from "@/components/change-group-form";

export const Route = createFileRoute(
	"/_app/dashboard/animes/change-group/$id/",
)({
	component: ChangeGroupPage,
});

function ChangeGroupPage() {
	const { id } = Route.useParams();
	return (
		<ChangeGroupForm id={id} backTo="/dashboard/animes" fallbackIcon={Tv} />
	);
}
