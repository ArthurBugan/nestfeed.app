import { createFileRoute } from "@tanstack/react-router";
import { AllWebsitesTable } from "@/components/all-websites-table";
import { DashboardHeader } from "@/components/dashboard-header";
import { useLanguage } from "@/components/language-provider";

export const Route = createFileRoute("/_app/dashboard/websites/")({
	component: WebsitesPage,
});

function WebsitesPage() {
	const { t } = useLanguage();
	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("dashboard.websites.title")}
				description={t("dashboard.websites.desc")}
			/>
			<AllWebsitesTable />
		</div>
	);
}
