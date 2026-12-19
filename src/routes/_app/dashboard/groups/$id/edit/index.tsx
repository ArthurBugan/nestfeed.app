"use client";

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { GroupForm, type GroupFormData } from "@/components/group-form";
import { useLanguage } from "@/components/language-provider";
import { Skeleton } from "@/components/ui/skeleton";
import {
	useGroup,
	useGroups,
	useUpdateGroup,
} from "@/hooks/useQuery/useGroups";

export const Route = createFileRoute("/_app/dashboard/groups/$id/edit/")({
	component: GroupEditPage,
});

function GroupEditPage() {
	const { t } = useLanguage();
	const router = useNavigate();
	const { id } = Route.useParams();
	const { data: groupData } = useGroup(id);
	const { data: groupsData } = useGroups({ limit: 100 });
	const { mutateAsync: updateGroup, isPending: isUpdating } = useUpdateGroup();

	// A group cannot be its own parent.
	const availableParentGroups = (groupsData?.data || []).filter(
		(g) => g.id !== id,
	);

	const handleSubmit = async (data: GroupFormData) => {
		try {
			await updateGroup({
				id,
				data: {
					name: data.name,
					description: data.description,
					category: data.category,
					icon: data.icon,
					parentId: data.parentId === "none" ? undefined : data.parentId,
					enableGroupshelf: data.enableGroupshelf,
				},
			});

			router({ to: "/dashboard/groups/$id", params: { id } });
		} catch (error: any) {
			toast.error(t("group.edit.error"), {
				description: error?.message || t("group.edit.error.desc"),
			});
		}
	};

	return groupData ? (
		<GroupForm
			initialData={{
				name: groupData.name,
				description: groupData.description,
				category: groupData.category,
				icon: groupData.icon,
				parentId: groupData.parentId || undefined,
				enableGroupshelf: groupData.enableGroupshelf || false,
			}}
			groups={availableParentGroups}
			isLoading={isUpdating}
			onSubmit={handleSubmit}
			title={t("group.edit.title")}
			description={t("group.edit.desc")}
			submitLabel={t("group.edit.submit")}
			cancelPath=".."
		/>
	) : (
		<GroupFormSkeleton />
	);
}

function GroupFormSkeleton() {
	return (
		<div className="mx-auto w-full max-w-2xl space-y-6" aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-7 w-40" />
				<Skeleton className="h-4 w-64" />
			</div>
			<div className="space-y-5 rounded-xl border bg-card p-4 shadow-xs sm:p-6">
				{Array.from({ length: 4 }).map((_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton rows
					<div key={i} className="space-y-2">
						<Skeleton className="h-3.5 w-24" />
						<Skeleton className="h-9 w-full" />
					</div>
				))}
			</div>
		</div>
	);
}
