import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/_app/")({
	component: HomePage,
	head: () => ({
		meta: [{ property: "og:url", content: "https://nestfeed.app" }],
		links: [{ rel: "canonical", href: "https://nestfeed.app" }],
	}),
});

function HomePage() {
	return <LandingPage />;
}
