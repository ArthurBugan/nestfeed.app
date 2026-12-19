import { createFileRoute } from "@tanstack/react-router";
import { LifeBuoy, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { MarketingLayout, PageHero } from "./-marketing";

export const Route = createFileRoute("/_app/contact")({
	component: ContactPage,
	head: () => ({
		meta: [
			{ title: "Contact – NestFeed" },
			{
				name: "description",
				content:
					"Get in touch with the NestFeed team: email us, join our Discord community or browse the help center for support.",
			},
		],
		links: [{ rel: "canonical", href: "https://nestfeed.app/contact" }],
	}),
});

const CHANNELS = [
	{
		icon: Mail,
		titleKey: "contact.email.title",
		descKey: "contact.email.desc",
		href: "mailto:admin@nestfeed.app",
		buttonKey: "contact.email.button",
	},
	{
		icon: MessageCircle,
		titleKey: "contact.community.title",
		descKey: "contact.community.desc",
		href: "https://discord.gg/Hp4MvPanwr",
		buttonKey: "contact.community.button",
	},
	{
		icon: LifeBuoy,
		titleKey: "contact.help.title",
		descKey: "contact.help.desc",
		href: "/support",
		buttonKey: "contact.help.button",
	},
];

function ContactPage() {
	const { t } = useLanguage();

	return (
		<MarketingLayout>
			<PageHero
				eyebrow={t("contact.badge")}
				title={t("contact.title")}
				lead={t("contact.subtitle")}
			/>

			<div className="container mx-auto px-4 py-16 sm:py-20">
				<div className="grid overflow-hidden rounded-xl border bg-card shadow-xs md:grid-cols-3">
					{CHANNELS.map(
						({ icon: Icon, titleKey, descKey, href, buttonKey }, i) => {
							const external = href.startsWith("http");
							return (
								<div
									key={titleKey}
									className={
										"flex flex-col gap-3 p-6" +
										(i > 0 ? " border-t md:border-t-0 md:border-l" : "")
									}
								>
									<span className="grid size-9 place-items-center rounded-md border bg-background text-muted-foreground">
										<Icon className="size-4" aria-hidden="true" />
									</span>
									<h2 className="pt-1 text-sm font-semibold">{t(titleKey)}</h2>
									<p className="flex-1 text-sm leading-relaxed text-muted-foreground">
										{t(descKey)}
									</p>
									<div>
										<Button variant="outline" size="sm" asChild>
											<a
												href={href}
												target={external ? "_blank" : undefined}
												rel={external ? "noopener noreferrer" : undefined}
											>
												{t(buttonKey)}
											</a>
										</Button>
									</div>
								</div>
							);
						},
					)}
				</div>
				<p className="mt-6 text-sm text-muted-foreground">
					{t("contact.response")}
				</p>
			</div>
		</MarketingLayout>
	);
}
