import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { translateNow } from "@/components/language-provider";
import { type ApiResponse, apiClient } from "@/hooks/api/api-client";

// Types
export interface CreateCheckoutSessionRequest {
	plan_name: string;
	user_id: string;
}

export interface CheckoutSessionResponse {
	session_id: string;
	checkout_url: string;
}

// API function to create checkout session
const createCheckoutSession = async (
	data: CreateCheckoutSessionRequest,
): Promise<CheckoutSessionResponse> => {
	const response = await apiClient.post<ApiResponse<CheckoutSessionResponse>>(
		"/api/v3/payments",
		data,
	);
	return response.data;
};

// React Query mutation hook for creating checkout sessions
export const useCreateCheckoutSession = () => {
	return useMutation({
		mutationFn: (data: CreateCheckoutSessionRequest) =>
			createCheckoutSession(data),
		onSuccess: (data) => {
			toast.success(translateNow("payment.toast.checkout.created"));
		},
		onError: (error: Error) => {
			toast.error(translateNow("payment.toast.checkout.failed"), {
				description:
					error.message || translateNow("groups.table.delete.error.desc"),
			});
		},
	});
};

// API function to cancel subscription
const cancelSubscription = async (): Promise<void> => {
	await apiClient.post("/api/v3/payments/cancel");
};

// React Query mutation hook for canceling subscription
export const useCancelSubscription = () => {
	return useMutation({
		mutationFn: cancelSubscription,
		onSuccess: () => {
			toast.success(translateNow("payment.toast.cancel.success"));
		},
		onError: (error: Error) => {
			toast.error(translateNow("payment.toast.cancel.failed"), {
				description:
					error.message || translateNow("groups.table.delete.error.desc"),
			});
		},
	});
};
