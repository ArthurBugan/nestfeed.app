"use client";

import { DodoPayments as DodoPaymentsCheckout } from "dodopayments-checkout";
import { AlertTriangle, Check, ExternalLink, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import { SettingsSection } from "@/components/settings/settings-section";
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
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	useCancelSubscription,
	useCreateCheckoutSession,
} from "@/hooks/mutations/usePaymentMutations";
import { useDashboardTotal } from "@/hooks/useQuery/useDashboard";
import { useInvoices } from "@/hooks/useQuery/useInvoices";
import { useUser } from "@/hooks/useQuery/useUser";
import { cn } from "@/lib/utils";

// Payment statuses with a translated label; any other shows as sent.
const INVOICE_STATUSES = ["succeeded", "failed", "cancelled", "processing"];

export function BillingSettings() {
	const { t, language } = useLanguage();
	const locale = localeOf(language);
	const { data: user, refetch } = useUser();
	const { data: dashboardTotal, isLoading } = useDashboardTotal();
	const createCheckoutSessionMutation = useCreateCheckoutSession();
	const cancelSubscriptionMutation = useCancelSubscription();
	const [showCancelDialog, setShowCancelDialog] = useState(false);
	const { data: invoicesData, isLoading: invoicesLoading } = useInvoices();
	const invoices = invoicesData || [];
	useEffect(() => {
		DodoPaymentsCheckout.Initialize({
			// Live payments by default; set VITE_DODO_MODE=test locally to use
			// Dodo's sandbox (the API must create test checkout sessions too).
			mode: import.meta.env.VITE_DODO_MODE === "test" ? "test" : "live",
			displayType: "overlay",
		});
	}, []);

	const currentPlan = user?.planName || "Free";
	const isFreePlan = currentPlan.toLowerCase() === "free";

	const validDate = (v?: string) =>
		v && v !== "1970-01-01T00:00:00Z" && !Number.isNaN(Date.parse(v))
			? new Date(v)
			: null;
	const fmt = (d: Date) =>
		d.toLocaleDateString(locale, {
			month: "long",
			day: "numeric",
			year: "numeric",
		});

	const endDate = validDate(user?.subscriptionEndDate);
	const subscriptionEndDate = endDate ? fmt(endDate) : null;

	// Next renewal = next monthly anniversary of the subscription start.
	// Only shown when we actually know the start date (no invented dates).
	const startDate = validDate(user?.subscriptionStartDate);
	let nextBillingDate: string | null = null;
	if (!isFreePlan && startDate) {
		const next = new Date(startDate);
		const now = Date.now();
		for (let i = 0; i < 600 && next.getTime() <= now; i++) {
			next.setMonth(next.getMonth() + 1);
		}
		nextBillingDate = fmt(next);
	}

	const usage = {
		groups: { used: dashboardTotal?.groups || 0, limit: user?.maxGroups || 3 },
		channels: {
			used: dashboardTotal?.channels || 0,
			limit: user?.maxChannels || 20,
		},
	};

	const plans = [
		{
			name: "Free",
			label: t("billing.free.name"),
			price: "$0",
			rank: 0,
			current: isFreePlan,
			features: [
				t("lp.pricing.free.f1"),
				t("lp.pricing.free.f2"),
				t("lp.pricing.free.f3"),
			],
		},
		{
			name: "Basic",
			label: t("billing.basic.name"),
			price: "$3.99",
			rank: 1,
			current: currentPlan.includes("Basic"),
			features: [
				t("lp.pricing.pro.f1"),
				t("lp.pricing.pro.f2"),
				t("lp.pricing.pro.f3"),
				t("lp.pricing.pro.f4"),
			],
		},
		{
			name: "Pro",
			label: t("billing.pro.name"),
			price: "$9.99",
			rank: 2,
			current: currentPlan.includes("Pro"),
			features: [
				t("lp.pricing.biz.f1"),
				t("lp.pricing.biz.f2"),
				t("lp.pricing.biz.f3"),
			],
		},
	];

	const currentPlanDetails = plans.find((p) => p.current);
	const currentRank = currentPlanDetails?.rank ?? 0;

	const handleCancelSubscription = async () => {
		try {
			await cancelSubscriptionMutation.mutateAsync();
			setShowCancelDialog(false);
			refetch();
		} catch (error) {
			console.error("Failed to cancel subscription:", error);
		}
	};

	const handleCheckout = async (planName: string) => {
		try {
			const checkoutSession = await createCheckoutSessionMutation.mutateAsync({
				plan_name: planName,
				user_id: user?.id || "",
			});
			await DodoPaymentsCheckout.Checkout.open({
				checkoutUrl: checkoutSession.checkout_url,
			});
		} catch (error) {
			console.error("Failed to create checkout session:", error);
		}
	};

	const invoiceStatusLabel = (status: string) =>
		INVOICE_STATUSES.includes(status)
			? t(`pages2.billing.status.${status}`)
			: status.replace(/_/g, " ");

	const usageRows = [
		{ label: t("billing.groups.label"), ...usage.groups },
		{ label: t("billing.channels.label"), ...usage.channels },
	];

	return (
		<>
			{/* Current plan + usage */}
			<SettingsSection
				title={t("billing.current")}
				footer={
					!isFreePlan ? (
						<Button
							size="sm"
							variant="outline"
							className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
							onClick={() => setShowCancelDialog(true)}
							disabled={cancelSubscriptionMutation.isPending}
						>
							{cancelSubscriptionMutation.isPending
								? t("billing.canceling")
								: t("billing.cancel")}
						</Button>
					) : undefined
				}
			>
				<div className="flex flex-wrap items-end justify-between gap-4 px-4 py-4">
					<div className="space-y-1">
						<div className="flex items-center gap-2">
							<span className="text-lg font-semibold tracking-tight">
								{currentPlanDetails?.label ?? currentPlan}
							</span>
							<Badge variant={isFreePlan ? "secondary" : "success"}>
								{t("billing.current.badge")}
							</Badge>
						</div>
						{(subscriptionEndDate || nextBillingDate) && (
							<p className="text-xs text-muted-foreground">
								{subscriptionEndDate
									? t("billing.ends", { date: subscriptionEndDate })
									: t("billing.billed", { date: nextBillingDate ?? "" })}
							</p>
						)}
					</div>
					<p className="tabular text-2xl font-semibold tracking-tight">
						{user?.priceMonthly ? `$${user.priceMonthly}` : "$0"}
						<span className="ml-0.5 text-sm font-normal text-muted-foreground">
							{t("billing.month")}
						</span>
					</p>
				</div>
				<div className="space-y-4 px-4 py-4">
					<h3 className="text-xs font-medium text-muted-foreground">
						{t("billing.usage")}
					</h3>
					{isLoading ? (
						<div className="space-y-4">
							<Skeleton className="h-6 w-full" />
							<Skeleton className="h-6 w-full" />
						</div>
					) : (
						usageRows.map((r) => {
							const pct =
								r.limit > 0 ? Math.min(100, (r.used / r.limit) * 100) : 0;
							return (
								<div key={r.label} className="space-y-1.5">
									<div className="flex justify-between text-sm">
										<span>{r.label}</span>
										<span
											className={cn(
												"tabular text-muted-foreground",
												pct >= 90 && "text-warning",
											)}
										>
											{r.used} / {r.limit}
										</span>
									</div>
									<Progress value={pct} />
								</div>
							);
						})
					)}
				</div>
			</SettingsSection>

			{/* Plans */}
			<section className="space-y-3">
				<h2 className="text-sm font-semibold">{t("billing.plans")}</h2>
				<div className="grid gap-3 sm:grid-cols-3">
					{plans.map((plan) => (
						<div
							key={plan.name}
							className={cn(
								"flex flex-col rounded-xl border bg-card p-4 shadow-xs",
								plan.current && "border-primary/50 ring-1 ring-primary/20",
							)}
						>
							<div className="flex items-center justify-between gap-2">
								<h3 className="text-sm font-semibold">{plan.label}</h3>
								{plan.current && (
									<Badge variant="success">{t("billing.current.badge")}</Badge>
								)}
							</div>
							<p className="mt-2 tabular text-2xl font-semibold tracking-tight">
								{plan.price}
								<span className="ml-0.5 text-xs font-normal text-muted-foreground">
									{t("billing.month")}
								</span>
							</p>
							<ul className="mt-4 mb-5 flex-1 space-y-2 text-sm">
								{plan.features.map((f) => (
									<li key={f} className="flex items-start gap-2">
										<Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
										<span className="text-muted-foreground">{f}</span>
									</li>
								))}
							</ul>
							<Button
								size="sm"
								className="w-full"
								variant={
									plan.current || plan.rank < currentRank
										? "outline"
										: "default"
								}
								disabled={
									plan.current || createCheckoutSessionMutation.isPending
								}
								onClick={() => handleCheckout(plan.name)}
							>
								{plan.current
									? t("billing.current.badge")
									: t("billing.change")}
							</Button>
						</div>
					))}
				</div>
			</section>

			{/* History */}
			<SettingsSection title={t("billing.history")}>
				{invoicesLoading ? (
					<div className="space-y-2 p-4">
						<Skeleton className="h-8 w-full" />
						<Skeleton className="h-8 w-full" />
						<Skeleton className="h-8 w-full" />
					</div>
				) : invoices.length === 0 ? (
					<EmptyState
						icon={FileText}
						title={t("pages2.billing.noinvoices")}
						description={t("pages2.billing.noinvoices.desc")}
						className="border-0 shadow-none"
					/>
				) : (
					<div className="overflow-x-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="pl-4">
										{t("pages2.billing.date")}
									</TableHead>
									<TableHead>{t("pages2.billing.customer")}</TableHead>
									<TableHead>{t("pages2.billing.amount")}</TableHead>
									<TableHead>{t("pages2.billing.status")}</TableHead>
									<TableHead className="pr-4 text-right">
										<span className="sr-only">
											{t("pages2.billing.invoice")}
										</span>
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{invoices.map((inv) => (
									<TableRow key={inv.paymentId}>
										<TableCell className="whitespace-nowrap pl-4 font-mono text-xs">
											{new Date(inv.createdAt).toLocaleDateString(locale)}
										</TableCell>
										<TableCell>
											<div className="flex flex-col">
												<span className="font-medium">{inv.customerName}</span>
												<span className="text-xs text-muted-foreground">
													{inv.customerEmail}
												</span>
											</div>
										</TableCell>
										<TableCell className="tabular whitespace-nowrap font-medium">
											{inv.currency}{" "}
											{(inv.totalAmount / 100).toLocaleString(locale, {
												minimumFractionDigits: 2,
												maximumFractionDigits: 2,
											})}
										</TableCell>
										<TableCell>
											<Badge
												variant={
													inv.refundStatus
														? "outline"
														: inv.status === "succeeded"
															? "success"
															: inv.status === "failed"
																? "destructive"
																: "outline"
												}
												className="capitalize"
											>
												{inv.refundStatus
													? t("pages2.billing.refunded")
													: invoiceStatusLabel(inv.status)}
											</Badge>
										</TableCell>
										<TableCell className="pr-4 text-right">
											{inv.invoiceUrl && (
												<Button
													variant="ghost"
													size="icon-sm"
													aria-label={t("pages2.billing.openinvoice")}
													asChild
												>
													<a
														href={inv.invoiceUrl}
														target="_blank"
														rel="noopener noreferrer"
													>
														<ExternalLink />
													</a>
												</Button>
											)}
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				)}
			</SettingsSection>

			{/* Cancel Subscription Dialog */}
			<Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<AlertTriangle className="size-4 text-warning" />
							{t("billing.cancel.title")}
						</DialogTitle>
						<DialogDescription>{t("billing.cancel.desc")}</DialogDescription>
					</DialogHeader>
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setShowCancelDialog(false)}
						>
							{t("billing.keep")}
						</Button>
						<Button
							variant="destructive"
							onClick={handleCancelSubscription}
							disabled={cancelSubscriptionMutation.isPending}
						>
							{cancelSubscriptionMutation.isPending
								? t("billing.canceling")
								: t("billing.cancel.confirm")}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
