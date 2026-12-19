import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Link2 } from "lucide-react";
import { toast } from "sonner";
import { LinkedinIcon, TwitterIcon } from "@/components/brand-icons";
import { useLanguage } from "@/components/language-provider";
import { MarkdownHtml } from "@/components/mardown";
import { Button } from "@/components/ui/button";
import {
	findLocalGuide,
	formatPostDate,
	type GuidePost,
	localGuides,
	SHOW_LEGACY_POSTS,
} from "@/lib/blog-guides";
import { renderMarkdown } from "@/lib/markdown";
import { absoluteUrl, articleJsonLd } from "@/lib/seo";
import { MarketingLayout } from "../-marketing";

export const Route = createFileRoute("/_app/blog/$slug")({
	component: BlogPostComponent,
	loader: async ({ params }) => {
		// Originally-curated guides ship with the build and resolve first.
		const local = findLocalGuide(params.slug);
		if (local) {
			return {
				post: local,
				// Rendered in the loader so server and client produce identical
				// markup: no async skeleton, no layout shift on content load.
				markup: (await renderMarkdown(local.content)).markup,
			};
		}

		// The machine-generated archive is hidden during the AdSense review
		// period; direct URLs to it answer 404 until it is re-enabled.
		if (!SHOW_LEGACY_POSTS) throw notFound();

		const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;
		const response = await fetch(`${VITE_BASE_URL}/api/v3/blog/${params.slug}`);
		if (!response.ok) throw notFound();
		const contentType = response.headers.get("content-type") || "";
		if (!contentType.includes("application/json")) {
			throw notFound();
		}
		const json = await response.json();
		// Endpoint may return the bare post, `{ data: post }`, or `{ data: { data: post } }`
		const candidate = json?.data?.data ?? json?.data ?? json;
		const post =
			candidate && typeof candidate === "object" && !Array.isArray(candidate)
				? candidate
				: null;
		if (!post?.slug) throw notFound();
		return { post, markup: (await renderMarkdown(post.content)).markup };
	},
	head: ({ loaderData }) => {
		const post = loaderData?.post;
		const description = post?.description || "";
		const image = post?.image || "";
		const url = absoluteUrl(`/blog/${post?.slug ?? ""}`);
		return {
			meta: [
				{ title: post?.title || "NestFeed Blog" },
				{ name: "description", content: description },
				{ property: "og:title", content: post?.title || "" },
				{ property: "og:description", content: description },
				{ property: "og:image", content: image },
				{ property: "og:url", content: url },
				{ property: "og:type", content: "article" },
				{ name: "twitter:card", content: "summary_large_image" },
				{ name: "twitter:title", content: post?.title || "" },
				{ name: "twitter:description", content: description },
				{ name: "twitter:image", content: image },
			],
			links: [
				{ rel: "canonical", href: url },
			],
		};
	},
});

function BlogPostComponent() {
	const { t } = useLanguage();
	const { post, markup } = Route.useLoaderData() as unknown as {
		post: GuidePost;
		markup: string;
	};

	const jsonLd = articleJsonLd({
		title: post.title,
		description: post.description,
		slug: post.slug,
		image: post.image,
		datePublished: post.date_created,
		author: post.author,
	});

	// Same-category guides rank first, then the most recent others; the current
	// post itself is never listed.
	const related = localGuides
		.filter((g) => g.slug !== post.slug)
		.sort((a, b) => {
			const aMatch = a.category === post.category ? 1 : 0;
			const bMatch = b.category === post.category ? 1 : 0;
			if (aMatch !== bMatch) return bMatch - aMatch;
			return b.date_created.localeCompare(a.date_created);
		})
		.slice(0, 3);

	const url = absoluteUrl(`/blog/${post.slug}`);
	const share = {
		x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`,
		linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
	};
	const copyLink = async () => {
		try {
			await navigator.clipboard.writeText(url);
			toast.success(t("pages2.blog.linkcopied"));
		} catch {
			toast.error(url);
		}
	};

	return (
		<MarketingLayout>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built locally from trusted post metadata
				// SSR + hydration need identical serialization for script tags;
				// text-children scripts mismatch and force a full client re-render.
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			<article className="container mx-auto px-4 py-10 sm:py-14">
				<div className="mx-auto max-w-[68ch]">
					<Link
						to="/blog"
						className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						<ArrowLeft className="size-3.5" /> {t("blog.post.back")}
					</Link>

					{/* Header */}
					<header className="mt-8 border-b pb-8">
						<div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
							{post.category && (
								<span className="uppercase tracking-[0.14em] text-primary">
									{post.category}
								</span>
							)}
							{post.category && <span aria-hidden="true">·</span>}
							<time dateTime={String(post.date_created ?? "")}>
								{formatPostDate(post.date_created)}
							</time>
							{post.readTime && (
								<>
									<span aria-hidden="true">·</span>
									<span>{post.readTime}</span>
								</>
							)}
						</div>

						<h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
							{post.title}
						</h1>
						{post.description && (
							<p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
								{post.description}
							</p>
						)}

						<div className="mt-6 flex flex-wrap items-center justify-between gap-4">
							{post.author && (
								<div className="flex items-center gap-2.5">
									<span className="grid size-8 place-items-center rounded-full border bg-muted text-xs font-medium uppercase text-muted-foreground">
										{post.author[0]}
									</span>
									<span className="text-sm font-medium">{post.author}</span>
								</div>
							)}

							<div className="flex gap-1">
								<Button variant="ghost" size="icon-sm" asChild>
									<a
										href={share.x}
										target="_blank"
										rel="noopener noreferrer"
										aria-label="Share on X (Twitter)"
									>
										<TwitterIcon className="size-3.5" />
									</a>
								</Button>
								<Button variant="ghost" size="icon-sm" asChild>
									<a
										href={share.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										aria-label="Share on LinkedIn"
									>
										<LinkedinIcon className="size-3.5" />
									</a>
								</Button>
								<Button
									variant="ghost"
									size="icon-sm"
									aria-label="Copy article link"
									onClick={copyLink}
								>
									<Link2 />
								</Button>
							</div>
						</div>
					</header>

					{/* Content */}
					<MarkdownHtml
						markup={markup}
						className="typography mt-10 max-w-none text-[17px] leading-[1.75]"
					/>

					{/* Author */}
					<aside className="mt-14 rounded-xl border bg-card p-5 shadow-xs">
						<h2 className="text-sm font-semibold">
							{t("blog.post.written", { author: post.author })}
						</h2>
						<p className="mt-1.5 text-sm text-muted-foreground">
							{t("blog.post.author.desc")}
						</p>
					</aside>
				</div>

				{/* Related guides — same category first, fill with newest */}
				{related.length > 0 && (
					<section className="mx-auto mt-16 max-w-5xl border-t pt-10">
						<h2 className="text-sm font-semibold">{t("blog.post.related")}</h2>
						<ul className="mt-4 grid gap-3 sm:grid-cols-3">
							{related.map((rel) => (
								<li key={rel.slug}>
									<Link
										to="/blog/$slug"
										params={{ slug: rel.slug }}
										className="block h-full rounded-xl border bg-card p-4 shadow-xs transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									>
										<p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
											{rel.category}
										</p>
										<p className="mt-2 text-sm font-medium leading-snug">
											{rel.title}
										</p>
									</Link>
								</li>
							))}
						</ul>
					</section>
				)}
			</article>
		</MarketingLayout>
	);
}
