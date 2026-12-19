import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
	Check,
	ChevronsUpDown,
	CreditCard,
	FolderKanban,
	Globe,
	Languages,
	LayoutDashboard,
	Library,
	LogOut,
	Monitor,
	Moon,
	Settings,
	Share2,
	Sparkles,
	Sun,
	UserCircle,
	Video,
} from "lucide-react";
import { YoutubeIcon } from "@/components/brand-icons";
import { useLanguage } from "@/components/language-provider";
import { Logo, LogoMark } from "@/components/logo";
import { useTheme } from "@/components/theme-provider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
	useSidebar,
} from "@/components/ui/sidebar";
import { useLogoutMutation } from "@/hooks/mutations/useUserMutations";
import { useUser } from "@/hooks/useQuery/useUser";
import { cn } from "@/lib/utils";

interface NavItem {
	title: string;
	url: string;
	icon: React.ElementType;
	dataTour?: string;
	/** Match only the exact path (list pages whose children live elsewhere). */
	exact?: boolean;
	/** Prefix that marks the item active (defaults to url). */
	matchPrefix?: string;
}

const LANGUAGES = [
	{ code: "en", name: "English" },
	{ code: "pt", name: "Português" },
	{ code: "es", name: "Español" },
] as const;

function initials(user?: { username?: string; email?: string } | null) {
	return (user?.username || user?.email || "U").charAt(0).toUpperCase();
}

