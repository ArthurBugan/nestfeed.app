import type { ReactNode } from "react";
import { CompactHeader } from "@/components/compact-header";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";

/** Header + footer frame for public marketing pages. */
export function MarketingLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-dvh flex-col bg-background">
			<CompactHeader />
			<main className="flex-1">{children}</main>
			<SiteFooter />
		</div>
	);
}

/** Page hero: mono eyebrow, h1 and muted lead, on a faint dot grid. */
export function PageHero({
	eyebrow,
	title,
	lead,
	children,
	className,
	align = "left",
}: {
	eyebrow?: ReactNode;
	title: ReactNode;
	lead?: ReactNode;
	children?: ReactNode;
	className?: string;
	align?: "left" | "center";
}) {
	return (
		<section className={cn("relative overflow-hidden border-b", className)}>
			<div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_70%)]" />
			<div
				className={cn(
					"container relative mx-auto px-4 py-14 sm:py-20",
					align === "center" && "text-center",
				)}
			>
				<div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
					{eyebrow && (
						<p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-primary">
							{eyebrow}
						</p>
					)}
					<h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
						{title}
					</h1>
					{lead && (
						<p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
							{lead}
						</p>
					)}
					{children && <div className="mt-6">{children}</div>}
				</div>
			</div>
		</section>
	);
}
