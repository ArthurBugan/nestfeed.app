import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { translateNow } from "@/components/language-provider";
import { type ApiResponse, apiClient } from "@/hooks/api/api-client";
import { resetSessionHint } from "@/lib/session";

// Types
export type LoginCredentials = {
	email: string;
	password: string;
};

export type RegisterCredentials = {
	name: string;
	email: string;
	password: string;
	encryptedPassword: string;
};

export type LoginResponse = {
	user: {
		id: string;
		email: string;
		name: string;
	};
	token?: string;
};

export type RegisterResponse = {
	user: {
		id: string;
		email: string;
		name: string;
	};
	token?: string;
	message: string;
};

export type ForgotPasswordRequest = {
	email: string;
	encrypted_password: string;
};

export type ForgotPasswordResponse = {
	message: string;
	success: boolean;
};

// API Functions
const loginUser = async (
	credentials: LoginCredentials,
): Promise<LoginResponse> => {
	const response = await apiClient.post<ApiResponse<LoginResponse>>(
		"/authorize",
		credentials,
	);

	if (response?.data?.token) {
		localStorage.setItem("authToken", response.data.token);
		apiClient.setAuthToken(response.data.token);
	}

	return response.data;
};

const registerUser = async (
	credentials: RegisterCredentials,
): Promise<RegisterResponse> => {
	const response = await apiClient.post<ApiResponse<RegisterResponse>>(
		"/registration",
		credentials,
	);

	if (response?.data?.token) {
		localStorage.setItem("authToken", response.data.token);
		apiClient.setAuthToken(response.data.token);
	}

	return response.data;
};

const forgotPassword = async (
	data: ForgotPasswordRequest,
): Promise<ForgotPasswordResponse> => {
	const response = await apiClient.post<ApiResponse<ForgotPasswordResponse>>(
		"/forget-password",
		data,
	);

	return response.data;
};

// Mutation Hooks
export const useLoginMutation = () => {
	const navigate = useNavigate();

	return useMutation({
		mutationFn: (credentials: LoginCredentials) => loginUser(credentials),
		onSuccess: (data) => {
			// Store user data in localStorage or context
			localStorage.setItem("user", JSON.stringify(data.user));
			if (data?.token) {
				localStorage.setItem("authToken", data.token);
			}

			void import("@/lib/openobserve").then((m) => m.setOpenObserveUser());

			// The header asked for the session before login; ask again.
			resetSessionHint();
			navigate({ to: "/dashboard" });
		},
		onError: (error) => {
			console.error("Login failed:", error);
			throw error; // Re-throw to let component handle the error
		},
	});
};

export const useRegisterMutation = () => {
	const navigate = useNavigate();

	return useMutation({
		mutationFn: (credentials: RegisterCredentials) => registerUser(credentials),
		onSuccess: (data) => {
			resetSessionHint();
			navigate({ to: "/dashboard" });
		},
		onError: (error) => {
			console.error("Registration failed:", error);
			throw error; // Re-throw to let component handle the error
		},
	});
};

export const useForgotPasswordMutation = () => {
	const navigate = useNavigate();

	return useMutation({
		mutationFn: (data: ForgotPasswordRequest) => forgotPassword(data),
		onSuccess: (data, variables) => {
			// Navigate to success page with email parameter
			navigate({
				to: "/forgot-password/success/$email",
				params: { email: encodeURIComponent(variables.email) },
			});
		},
		onError: (error) => {
			console.error("Forgot password request failed:", error);
			throw error; // Re-throw to let component handle the error
		},
	});
};

export type SubscriptionConfirmRequest = {
	token: string;
};

export type SubscriptionConfirmResponse = {
	success: boolean;
	message: string;
};

const confirmSubscription = async (
	data: SubscriptionConfirmRequest,
): Promise<SubscriptionConfirmResponse> => {
	const response = await apiClient.post<
		ApiResponse<SubscriptionConfirmResponse>
	>(`/subscription/confirm/${data.token}`, {});

	return response.data;
};

export type DeleteAccountResponse = {
	success: boolean;
};

const deleteAccount = async (): Promise<DeleteAccountResponse> => {
	const response =
		await apiClient.delete<ApiResponse<DeleteAccountResponse>>("/account");
	return response.data;
};

export const useDeleteAccountMutation = () => {
	const navigate = useNavigate();
	return useMutation({
		mutationFn: () => deleteAccount(),
		onSuccess: () => {
			localStorage.removeItem("authToken");
			localStorage.removeItem("user");
			navigate({ to: "/" });
		},
		onError: (error) => {
			console.error("Delete account failed:", error);
			throw error;
		},
	});
};

export type UpdatePasswordRequest = {
	password: string;
	passwordConfirmation: string;
};

export type UpdatePasswordResponse = {
	success: boolean;
};

const updatePassword = async (
	data: UpdatePasswordRequest,
): Promise<UpdatePasswordResponse> => {
	const response = await apiClient.patch<ApiResponse<UpdatePasswordResponse>>(
		"/auth/update_password",
		data,
	);
	return response.data;
};

export const useUpdatePasswordMutation = () => {
	return useMutation({
		mutationFn: (data: UpdatePasswordRequest) => updatePassword(data),
		onSuccess: (data) => {
			toast.success(translateNow("auth.toast.password.updated"));
		},
		onError: (error) => {
			toast.error(error.message ?? translateNow("auth.toast.password.failed"));
		},
	});
};

export const useConfirmSubscriptionMutation = () => {
	return useMutation({
		mutationFn: (data: SubscriptionConfirmRequest) => confirmSubscription(data),
		onSuccess: (data) => {
			toast.success(translateNow("auth.toast.subscription.confirmed"));
		},
		onError: (error) => {
			toast.error(
				error.message ?? translateNow("auth.toast.subscription.failed"),
			);
		},
	});
};

export {
	confirmSubscription,
	deleteAccount,
	forgotPassword,
	loginUser,
	registerUser,
	updatePassword,
};