export function AppSidebar() {
	const logoutMutation = useLogoutMutation();
	const navigate = useNavigate();
	const location = useLocation();
	const { data: user } = useUser();
	const { state, isMobile } = useSidebar();
	const { t, language, setLanguage } = useLanguage();
	const { theme, setTheme } = useTheme();
	const isCollapsed = state === "collapsed" && !isMobile;

	const mainItems: NavItem[] = [
		{ title: t("sidebar.dashboard"), url: "/dashboard", icon: LayoutDashboard, exact: true },
		{
			title: t("sidebar.groups"),
			url: "/dashboard/groups",
			icon: FolderKanban,
			dataTour: "groups-nav-link",
		},
		{ title: t("sidebar.channels"), url: "/dashboard/channels", icon: YoutubeIcon },
		{ title: t("sidebar.sharelinks"), url: "/dashboard/share-links", icon: Share2 },
	];

	const libraryItems: NavItem[] = [
		{ title: t("sidebar.groupshelf"), url: "/dashboard/groupshelf", icon: Library },
		{ title: t("sidebar.animes"), url: "/dashboard/animes", icon: Video },
		{ title: t("sidebar.websites"), url: "/dashboard/websites", icon: Globe },
	];

	const settingsItem: NavItem = {
		title: t("sidebar.settings"),
		url: "/dashboard/settings/billing",
		matchPrefix: "/dashboard/settings",
		icon: Settings,
		dataTour: "settings-nav-link",
	};

	const isActive = (item: NavItem) => {
		const path = location.pathname.replace(/\/$/, "") || "/";
		if (item.exact) return path === item.url;
		const prefix = item.matchPrefix ?? item.url;
		return path === prefix || path.startsWith(`${prefix}/`);
	};

	const renderItem = (item: NavItem) => {
		const active = isActive(item);
		return (
			<SidebarMenuItem key={item.url}>
				<SidebarMenuButton asChild isActive={active} tooltip={item.title}>
					<Link
						to={item.url}
						data-tour={item.dataTour}
						aria-current={active ? "page" : undefined}
						className="text-sidebar-foreground"
					>
						<item.icon
							className={cn(
								"size-4",
								active ? "text-primary" : "text-muted-foreground",
							)}
						/>
						<span>{item.title}</span>
					</Link>
				</SidebarMenuButton>
			</SidebarMenuItem>
		);
	};

	const planName = user?.planName as string | undefined;
	const isFreePlan = !planName || /free/i.test(planName);

	return (
		<Sidebar variant="sidebar" collapsible="icon">
			<SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-3">
				<Link
					to="/"
					aria-label={t("sidebar.home")}
					className={cn(
						"flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
						isCollapsed && "justify-center",
					)}
				>
					{isCollapsed ? <LogoMark /> : <Logo />}
				</Link>
			</SidebarHeader>

			<SidebarContent className="gap-0 py-2">
				<SidebarGroup>
					<SidebarGroupLabel>{t("sidebar.section.workspace")}</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>{mainItems.map(renderItem)}</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>

				<SidebarGroup>
					<SidebarGroupLabel>{t("sidebar.section.library")}</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>{libraryItems.map(renderItem)}</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>

				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>{renderItem(settingsItem)}</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>

				{!isCollapsed && (
					// Collapses entirely when AdSense reports no fill, so the
					// sidebar never shows an empty framed box.
					<div className="ad-slot mt-auto px-3 pb-2 pt-4">
						<p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
							{t("sidebar.sponsored")}
						</p>
						<ins
							className="adsbygoogle block overflow-hidden rounded-lg"
							style={{ display: "block", width: "100%", height: "250px" }}
							data-ad-client="ca-pub-4077364511521347"
							data-ad-slot="9387808543"
						/>
					</div>
				)}
			</SidebarContent>

			<SidebarFooter className="border-t border-sidebar-border p-2">
				{!isCollapsed && isFreePlan && user && (
					<button
						type="button"
						onClick={() => navigate({ to: "/dashboard/settings/billing" })}
						className="mb-1 flex w-full items-center gap-3 rounded-lg border border-sidebar-border bg-background p-2.5 text-left transition-colors hover:border-primary/40"
					>
						<span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
							<Sparkles className="size-3.5" />
						</span>
						<span className="min-w-0 flex-1">
							<span className="block text-xs font-medium">{t("sidebar.upgrade")}</span>
							<span className="block truncate text-[11px] text-muted-foreground">
								{t("sidebar.plan")}: {planName ?? "Free"}
							</span>
						</span>
					</button>
				)}

				<SidebarMenu>
					<SidebarMenuItem>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<SidebarMenuButton
									size="lg"
									className="data-[state=open]:bg-sidebar-accent"
								>
									<Avatar className="size-8 rounded-md">
										<AvatarFallback className="rounded-md bg-primary/10 text-xs font-semibold text-primary">
											{initials(user)}
										</AvatarFallback>
									</Avatar>
									<div className="grid flex-1 text-left leading-tight">
										<span className="truncate text-sm font-medium">
											{user?.username || user?.email || "—"}
										</span>
										<span className="truncate text-xs text-muted-foreground">
											{planName ? `${planName} · ` : ""}
											{user?.email ?? ""}
										</span>
									</div>
									<ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
								</SidebarMenuButton>
							</DropdownMenuTrigger>
							<DropdownMenuContent
								side={isMobile ? "bottom" : "right"}
								align="end"
								sideOffset={8}
								className="w-60"
							>
								<DropdownMenuLabel className="font-normal">
									<div className="truncate text-sm font-medium">
										{user?.username || user?.email}
									</div>
									<div className="truncate text-xs text-muted-foreground">
										{user?.email}
									</div>
								</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<DropdownMenuGroup>
									<DropdownMenuItem
										onClick={() => navigate({ to: "/dashboard/settings/account" })}
									>
										<UserCircle /> {t("sidebar.profile")}
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() => navigate({ to: "/dashboard/settings/billing" })}
									>
										<CreditCard /> {t("sidebar.billing")}
										{planName && (
											<span className="ml-auto text-xs text-muted-foreground">
												{planName}
											</span>
										)}
									</DropdownMenuItem>
								</DropdownMenuGroup>
								<DropdownMenuSeparator />
								<DropdownMenuSub>
									<DropdownMenuSubTrigger>
										<Sun className="size-4 text-muted-foreground" /> {t("sidebar.theme")}
									</DropdownMenuSubTrigger>
									<DropdownMenuSubContent>
										{[
											{ v: "light", label: t("sidebar.theme.light"), Icon: Sun },
											{ v: "dark", label: t("sidebar.theme.dark"), Icon: Moon },
											{ v: "system", label: t("sidebar.theme.system"), Icon: Monitor },
										].map(({ v, label, Icon }) => (
											<DropdownMenuItem key={v} onClick={() => setTheme(v)}>
												<Icon /> {label}
												{theme === v && <Check className="ml-auto text-primary" />}
											</DropdownMenuItem>
										))}
									</DropdownMenuSubContent>
								</DropdownMenuSub>
								<DropdownMenuSub>
									<DropdownMenuSubTrigger>
										<Languages className="size-4 text-muted-foreground" />{" "}
										{t("sidebar.language")}
									</DropdownMenuSubTrigger>
									<DropdownMenuSubContent>
										{LANGUAGES.map((l) => (
											<DropdownMenuItem key={l.code} onClick={() => setLanguage(l.code)}>
												{l.name}
												{language === l.code && <Check className="ml-auto text-primary" />}
											</DropdownMenuItem>
										))}
									</DropdownMenuSubContent>
								</DropdownMenuSub>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									variant="destructive"
									onClick={() => logoutMutation.mutateAsync()}
								>
									<LogOut /> {t("sidebar.signout")}
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
