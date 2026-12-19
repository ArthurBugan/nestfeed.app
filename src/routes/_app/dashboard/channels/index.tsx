import { createFileRoute } from "@tanstack/react-router";
import { AllChannelsTable } from "@/components/all-channels-table";
import { DashboardHeader } from "@/components/dashboard-header";
import { useLanguage } from "@/components/language-provider";
import { PageAdSlot } from "@/components/library-table-kit";

export const Route = createFileRoute("/_app/dashboard/channels/")({
	component: ChannelsPage,
});

function ChannelsPage() {
	const { t } = useLanguage();
	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("dashboard.channels.title")}
				description={t("dashboard.channels.desc")}
			/>
			<PageAdSlot />
			<AllChannelsTable />
		</div>
	);
}
