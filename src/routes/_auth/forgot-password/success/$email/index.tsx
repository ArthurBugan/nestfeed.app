"use client";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Mail, RefreshCw } from "lucide-react";
import { Suspense } from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { AuthShell, AuthStatusIcon } from "../../../-auth-shell";

export const Route = createFileRoute("/_auth/forgot-password/success/$email/")({
	component: SuccessContent,
});

/** Sentinel used by /forgot-password/confirm/$id after a successful reset. */
const PASSWORD_RESET_DONE = "new-password";

function SuccessContent() {
	const { email } = Route.useParams();
	const { t } = useLanguage();

	if (email === PASSWORD_RESET_DONE) {
		return (
			<AuthShell
				icon={
					<AuthStatusIcon tone="success">
						<Check />
					</AuthStatusIcon>
				}
				title={t("forgot.confirm.success")}
				description={t("pages2.auth.reset.done.desc")}
			>
				<Button className="w-full" asChild>
					<Link to="/login">{t("login.signin")}</Link>
				</Button>
			</AuthShell>
		);
	}

	const steps = [
		t("forgot.success.next.step1"),
		t("forgot.success.next.step2"),
		t("forgot.success.next.step3"),
	].map((s) => s.replace(/^\d+\.\s*/, ""));

	return (
		<AuthShell
			icon={
				<AuthStatusIcon tone="success">
					<Mail />
				</AuthStatusIcon>
			}
			title={t("forgot.success.title")}
			description={
				<>
					{t("forgot.success.description")}{" "}
					<span className="break-all font-medium text-foreground">
						{decodeURIComponent(email)}
					</span>
				</>
			}
			footer={
				<Link
					to="/login"
					className="inline-flex items-center gap-1.5 rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<ArrowLeft className="size-4" />
					{t("forgot.success.backsignin")}
				</Link>
			}
		>
			<div className="space-y-5">
				<div>
					<p className="text-sm font-medium">{t("forgot.success.next.title")}</p>
					<ol className="mt-3 space-y-2.5">
						{steps.map((step, i) => (
							<li key={step} className="flex items-start gap-3 text-sm">
								<span className="grid size-5 shrink-0 place-items-center rounded-full border font-mono text-[11px] text-muted-foreground">
									{i + 1}
								</span>
								<span className="text-muted-foreground">{step}</span>
							</li>
						))}
					</ol>
				</div>

				<div className="rounded-lg border bg-muted/40 p-3 text-sm">
					<p className="font-medium">{t("forgot.success.noemail.title")}</p>
					<p className="mt-0.5 text-muted-foreground">
						{t("forgot.success.noemail.description")}
					</p>
				</div>

				<Button variant="outline" className="w-full" asChild>
					<Link to="/forgot-password">
						<RefreshCw />
						{t("forgot.success.resend")}
					</Link>
				</Button>
			</div>
		</AuthShell>
	);
}

export default function ForgotPasswordSuccessPage() {
	return (
		<Suspense fallback={null}>
			<SuccessContent />
		</Suspense>
	);
}
