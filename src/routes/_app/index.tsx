import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/json-ld";
import { LandingPage } from "@/components/landing-page";
import { getLatestGuides } from "@/lib/latest-guides";
import { homeJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/")({
	component: HomePage,
	loader: () => getLatestGuides(),
	head: () =>
		pageHead({
			title: "NestFeed – Organize YouTube Subscriptions into Groups",
			path: "/",
			description:
				"Sort your YouTube subscriptions into groups and nested folders, see the latest videos per topic and share curated channel lists with one link. Free to start.",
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
