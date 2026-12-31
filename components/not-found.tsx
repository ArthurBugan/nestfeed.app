import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { LogoMark } from "@/components/logo";
import { Button } from "@/components/ui/button";

export function NotFound({ children }: { children?: any }) {
	const { t } = useLanguage();
	return (
		<div className="relative flex min-h-[70dvh] items-center justify-center overflow-hidden px-4 py-16">
			<div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />
			<div className="relative w-full max-w-sm text-center">
				<Link
					to="/"
					aria-label={t("header.home")}
					className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<LogoMark className="size-9" />
				</Link>
				<p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-primary">
					404
				</p>
				<h1 className="mt-2 text-2xl font-semibold tracking-tight">
					{t("pages2.notfound.title")}
				</h1>
				<div className="mt-2 text-pretty text-sm text-muted-foreground">
					{children || <p>{t("notfound.description")}</p>}
				</div>
				<div className="mt-6 flex flex-col-reverse justify-center gap-2 sm:flex-row">
					<Button
						type="button"
						variant="outline"
						onClick={() => window.history.back()}
					>
						<ArrowLeft />
						{t("notfound.goback")}
					</Button>
					<Button asChild>
						<Link to="/">{t("notfound.startover")}</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
