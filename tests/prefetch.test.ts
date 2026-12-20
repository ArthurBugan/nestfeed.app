import { beforeEach, describe, expect, it, mock } from "bun:test";

let signedIn = false;
const getUser = mock(async () => ({ id: "u1" }));
const getTotals = mock(async () => ({ groups: 1 }));
const getGroups = mock(async () => ({ data: [] }));
const getGroup = mock(async (id: string) => ({ id }));

mock.module("@/lib/session", () => ({
	isSignedIn: async () => signedIn,
	useSignedIn: () => signedIn,
	resetSessionHint: () => {},
}));
mock.module("@/hooks/useQuery/useUser", () => ({ getUser }));
mock.module("@/hooks/useQuery/useDashboard", () => ({ getTotals }));
mock.module("@/hooks/useQuery/useGroups", () => ({ getGroups, getGroup }));

const { queryClient } = await import("@/hooks/utils/queryClient");
const prefetch = await import("@/hooks/prefetch");

const settle = () => new Promise((resolve) => setTimeout(resolve, 10));

describe("dashboard prefetch", () => {
	beforeEach(() => {
		queryClient.clear();
		for (const fn of [getUser, getTotals, getGroups, getGroup]) fn.mockClear();
	});

	it("never calls the API for visitors", async () => {
		signedIn = false;
		await prefetch.prefetchDashboardShell();
		await prefetch.prefetchDashboardHome();
		await prefetch.prefetchGroup("g1");
		await settle();
		for (const fn of [getUser, getTotals, getGroups, getGroup]) {
			expect(fn).not.toHaveBeenCalled();
		}
	});

	it("fills the same cache entries the page hooks read", async () => {
		signedIn = true;
		await prefetch.prefetchDashboardShell();
		await prefetch.prefetchDashboardHome();
		await prefetch.prefetchGroup("g1");
		await settle();
		expect(queryClient.getQueryData(["me"])).toEqual({ id: "u1" });
		expect(queryClient.getQueryData(["dashboard-total"])).toEqual({
			groups: 1,
		});
		expect(getGroups).toHaveBeenCalledWith({ limit: 6 });
		expect(queryClient.getQueryData(["group", "g1"])).toEqual({ id: "g1" });
	});

	it("does not refetch data that is still fresh", async () => {
		signedIn = true;
		await prefetch.prefetchDashboardShell();
		await settle();
		await prefetch.prefetchDashboardShell();
		await settle();
		expect(getUser).toHaveBeenCalledTimes(1);
	});
});
