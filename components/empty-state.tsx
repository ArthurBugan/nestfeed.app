import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Centered empty / zero-data state used inside cards and tables. */
export function EmptyState({
	icon: Icon,
	title,
	description,
	action,
	className,
}: {
	icon?: LucideIcon | React.ElementType;
	title: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"flex flex-col items-center justify-center px-6 py-12 text-center",
				className,
			)}
		>
			{Icon && (
				<div className="mb-4 grid size-10 place-items-center rounded-lg border bg-card text-muted-foreground shadow-xs">
					<Icon className="size-5" />
				</div>
			)}
			<h3 className="text-sm font-semibold">{title}</h3>
			{description && (
				<p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
			)}
			{action && <div className="mt-5">{action}</div>}
		</div>
	);
}
