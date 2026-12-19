import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
	title: ReactNode;
	description?: ReactNode;
	/** Buttons rendered on the right (stacked under the title on mobile). */
	actions?: ReactNode;
	className?: string;
}

/** Standard page header for every dashboard screen. */
export function DashboardHeader({
	title,
	description,
	actions,
	className,
}: DashboardHeaderProps) {
	return (
		<div
			className={cn(
				"flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
				className,
			)}
		>
			<div className="min-w-0 space-y-1">
				<h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
				{description && (
					<p className="text-sm text-muted-foreground">{description}</p>
				)}
			</div>
			{actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
		</div>
	);
}
