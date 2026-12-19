import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/json-ld";
import { LandingPage } from "@/components/landing-page";
import { getLatestGuides } from "@/lib/latest-guides";
import { homeJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/_app/")({
	component: HomePage,
	loader: () => getLatestGuides(),
	head: () => ({
		meta: [{ property: "og:url", content: "https://nestfeed.app" }],
		links: [{ rel: "canonical", href: "https://nestfeed.app" }],
	}),
});

function HomePage() {
	const guides = Route.useLoaderData();
	return (
		<>
			<JsonLd data={homeJsonLd()} />
			<LandingPage guides={guides} />
		</>
	);
}
