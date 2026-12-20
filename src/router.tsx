import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		// Start loading a page's code (and loader data) when a link is hovered
		// or touched, so the click itself feels instant.
		defaultPreload: "intent",
		// Data freshness is React Query's job (see hooks/utils/queryClient.ts);
		// the router should always ask it rather than keep its own cache.
		defaultPreloadStaleTime: 0,
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
