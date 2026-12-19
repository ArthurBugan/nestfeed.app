import { createFileRoute } from "@tanstack/react-router";
import { AppearanceSettings } from "@/components/settings/appearance-settings";

export const Route = createFileRoute("/_app/dashboard/settings/appearance/")({
	component: RouteComponent,
});

function RouteComponent() {
	return <AppearanceSettings />;
}
