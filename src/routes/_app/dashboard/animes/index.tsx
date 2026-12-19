import { createFileRoute } from "@tanstack/react-router";
import { AllAnimesTable } from "@/components/all-animes-table";
import { DashboardHeader } from "@/components/dashboard-header";
import { useLanguage } from "@/components/language-provider";
import { PageAdSlot } from "@/components/library-table-kit";

export const Route = createFileRoute("/_app/dashboard/animes/")({
	component: AnimeChannelsPage,
});

function AnimeChannelsPage() {
	const { t } = useLanguage();
	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("dashboard.animes.title")}
				description={t("dashboard.animes.desc")}
			/>
			<PageAdSlot />
			<AllAnimesTable />
		</div>
	);
}
