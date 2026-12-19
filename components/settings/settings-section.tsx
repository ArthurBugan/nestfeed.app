import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card that groups related settings rows. */
export function SettingsSection({
	title,
	description,
	actions,
	footer,
	tone = "default",
	children,
	className,
}: {
	title: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
	/** Rendered in a muted bar at the bottom (save buttons, hints). */
	footer?: ReactNode;
	tone?: "default" | "danger";
	children?: ReactNode;
	className?: string;
}) {
	return (
		<section
			className={cn(
				"overflow-hidden rounded-xl border bg-card shadow-xs",
				tone === "danger" && "border-destructive/30",
				className,
			)}
		>
			<header
				className={cn(
					"flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
					tone === "danger" && "border-destructive/30",
				)}
			>
				<div className="min-w-0 space-y-0.5">
					<h2
						className={cn(
							"text-sm font-semibold",
							tone === "danger" && "text-destructive",
						)}
					>
						{title}
					</h2>
					{description && (
						<p className="text-xs text-muted-foreground">{description}</p>
					)}
				</div>
				{actions && <div className="flex shrink-0 gap-2">{actions}</div>}
			</header>
			{children && <div className="divide-y">{children}</div>}
			{footer && (
				<footer
					className={cn(
						"flex flex-wrap items-center justify-end gap-2 border-t bg-muted/40 px-4 py-3",
						tone === "danger" && "border-destructive/30 bg-destructive/5",
					)}
				>
					{footer}
				</footer>
			)}
		</section>
	);
}

/** "Label + description on the left, control on the right" row. */
export function SettingsRow({
	label,
	description,
	htmlFor,
	icon,
	children,
	className,
	stackOnMobile = true,
}: {
	label: ReactNode;
	description?: ReactNode;
	htmlFor?: string;
	icon?: ReactNode;
	children?: ReactNode;
	className?: string;
	stackOnMobile?: boolean;
}) {
	const LabelTag = htmlFor ? "label" : "div";
	return (
		<div
			className={cn(
				"flex gap-3 px-4 py-4",
				stackOnMobile
					? "flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-6"
					: "items-center justify-between gap-4",
				className,
			)}
		>
			<div className="flex min-w-0 items-start gap-3">
				{icon && (
					<span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md border bg-background text-muted-foreground [&_svg]:size-4">
						{icon}
					</span>
				)}
				<div className="min-w-0 space-y-0.5">
					<LabelTag
						{...(htmlFor ? { htmlFor } : {})}
						className="block text-sm font-medium leading-tight"
					>
						{label}
					</LabelTag>
					{description && (
						<div className="text-xs text-muted-foreground">{description}</div>
					)}
				</div>
			</div>
			{children && (
				<div className="flex shrink-0 items-center gap-2 sm:justify-end">
					{children}
				</div>
			)}
		</div>
	);
}
