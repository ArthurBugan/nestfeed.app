import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { GroupsTable } from "@/components/groups-table";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { UpgradePlanModal } from "@/components/upgrade-plan-modal";
import { useUser } from "@/hooks/useQuery/useUser";

export const Route = createFileRoute("/_app/dashboard/groups/")({
	component: GroupsPage,
});

function GroupsPage() {
	const { t } = useLanguage();
	const navigate = useNavigate();
	const { data: user } = useUser();
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

	const handleNewGroup = () => {
		if (user?.canAddGroup === false) {
			setUpgradeModalOpen(true);
		} else {
			navigate({ to: "/dashboard/groups/new", search: { parentId: "" } });
		}
	};

	return (
		<div className="space-y-6">
			<DashboardHeader
				title={t("groups.title")}
				description={t("groups.description")}
				actions={
					<Button
						size="sm"
						type="button"
						onClick={handleNewGroup}
						data-tour="new-group-btn"
					>
						<Plus /> {t("groups.new")}
					</Button>
				}
			/>

			<div className="flex justify-center overflow-hidden ad-slot">
				<ins
					className="adsbygoogle max-w-full"
					style={{
						display: "inline-block",
						width: "728px",
						height: "90px",
					}}
					data-ad-client="ca-pub-4077364511521347"
					data-ad-slot="5153442110"
				/>
			</div>

			<GroupsTable />

			{user?.canAddGroup === false && (
				<UpgradePlanModal
					open={upgradeModalOpen}
					onOpenChange={setUpgradeModalOpen}
					type="group"
				/>
			)}
		</div>
	);
}
