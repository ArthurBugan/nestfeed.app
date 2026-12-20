import {
	createFileRoute,
	Link,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import React, { Suspense } from "react";
import {
	loadDashboardTranslations,
	useDashboardTranslations,
	useLanguage,
} from "@/components/language-provider";
import { AppSidebar } from "@/components/ui/app-sidebar";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { TourGate } from "@/hooks/tour-gate";
import { apiPreconnectLinks } from "@/lib/api-origin";

export const Route = createFileRoute("/_app/dashboard")({
	component: DashboardLayout,
	head: () => ({ links: apiPreconnectLinks() }),
	// Dashboard-only strings are not in the main bundle; load them before
	// the first dashboard render (and on link hover, via intent preloading).
	loader: () => {
		if (typeof window !== "undefined") {
			void import("@/hooks/prefetch").then((m) => m.prefetchDashboardShell());
		}
		return loadDashboardTranslations();
	},
});

// Path segments that are ids (uuid, numeric, long slugs) are not linkable
// pages on their own; they render as a generic label.
const ID_SEGMENT = /^([0-9a-f]{8}-[0-9a-f-]{27,}|\d+|[A-Za-z0-9_-]{20,})$/i;

function DashboardBreadcrumb() {
	const { t } = useLanguage();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const segments = pathname.split("/").filter(Boolean);

	const items = segments.map((segment, index) => {
		const path = `/${segments.slice(0, index + 1).join("/")}`;
		const isId = ID_SEGMENT.test(segment);
		const key = `crumb.${isId ? "group" : segment}`;
		const translated = t(key);
		const name =
			translated !== key
				? translated
				: segment.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
		// Intermediate segments without their own page (e.g. /channels/edit)
		const linkable = !["edit", "change-group", "settings"].includes(segment);
		return { name, path, isLast: index === segments.length - 1, linkable };
	});

	return (
		<Breadcrumb>
			<BreadcrumbList className="flex-nowrap text-[13px]">
				{items.map((item, index) => (
					<React.Fragment key={item.path}>
						<BreadcrumbItem
							className={
								index < items.length - 2 ? "hidden md:inline-flex" : undefined
							}
						>
							{item.isLast ? (
								<BreadcrumbPage className="truncate font-medium">
									{item.name}
								</BreadcrumbPage>
							) : item.linkable ? (
								<BreadcrumbLink asChild>
									<Link to={item.path}>{item.name}</Link>
								</BreadcrumbLink>
							) : (
								<span>{item.name}</span>
							)}
						</BreadcrumbItem>
						{index < items.length - 1 && (
							<BreadcrumbSeparator
								className={
									index < items.length - 2 ? "hidden md:block" : undefined
								}
							/>
						)}
					</React.Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}

function DashboardLayout() {
	return (
		<Suspense fallback={null}>
			<DashboardShell />
		</Suspense>
	);
}

function DashboardShell() {
	// Loaders do not re-run while hydrating server HTML: wait here instead.
	useDashboardTranslations();
	return (
		<TourGate>
			<SidebarProvider defaultOpen={true}>
				<AppSidebar />
				<SidebarInset className="min-w-0">
					<header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur-md">
						<SidebarTrigger className="-ml-1 text-muted-foreground" />
						<Separator orientation="vertical" className="mr-1 h-4!" />
						<DashboardBreadcrumb />
					</header>
					<div className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 md:px-8 md:py-8">
						<Outlet />
					</div>
				</SidebarInset>
			</SidebarProvider>
		</TourGate>
	);
}
