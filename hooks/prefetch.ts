// Starts dashboard API requests from route loaders, so they run while the
// page's code downloads (or as soon as a link is hovered) instead of after
// the page has rendered. Loaded with a dynamic import: route loaders are not
// code-split, and these query modules would otherwise land in every page's
// main bundle.
import { getTotals } from "@/hooks/useQuery/useDashboard";
import { getGroup, getGroups } from "@/hooks/useQuery/useGroups";
import { getUser } from "@/hooks/useQuery/useUser";
import { queryClient } from "@/hooks/utils/queryClient";
import { queryKeys } from "@/hooks/utils/queryKeys";
import { isSignedIn } from "@/lib/session";

// Same freshness as the hooks, so a prefetched answer is reused, not refetched.
const FIVE_MINUTES = 5 * 60 * 1000;

async function whenSignedIn(run: () => void) {
	// Never call the API for visitors: a 401 would send them to /login.
	if (await isSignedIn()) run();
}

export function prefetchDashboardShell() {
	return whenSignedIn(() => {
		void queryClient.prefetchQuery({
			queryKey: queryKeys.me(),
			queryFn: getUser,
			staleTime: FIVE_MINUTES,
		});
	});
}

export function prefetchDashboardHome() {
	return whenSignedIn(() => {
		void queryClient.prefetchQuery({
			queryKey: ["dashboard-total"],
			queryFn: getTotals,
			staleTime: FIVE_MINUTES,
		});
		void queryClient.prefetchQuery({
			queryKey: queryKeys.groups({ limit: 6 }),
			queryFn: () => getGroups({ limit: 6 }),
			staleTime: FIVE_MINUTES,
		});
	});
}

export function prefetchGroup(id: string) {
	return whenSignedIn(() => {
		void queryClient.prefetchQuery({
			queryKey: queryKeys.group(id),
			queryFn: () => getGroup(id),
			staleTime: FIVE_MINUTES,
		});
	});
}
