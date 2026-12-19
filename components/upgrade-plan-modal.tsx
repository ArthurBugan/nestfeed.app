"use client";

import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useUser } from "@/hooks/useQuery/useUser";
import { cn } from "@/lib/utils";

interface UpgradePlanModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	type: "channel" | "group";
}

export function UpgradePlanModal({
	open,
	onOpenChange,
	type,
}: UpgradePlanModalProps) {
	const navigate = useNavigate();
	const { t } = useLanguage();
	const { data: user } = useUser();

	const used = type === "channel" ? user?.channelCount : user?.groupCount;
	const max = type === "channel" ? user?.maxChannels : user?.maxGroups;
	const hasUsage =
		typeof used === "number" && typeof max === "number" && max > 0;
	const pct = hasUsage ? Math.min(100, Math.round((used / max) * 100)) : 0;

	const plans = [
		{
			name: t("landing.pricing.pro.name"),
			price: "$3.99",
			features: [
				t("lp.pricing.pro.f1"),
				t("lp.pricing.pro.f2"),
				t("lp.pricing.pro.f3"),
				t("lp.pricing.pro.f4"),
			],
			recommended: true,
		},
		{
			name: t("landing.pricing.business.name"),
			price: "$9.99",
			features: [
				t("lp.pricing.biz.f1"),
				t("lp.pricing.biz.f2"),
				t("lp.pricing.biz.f3"),
				t("lp.pricing.biz.f4"),
			],
			recommended: false,
		},
	];

	const goToBilling = () => {
		onOpenChange(false);
		navigate({ to: "/dashboard/settings/billing" });
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-xl">
				<DialogHeader>
					<DialogTitle>{t("upgrade.title")}</DialogTitle>
					<DialogDescription>
						{type === "channel"
							? t("upgrade.desc.channels")
							: t("upgrade.desc.groups")}
					</DialogDescription>
				</DialogHeader>

				{hasUsage && (
					<div className="rounded-lg border bg-muted/30 px-3 py-2.5">
						<div className="flex items-center justify-between gap-3 text-xs">
							<span className="text-muted-foreground">
								{user?.planName
									? t("lib2.upgrade.current", { plan: user.planName })
									: null}
							</span>
							<span className="font-medium tabular">
								{t(
									type === "channel"
										? "lib2.upgrade.usage.channels"
										: "lib2.upgrade.usage.groups",
									{ used: String(used), max: String(max) },
								)}
							</span>
						</div>
						<div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
							<div
								className="h-full rounded-full bg-warning"
								style={{ width: `${pct}%` }}
							/>
						</div>
					</div>
				)}

				<div className="grid gap-3 sm:grid-cols-2">
					{plans.map((plan) => (
						<div
							key={plan.name}
							className={cn(
								"rounded-lg border bg-card p-4",
								plan.recommended && "border-primary/50 ring-1 ring-primary/20",
							)}
						>
							<div className="flex items-center justify-between gap-2">
								<h3 className="text-sm font-semibold">{plan.name}</h3>
								{plan.recommended && (
									<Badge variant="success">{t("lp.pricing.popular")}</Badge>
								)}
							</div>
							<p className="mt-2 flex items-baseline gap-1">
								<span className="text-2xl font-semibold tracking-tight tabular">
									{plan.price}
								</span>
								<span className="text-xs text-muted-foreground">
									{t("lp.pricing.month")}
								</span>
							</p>
							<ul className="mt-3 space-y-1.5">
								{plan.features.map((f) => (
									<li key={f} className="flex items-start gap-2 text-sm">
										<Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
										<span className="text-muted-foreground">{f}</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<DialogFooter>
					<Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
						{t("upgrade.cancel")}
					</Button>
					<Button size="sm" onClick={goToBilling}>
						{t("upgrade.button")} <ArrowRight />
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
