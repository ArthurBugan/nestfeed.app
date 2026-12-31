import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, X as CloseIcon, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { localeOf, useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { type BlogQueryParams, useBlogPosts } from "@/hooks/useQuery/useBlog";
import {
	type BlogListPost,
	categoryLabel,
	formatPostDate,
	postDate,
	readTimeLabel,
	SHOW_LEGACY_POSTS,
} from "@/lib/blog-format";
import { getGuideList } from "@/lib/latest-guides";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { MarketingLayout, PageHero } from "../-marketing";

export const Route = createFileRoute("/_app/blog/")({
	component: BlogIndex,
	loader: async () => ({ localGuides: await getGuideList() }),
	head: () =>
		pageHead({
			title: "YouTube Organization Guides & Tips – NestFeed Blog",
			path: "/blog",
			description:
				"Practical guides on organizing YouTube subscriptions, curating channel watchlists, sharing collections and taming your feed with channel groups.",
		}),
});

const CATEGORIES = [
	"All",
	"Product",
	"Engineering",
	"Design",
	"Community",
	"Tutorials",
];

function BlogIndex() {
	const [activeCategory, setActiveCategory] = useState("All");
	const [searchQuery, setSearchQuery] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	// Curated guides all render on one page so every post is reachable by a
	// plain link (button pagination is invisible to crawlers).
	const [itemsPerPage] = useState(SHOW_LEGACY_POSTS ? 9 : 100);
	const { t, language } = useLanguage();
	const locale = localeOf(language);
	const { localGuides } = Route.useLoaderData();

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedSearch(searchQuery);
			setCurrentPage(1);
		}, 300);
		return () => clearTimeout(handler);
	}, [searchQuery]);

	const queryParams: BlogQueryParams = useMemo(
		() => ({
			status: "published",
			page: currentPage,
			limit: itemsPerPage,
			...(activeCategory !== "All" && { category: activeCategory }),
			...(debouncedSearch && { search: debouncedSearch }),
		}),
		[activeCategory, debouncedSearch, currentPage, itemsPerPage],
	);

	const { data: blogData, isLoading } = useBlogPosts(queryParams, {
		enabled: SHOW_LEGACY_POSTS,
	});

	const allPosts = useMemo<BlogListPost[]>(() => {
		const legacy = SHOW_LEGACY_POSTS ? (blogData?.data ?? []) : [];
		const merged: BlogListPost[] = [...localGuides, ...legacy];
		return [...merged].sort((a, b) => postDate(b).localeCompare(postDate(a)));
	}, [blogData, localGuides]);

	// Hidden-legacy mode: filtering, search and pagination run client-side over
	// the curated guides. Legacy mode keeps the server-driven (query params)
	// flow, where `allPosts` is already the requested page slice.
	const filtered = useMemo(
		() =>
			allPosts.filter(
				(post) =>
					(activeCategory === "All" || post.category === activeCategory) &&
					(!debouncedSearch ||
						`${post.title} ${post.description}`
							.toLowerCase()
							.includes(debouncedSearch.toLowerCase())),
			),
		[allPosts, activeCategory, debouncedSearch],
	);

	const totalPosts = SHOW_LEGACY_POSTS
		? (blogData?.total ?? 0)
		: filtered.length;
	const pagePosts = SHOW_LEGACY_POSTS
		? allPosts
		: filtered.slice(
				(currentPage - 1) * itemsPerPage,
				currentPage * itemsPerPage,
			);
	const totalPages = SHOW_LEGACY_POSTS
		? Math.max(1, Math.ceil(totalPosts / itemsPerPage))
		: Math.max(1, Math.ceil(filtered.length / itemsPerPage));

	const featuredPost = useMemo(
		() => allPosts.find((p) => p.featured),
		[allPosts],
	);
	const showFeatured =
		!!featuredPost &&
		activeCategory === "All" &&
		!debouncedSearch &&
		currentPage === 1;
	const regularPosts = useMemo(
		() => pagePosts.filter((p) => !(showFeatured && p.id === featuredPost?.id)),
		[pagePosts, showFeatured, featuredPost],
	);

	const listTitle = debouncedSearch
		? t("blog.results")
		: activeCategory !== "All"
			? t(`blog.category.${activeCategory.toLowerCase()}`)
			: t("blog.allposts");

	return (
		<MarketingLayout>
			<PageHero
				eyebrow={t("blog.title")}
				title={t("blog.brand")}
				lead={t("landing.hero.subtitle")}
			/>

			{/* Filters */}
			<div className="sticky top-14 z-30 border-b bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
				<div className="container mx-auto flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
					<div
						role="group"
						aria-label={t("pages2.blog.categories")}
						className="-mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
					>
						{CATEGORIES.map((cat) => {
							const active = activeCategory === cat;
							return (
								<button
									key={cat}
									type="button"
									aria-pressed={active}
									onClick={() => {
										setActiveCategory(cat);
										setCurrentPage(1);
									}}
									className={cn(
										"h-8 shrink-0 rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
										active
											? "bg-accent font-medium text-foreground"
											: "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
									)}
								>
									{t(`blog.category.${cat.toLowerCase()}`)}
								</button>
							);
						})}
					</div>
					<div className="relative w-full sm:w-64">
						<Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
						<Input
							type="search"
							aria-label={t("blog.search")}
							placeholder={t("blog.search")}
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="h-8 pl-8 pr-8 [&::-webkit-search-cancel-button]:hidden"
						/>
						{searchQuery && (
							<button
								type="button"
								onClick={() => setSearchQuery("")}
								aria-label={t("pages2.blog.clearsearch")}
								className="absolute right-1 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								<CloseIcon className="size-3.5" />
							</button>
						)}
					</div>
				</div>
			</div>

			<div className="container mx-auto px-4 py-12">
				{isLoading ? (
					<ul className="divide-y border-y">
						{Array.from({ length: 5 }, (_, i) => (
							<li
								key={i}
								className="grid gap-3 py-6 sm:grid-cols-[9rem_minmax(0,1fr)]"
							>
								<Skeleton className="h-4 w-24" />
								<div className="space-y-2">
									<Skeleton className="h-5 w-2/3" />
									<Skeleton className="h-4 w-full" />
								</div>
							</li>
						))}
					</ul>
				) : (
					<>
						{/* Featured */}
						{showFeatured && featuredPost && (
							<Link
								to="/blog/$slug"
								params={{ slug: featuredPost.slug }}
								className="group mb-14 block rounded-xl border bg-card p-6 shadow-xs transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-8"
							>
								<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
									<span className="font-mono uppercase tracking-[0.14em] text-primary">
										{t("blog.featured")}
									</span>
									<span aria-hidden="true">·</span>
									<time className="font-mono" dateTime={postDate(featuredPost)}>
										{formatPostDate(featuredPost.date_created, locale)}
									</time>
									{featuredPost.category && (
										<>
											<span aria-hidden="true">·</span>
											<span>{categoryLabel(featuredPost.category, t)}</span>
										</>
									)}
								</div>
								<h2 className="mt-4 max-w-3xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
									{featuredPost.title}
								</h2>
								<p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
									{featuredPost.description}
								</p>
								<span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
									{t("blog.read")}
									<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
								</span>
							</Link>
						)}

						{/* Posts */}
						<div className="mb-4 flex items-baseline justify-between gap-4">
							<h2 className="text-sm font-semibold">{listTitle}</h2>
							<span className="tabular text-xs text-muted-foreground">
								{t("pages2.blog.count", { count: String(totalPosts) })}
							</span>
						</div>

						{filtered.length === 0 ? (
							<EmptyState
								icon={Search}
								title={t("blog.none.title")}
								description={
									debouncedSearch
										? t("pages2.blog.noresults", { query: debouncedSearch })
										: t("blog.none.description")
								}
								className="rounded-xl border"
							/>
						) : (
							<ul className="divide-y border-y">
								{regularPosts.map((post) => (
									<li key={post.id}>
										<Link
											to="/blog/$slug"
											params={{ slug: post.slug }}
											className="group grid gap-2 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
										>
											<time
												dateTime={postDate(post)}
												className="font-mono text-xs text-muted-foreground sm:pt-1"
											>
												{formatPostDate(post.date_created, locale)}
											</time>
											<div className="min-w-0">
												<h3 className="text-base font-semibold leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4">
													{post.title}
												</h3>
												<p className="mt-1.5 line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
													{post.description}
												</p>
												<p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
													{post.category && (
														<span>{categoryLabel(post.category, t)}</span>
													)}
													{post.category && post.readTime && (
														<span aria-hidden="true">·</span>
													)}
													{post.readTime && (
														<span>{readTimeLabel(post.readTime, t)}</span>
													)}
												</p>
											</div>
										</Link>
									</li>
								))}
							</ul>
						)}

						{/* Pagination */}
						{totalPages > 1 && (
							<nav
								aria-label={t("pages2.blog.pagination")}
								className="mt-8 flex items-center justify-between gap-4"
							>
								<Button
									variant="outline"
									size="sm"
									disabled={currentPage === 1}
									onClick={() => setCurrentPage(currentPage - 1)}
								>
									{t("blog.prev")}
								</Button>
								<div className="flex gap-1">
									{Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
										const page =
											Math.max(1, Math.min(totalPages - 4, currentPage - 2)) +
											i;
										if (page > totalPages) return null;
										const active = currentPage === page;
										return (
											<Button
												key={page}
												variant={active ? "secondary" : "ghost"}
												size="icon-sm"
												aria-current={active ? "page" : undefined}
												className="tabular"
												onClick={() => setCurrentPage(page)}
											>
												{page}
											</Button>
										);
									})}
								</div>
								<Button
									variant="outline"
									size="sm"
									disabled={currentPage === totalPages}
									onClick={() => setCurrentPage(currentPage + 1)}
								>
									{t("blog.next")}
								</Button>
							</nav>
						)}
					</>
				)}
			</div>
		</MarketingLayout>
	);
}
