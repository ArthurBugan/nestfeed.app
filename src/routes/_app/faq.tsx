import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { pageHead, SITE_NAME } from "@/lib/seo";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/faq")({
	component: FaqPage,
	head: () =>
		pageHead({
			title: "NestFeed FAQ – Plans, Sharing, Privacy and YouTube Access",
			path: "/faq",
			description:
				"Answers about NestFeed: what it is, Free, Basic and Pro plan limits, how share links work, what it can do with your YouTube account and deleting your data.",
		}),
});

// English source of every question, kept for the FAQPage JSON-LD (structured
// data stays English). The page shows `faq.<id>.q` / `faq.<id>.a` instead.
const FAQS: Array<{ id: string; q: string; a: string }> = [
	{
		id: "what",
		q: "What is NestFeed?",
		a: `${SITE_NAME} is a web app that helps you organize YouTube channels into groups — for example animes, news, fitness or cooking — so your subscriptions stop being an endless feed. You can sync each group's latest videos and share curated collections with a single link.`,
	},
	{
		id: "free",
		q: "Is NestFeed free?",
		a: `You can create an account and organize your channels for free. Paid plans add higher limits and extra management features for creators who run many groups. Current limits are listed on the billing page inside the dashboard.`,
	},
	{
		id: "account",
		q: "Do I need a YouTube account to use it?",
		a: "You can browse shared links without any account. To build your own groups you create a NestFeed account; connecting Google lets us read your subscription list so organizing takes one click instead of manual entry.",
	},
	{
		id: "plans",
		q: "What do the Free, Basic and Pro plans include?",
		a: "Free: up to 3 groups and 20 channels. Basic ($3.99/month or $39.90/year): up to 10 groups and 1,000 channels, plus subgroups and share links. Pro ($9.99/month or $99.90/year): no practical limits on groups or channels. You can upgrade, downgrade or cancel from Settings → Billing at any time.",
	},
	{
		id: "youtube",
		q: "What can NestFeed do with my YouTube account?",
		a: "Only read. When you connect Google, NestFeed asks for the youtube.readonly permission, which lets it list your subscriptions and the latest videos of those channels. It cannot subscribe, unsubscribe, like, comment or upload anything, and you can revoke access at any time from your Google account's security settings.",
	},
	{
		id: "share",
		q: "How do share links work?",
		a: "Every group can be published as a public link. Anyone with the link sees the curated channel list and its latest videos — no login required. You choose whether collaborators can only view or also edit.",
	},
	{
		id: "copy",
		q: "Can I copy someone else's group?",
		a: "Yes. Groupshelf is a catalog of public collections shared by other users; open one, preview it, and copy it into your own dashboard in a couple of clicks. The original stays untouched.",
	},
	{
		id: "languages",
		q: "Which languages does the interface support?",
		a: "English, Portuguese, Spanish and French today. Switch anytime from the sidebar language selector; your choice is remembered between visits.",
	},
	{
		id: "affiliated",
		q: "Is NestFeed affiliated with YouTube or Google?",
		a: "No. NestFeed is an independent tool that uses YouTube's public data via its API to display channel information. All trademarks belong to their respective owners.",
	},
	{
		id: "delete",
		q: "How do I delete my data?",
		a: "You can delete your account from Settings → Account, which removes your groups and profile from our servers. For anything else, contact us and we will respond within 30 days as described in the Privacy Policy.",
	},
];

function FaqPage() {
	const { t } = useLanguage();
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQS.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: { "@type": "Answer", text: f.a },
		})),
	};

	const link =
		"text-foreground underline underline-offset-4 hover:text-primary";

	return (
		<MarketingLayout>
			<script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
			<PageHero
				eyebrow={t("faq.badge")}
				title={t("faq.title")}
				lead={
					<>
						{t("faq.lead")}{" "}
						<Link to="/contact" className={link}>
							{t("faq.lead.link")}
						</Link>
						.
					</>
				}
			/>

			<div className="container mx-auto px-4 py-16 sm:py-20">
				<div className="max-w-3xl">
					{/* Native <details> keeps every answer in the server HTML. */}
					<div className="divide-y overflow-hidden rounded-xl border bg-card shadow-xs">
						{FAQS.map((f, i) => (
							<details key={f.id} className="group" open={i === 0}>
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
									<h2>{t(`faq.${f.id}.q`)}</h2>
									<ChevronDown
										aria-hidden="true"
										className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
									/>
								</summary>
								<p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
									{t(`faq.${f.id}.a`)}
								</p>
							</details>
						))}
					</div>

					<p className="mt-8 text-sm text-muted-foreground">
						{t("faq.footer.privacy")}{" "}
						<Link to="/privacy" className={link}>
							{t("footer.privacy")}
						</Link>{" "}
						{t("faq.footer.changelog")}{" "}
						<Link to="/changelog" className={link}>
							{t("faq.footer.changelog.link")}
						</Link>{" "}
						{t("faq.footer.end")}
					</p>
				</div>
			</div>
		</MarketingLayout>
	);
}
