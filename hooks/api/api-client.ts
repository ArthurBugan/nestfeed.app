import { toast } from "sonner";
import { translateNow } from "@/components/language-provider";

type ApiResponse<T> = {
	data: T;
	message?: string;
};

type ApiError = {
	message: string;
	status: number;
	errors?: Record<string, string[]>;
};

class ApiClient {
	private baseURL: string;
	private defaultHeaders: Record<string, string>;

	constructor(baseURL: string = "/api") {
		this.baseURL = baseURL;
		this.defaultHeaders = {};
	}

	private async request<T>(
		endpoint: string,
		options: RequestInit = {},
	): Promise<T> {
		const url = `${this.baseURL}${endpoint}`;

		const userIdHeader = (() => {
			try {
				const u = localStorage.getItem("user");
				if (u) {
					const parsed = JSON.parse(u);
					if (parsed?.id) return { "x-correlation-id": parsed.id };
				}
			} catch (_) {}
			return {};
		})();

		// Only JSON bodies get a Content-Type. A GET with
		// "Content-Type: application/json" is not a "simple" cross-origin
		// request, so the browser would send a CORS preflight before each one.
		// FormData bodies must let the browser set the multipart boundary.
		const contentType: Record<string, string> =
			typeof options.body === "string"
				? { "Content-Type": "application/json" }
				: {};

		const config: RequestInit = {
			...options,
			credentials: "include",
			headers: {
				...contentType,
				...this.defaultHeaders,
				...userIdHeader,
				...((options.headers as Record<string, string>) || {}),
			} as Record<string, string>,
		};

		try {
			const response = await fetch(url, config);

			if (!response.ok) {
				if (response.status === 401) {
					toast.error(translateNow("api.error.session"));
					setTimeout(() => {
						window.location.href = "/login";
						throw new Error("Unauthorized"); // Stop further processing
					}, 3000);
				}
				const errorData = await response.json().catch(() => ({
					message: translateNow("api.error.generic"),
				}));

				const apiError: ApiError = {
					message: errorData.message || `HTTP ${response.status}`,
					status: response.status,
					errors: errorData.errors,
				};

				throw apiError;
			}

			const data = await response.json();
			return data;
		} catch (error) {
			if (error instanceof TypeError) {
				// Network error
				throw {
					message: translateNow("api.error.network"),
					status: 0,
				} as ApiError;
			}
			throw error;
		}
	}

	// GET request
	async get<T>(
		endpoint: string,
		params?: Record<string, string | number | boolean | undefined>,
	): Promise<T> {
		const url = new URL(endpoint, this.baseURL);
		if (params) {
			Object.entries(params).forEach(([key, value]) => {
				if (value !== undefined && value !== null && value !== "") {
					if (typeof value === "number") {
						url.searchParams.set(key, String(value));
					} else if (typeof value === "boolean") {
						url.searchParams.set(key, String(value));
					} else {
						url.searchParams.set(key, value);
					}
				}
			});
		}

		return this.request<T>(url.pathname + url.search);
	}

	// POST request
	async post<T>(endpoint: string, data?: unknown): Promise<T> {
		return this.request<T>(endpoint, {
			method: "POST",
			body: data ? JSON.stringify(data) : undefined,
		});
	}

	async postFormData<T>(endpoint: string, data?: FormData): Promise<T> {
		// No Content-Type: the browser adds multipart/form-data with the
		// boundary the server needs to parse the body.
		return this.request<T>(endpoint, {
			method: "POST",
			body: data,
		});
	}

	// PUT request
	async put<T>(endpoint: string, data?: unknown): Promise<T> {
		return this.request<T>(endpoint, {
			method: "PUT",
			body: data ? JSON.stringify(data) : undefined,
		});
	}

	// PATCH request
	async patch<T>(endpoint: string, data?: unknown): Promise<T> {
		return this.request<T>(endpoint, {
			method: "PATCH",
			body: data ? JSON.stringify(data) : undefined,
		});
	}

	// DELETE request
	async delete<T>(endpoint: string): Promise<T> {
		return this.request<T>(endpoint, {
			method: "DELETE",
		});
	}

	// Set authorization token
	setAuthToken(token: string) {
		this.defaultHeaders.Authorization = `Bearer ${token}`;
	}

	// Remove authorization token
	removeAuthToken() {
		delete this.defaultHeaders.Authorization;
	}

	// Set custom header
	setHeader(key: string, value: string) {
		this.defaultHeaders[key] = value;
	}

	// Remove custom header
	removeHeader(key: string) {
		delete this.defaultHeaders[key];
	}
}

export const apiClient = new ApiClient(import.meta.env.VITE_BASE_URL);
export { ApiClient, type ApiError, type ApiResponse };
