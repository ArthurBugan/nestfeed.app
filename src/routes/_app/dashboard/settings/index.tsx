import { createFileRoute, redirect } from "@tanstack/react-router";

// /dashboard/settings has no page of its own; land on the first tab.
export const Route = createFileRoute("/_app/dashboard/settings/")({
	beforeLoad: () => {
		throw redirect({ to: "/dashboard/settings/billing", replace: true });
	},
});
