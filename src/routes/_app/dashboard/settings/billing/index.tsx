import { createFileRoute } from "@tanstack/react-router";
import { BillingSettings } from "@/components/settings/billing-settings";

export const Route = createFileRoute("/_app/dashboard/settings/billing/")({
	component: RouteComponent,
});

function RouteComponent() {
	return <BillingSettings />;
}
