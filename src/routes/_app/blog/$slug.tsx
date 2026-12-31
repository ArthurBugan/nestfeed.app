import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Link2 } from "lucide-react";
import { toast } from "sonner";
import { LinkedinIcon, TwitterIcon } from "@/components/brand-icons";
import { JsonLd } from "@/components/json-ld";
import { localeOf, useLanguage } from "@/components/language-provider";
import { MarkdownHtml } from "@/components/mardown";
import { Button } from "@/components/ui/button";
import { findAuthor } from "@/lib/authors";
import {
	categoryLabel,
	formatPostDate,
	readTimeLabel,
} from "@/lib/blog-format";
import { type BlogPostPayload, getBlogPost } from "@/lib/blog-post";
import {
	absoluteUrl,
	articleJsonLd,
	breadcrumbJsonLd,
	pageHead,
} from "@/lib/seo";
import { MarketingLayout } from "../-marketing";

export const Route = createFileRoute("/_app/blog/$slug")({
	component: BlogPostComponent,
	loader: async ({ params }) => {
		const data = await getBlogPost({ data: params.slug });
		if (!data) throw notFound();
		return data;
	},
	head: ({ loaderData }) => {
		const post = loaderData?.post;
		if (!post) return {};
		const author = findAuthor(post.author);
		return pageHead({
			title: post.title,
			description: post.description || "",
			path: `/blog/${post.slug}`,
			image: loaderData.ogImage,
			type: "article",
			extra: [
				{ property: "og:image:width", content: "1200" },
				{ property: "og:image:height", content: "630" },
				{ property: "og:image:alt", content: post.title },
				...(post.date_created
					? [{ property: "article:published_time", content: post.date_created }]
					: []),
				{ property: "article:section", content: post.category },
				{ property: "article:author", content: author?.name ?? post.author },
				{ name: "author", content: author?.name ?? post.author },
			],
		});
	},
});

function BlogPostComponent() {
	const { t, language } = useLanguage();
	const {
		post,
		markup,
		date: serverDate,
		related,
		ogImage,
	} = Route.useLoaderData() as unknown as BlogPostPayload;

	const author = findAuthor(post.author);
	// Same as the loader's en-US date on the server and first render; follows
	// the reader's language once it is applied after hydration.
	const date = post.date_created
		? formatPostDate(post.date_created, localeOf(language))
		: serverDate;
	const jsonLd = articleJsonLd({
		title: post.title,
		description: post.description,
		slug: post.slug,
		image: ogImage,
		datePublished: post.date_created,
		author: post.author,
	});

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
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Blog", path: "/blog" },
					{ name: post.title, path: `/blog/${post.slug}` },
				])}
			/>
			<JsonLd data={jsonLd} />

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
									{categoryLabel(post.category, t)}
								</span>
							)}
							{post.category && <span aria-hidden="true">·</span>}
							<time dateTime={String(post.date_created ?? "")}>{date}</time>
							{post.readTime && (
								<>
									<span aria-hidden="true">·</span>
									<span>{readTimeLabel(post.readTime, t)}</span>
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
									<AuthorAvatar name={post.author} src={author?.avatar} />
									<div className="leading-tight">
										<div className="text-sm font-medium">{post.author}</div>
										{author && (
											<div className="text-xs text-muted-foreground">
												{t(author.roleKey)}
											</div>
										)}
									</div>
								</div>
							)}

							<div className="flex gap-1">
								<Button variant="ghost" size="icon-sm" asChild>
									<a
										href={share.x}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={t("pages2.blog.share.x")}
									>
										<TwitterIcon className="size-3.5" />
									</a>
								</Button>
								<Button variant="ghost" size="icon-sm" asChild>
									<a
										href={share.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={t("pages2.blog.share.linkedin")}
									>
										<LinkedinIcon className="size-3.5" />
									</a>
								</Button>
								<Button
									variant="ghost"
									size="icon-sm"
									aria-label={t("pages2.blog.copylink")}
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
					<aside
						aria-label={t("author.about")}
						className="mt-14 flex gap-4 rounded-xl border bg-card p-5 shadow-xs"
					>
						<AuthorAvatar name={post.author} src={author?.avatar} size="lg" />
						<div className="min-w-0">
							<p className="text-xs text-muted-foreground">
								{t("author.writtenby")}
							</p>
							<h2 className="text-sm font-semibold">{post.author}</h2>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{author ? t(author.bioKey) : t("blog.post.author.desc")}
							</p>
							<div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
								<Link
									to="/about"
									className="font-medium text-primary hover:underline"
								>
									{t("author.more")}
								</Link>
								{author?.links.map((l) => (
									<a
										key={l.href}
										href={l.href}
										target="_blank"
										rel="noopener noreferrer me"
										className="text-muted-foreground hover:text-foreground"
									>
										{l.label}
									</a>
								))}
							</div>
						</div>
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
											{categoryLabel(rel.category, t)}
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

function AuthorAvatar({
	name,
	src,
	size = "sm",
}: {
	name: string;
	src?: string;
	size?: "sm" | "lg";
}) {
	const cls = size === "lg" ? "size-12" : "size-8";
	return src ? (
		<img
			src={src}
			alt=""
			width={size === "lg" ? 48 : 32}
			height={size === "lg" ? 48 : 32}
			loading="lazy"
			className={`${cls} shrink-0 rounded-full border bg-muted object-cover`}
		/>
	) : (
		<span
			className={`${cls} grid shrink-0 place-items-center rounded-full border bg-muted text-xs font-medium uppercase text-muted-foreground`}
		>
			{name[0]}
		</span>
	);
}
