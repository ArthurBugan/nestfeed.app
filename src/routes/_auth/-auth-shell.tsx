import { Eye, EyeOff } from "lucide-react";
import type { ReactNode } from "react";
import { CompactHeader } from "@/components/compact-header";
import { useLanguage } from "@/components/language-provider";
import { LogoMark } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Full-height centered layout shared by every auth screen. */
export function AuthShell({
	title,
	description,
	icon,
	children,
	footer,
	showHeader = true,
}: {
	title: ReactNode;
	description?: ReactNode;
	/** Replaces the logo mark above the heading (status screens). */
	icon?: ReactNode;
	children?: ReactNode;
	/** Small line under the card ("Don't have an account? Sign up"). */
	footer?: ReactNode;
	showHeader?: boolean;
}) {
	return (
		<div className="flex min-h-dvh flex-col bg-background">
			{showHeader && <CompactHeader homeLink="/" showGetStarted={false} />}
			<main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
				<div className="w-full max-w-sm">
					<div className="mb-6 flex flex-col items-center text-center">
						{icon ?? <LogoMark className="size-9" />}
						<h1 className="mt-5 text-2xl font-semibold tracking-tight">
							{title}
						</h1>
						{description && (
							<p className="mt-1.5 text-pretty text-sm text-muted-foreground">
								{description}
							</p>
						)}
					</div>
					{children && (
						<div className="rounded-xl border bg-card p-5 shadow-xs sm:p-6">
							{children}
						</div>
					)}
					{footer && (
						<p className="mt-5 text-center text-sm text-muted-foreground">
							{footer}
						</p>
					)}
				</div>
			</main>
		</div>
	);
}

/** Round status glyph used instead of the logo on status screens. */
export function AuthStatusIcon({
	tone = "default",
	children,
}: {
	tone?: "default" | "success" | "destructive";
	children: ReactNode;
}) {
	return (
		<span
			className={cn(
				"grid size-10 place-items-center rounded-full border [&_svg]:size-5",
				tone === "success" && "border-primary/30 bg-primary/10 text-primary",
				tone === "destructive" &&
					"border-destructive/30 bg-destructive/10 text-destructive",
				tone === "default" && "bg-muted text-muted-foreground",
			)}
		>
			{children}
		</span>
	);
}

export function AuthDivider({ label }: { label: string }) {
	return (
		<div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
			<span className="h-px flex-1 bg-border" />
			{label}
			<span className="h-px flex-1 bg-border" />
		</div>
	);
}

export function OAuthButtons({
	onAuth,
	disabled,
}: {
	onAuth: (provider: "google" | "discord") => void;
	disabled?: boolean;
}) {
	const { t } = useLanguage();
	return (
		<div className="grid gap-2">
			<Button
				type="button"
				variant="outline"
				className="w-full"
				onClick={() => onAuth("google")}
				disabled={disabled}
			>
				<Icons.google /> {t("pages2.auth.continue.google")}
			</Button>
			<Button
				type="button"
				variant="outline"
				className="w-full"
				onClick={() => onAuth("discord")}
				disabled={disabled}
			>
				<Icons.discord /> {t("pages2.auth.continue.discord")}
			</Button>
		</div>
	);
}

/** Eye / eye-off button placed inside a `relative` password field wrapper. */
export function PasswordToggle({
	visible,
	onToggle,
}: {
	visible: boolean;
	onToggle: () => void;
}) {
	const { t } = useLanguage();
	return (
		<Button
			type="button"
			variant="ghost"
			size="icon-sm"
			onClick={onToggle}
			aria-label={
				visible ? t("pages2.auth.hidepassword") : t("pages2.auth.showpassword")
			}
			aria-pressed={visible}
			className="absolute right-0.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:bg-transparent hover:text-foreground"
		>
			{visible ? <EyeOff /> : <Eye />}
		</Button>
	);
}

export const authLinkClass =
	"font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";
