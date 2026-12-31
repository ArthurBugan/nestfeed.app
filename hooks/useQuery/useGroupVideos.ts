import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { translateNow } from "@/components/language-provider";
import { type ApiResponse, apiClient } from "@/hooks/api/api-client";
import { queryKeys } from "@/hooks/utils/queryKeys";

export interface Video {
	id: string;
	externalId: string;
	title: string;
	description: string;
	thumbnail: string;
	publishedAt: string;
	channelId: string;
	groupId: string;
	contentType: string;
	url: string;
	viewsCount?: number;
	durationSeconds?: number;
	/** A YouTube Short (from the API's /shorts/ check or the duration). */
	isShort?: boolean;
}

/** Which videos the group feed shows: everything, no Shorts, or only Shorts. */
export type VideoKind = "all" | "videos" | "shorts";

export interface GroupVideosResponse {
	data: Video[];
	pagination: {
		total: number;
		page: number;
		limit: number;
		totalPages: number;
	};
}

interface GroupVideosParams {
	page?: number;
	limit?: number;
	search?: string;
	channelId?: string;
	kind?: Exclude<VideoKind, "all">;
}

const getGroupVideos = async (
	groupId: string,
	params: GroupVideosParams = {},
): Promise<GroupVideosResponse> => {
	const searchParams: Record<string, string | number | boolean | undefined> =
		{};
	if (params.page !== undefined) searchParams.page = params.page;
	if (params.limit !== undefined) searchParams.limit = params.limit;
	if (params.search !== undefined) searchParams.search = params.search;
	if (params.channelId !== undefined) searchParams.channelId = params.channelId;
	if (params.kind !== undefined) searchParams.kind = params.kind;

	const response = await apiClient.get<GroupVideosResponse>(
		`/api/v3/groups/${groupId}/videos`,
		searchParams,
	);
	return response;
};

export const useGroupVideos = (
	groupId: string,
	params: GroupVideosParams = {},
) => {
	return useQuery<GroupVideosResponse, Error>({
		queryKey: queryKeys.groupVideos(groupId, params),
		queryFn: () => getGroupVideos(groupId, params),
		staleTime: 5 * 60 * 1000, // 5 minutes
		gcTime: 10 * 60 * 1000, // 10 minutes
		enabled: !!groupId,
	});
};

export { getGroupVideos };

const deleteAllGroupVideos = async (groupId: string): Promise<void> => {
	await apiClient.delete(`/api/v3/groups/${groupId}/videos`);
};

const syncGroupVideos = async (groupId: string): Promise<void> => {
	await apiClient.post(`/api/v3/groups/${groupId}/videos/sync`);
};

export const useDeleteAllGroupVideos = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (groupId: string) => {
			await deleteAllGroupVideos(groupId);
			await syncGroupVideos(groupId);
		},
		onSuccess: (_, groupId) => {
			toast.success(translateNow("groupvideos.toast.cleared"), {
				description: translateNow("groupvideos.toast.cleared.desc"),
			});
			queryClient.invalidateQueries({
				queryKey: queryKeys.groupVideos(groupId),
			});
		},
		onError: (error: Error) => {
			toast.error(translateNow("groupvideos.toast.clear.failed"), {
				description: error.message || translateNow("common.tryagain"),
			});
		},
	});
};
