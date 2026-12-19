import { useQuery } from "@tanstack/react-query";
import { type ApiResponse, apiClient } from "@/hooks/api/api-client";
import { queryKeys } from "@/hooks/utils/queryKeys";
import Clarity from "@microsoft/clarity";

// Types for the User
export interface User {
	id: string;
	email: string;
	username: string;
	createdAt: string;
	updatedAt: string;
	planName: string;
	maxChannels: number;
	maxGroups: number;
	canCreateSubgroups: boolean;
	priceMonthly: number;
	priceYearly: number;
	subscriptionStartDate: string;
	subscriptionEndDate: string;
	groupCount: number;
	channelCount: number;
	canAddChannel: boolean;
	canAddGroup: boolean;
}

// Query function to fetch the current user
const getUser = async (): Promise<User> => {
	const response = await apiClient.get<ApiResponse<User>>("api/v3/me");
	// Analytics must never break the user query (ad-blockers stub/ block Clarity).
	try {
		void Promise.resolve(
			Clarity.identify(response.data.id, "", "", response.data.username),
		).catch(() => {});
	} catch {
		// ignore
	}
	return response.data;
};

// React Query hook for fetching the current user
export function useUser() {
	return useQuery({
		queryKey: queryKeys.me(),
		queryFn: () => getUser(),
		staleTime: 5 * 60 * 1000, // 5 minutes
		gcTime: 10 * 60 * 1000, // 10 minutes
	});
}

export { getUser };
