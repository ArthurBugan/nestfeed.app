import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Check, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { useConfirmSubscriptionMutation } from "@/hooks/mutations/useAuthMutations";
import { AuthShell, AuthStatusIcon } from "../-auth-shell";

export const Route = createFileRoute("/_auth/subscriptions/confirm/$code")({
	component: RouteComponent,
});

function RouteComponent() {
	const { t } = useLanguage();
	const { code } = useParams({ from: "/_auth/subscriptions/confirm/$code" });
	const confirmMutation = useConfirmSubscriptionMutation();
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [_, setIsConfirmed] = useState(false);
	const hasRun = useRef(false);

	useEffect(() => {
		if (hasRun.current) return;
		const confirmSubscription = async () => {
			try {
				await confirmMutation.mutateAsync({ token: code });
				setIsConfirmed(true);
			} catch (err) {
				setError(
					(err as { message?: string })?.message ??
						t("subscription.error.default"),
				);
			} finally {
				setIsLoading(false);
			}
		};

		hasRun.current = true;
		confirmSubscription();
	}, [code, confirmMutation.mutateAsync]);

	if (isLoading) {
		return (
			<AuthShell
				icon={
					<AuthStatusIcon>
						<Loader2 className="animate-spin" />
					</AuthStatusIcon>
				}
				title={t("subscription.confirming")}
				description={t("subscription.confirming.desc")}
			/>
		);
	}

	if (error) {
		return (
			<AuthShell
				icon={
					<AuthStatusIcon tone="destructive">
						<X />
					</AuthStatusIcon>
				}
				title={t("subscription.failed")}
				description={error || t("subscription.failed.desc")}
			/>
		);
	}

	return (
		<AuthShell
			icon={
				<AuthStatusIcon tone="success">
					<Check />
				</AuthStatusIcon>
			}
			title={t("subscription.success")}
			description={t("subscription.success.desc")}
		>
			<Button className="w-full" asChild>
				<Link to="/dashboard">{t("subscription.dashboard")}</Link>
			</Button>
		</AuthShell>
	);
}
