import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/dashboard/animes/edit/$id/")({
	component: RouteComponent,
});

// Animes have no editable fields beyond their group: send users to the
// change-group screen instead of the old "Hello" placeholder.
function RouteComponent() {
	const { id } = Route.useParams();
	return (
		<Navigate to="/dashboard/animes/change-group/$id" params={{ id }} replace />
	);
}
