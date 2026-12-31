import {
	type ComponentType,
	type LazyExoticComponent,
	type ReactNode,
	Suspense,
} from "react";
import { type Language, useLanguage } from "@/components/language-provider";
import { PageHero } from "@/routes/_app/-marketing";

/** Hero + article frame shared by every language of a legal page. */
export function LegalDocument({
	eyebrow,
	title,
	updated,
	children,
}: {
	eyebrow: ReactNode;
	title: ReactNode;
	updated: ReactNode;
	children: ReactNode;
}) {
	return (
		<>
			<PageHero
				eyebrow={eyebrow}
				title={title}
				lead={<span className="font-mono text-sm">{updated}</span>}
			/>
			<div className="container mx-auto px-4 py-12 sm:py-16">
				<article className="typography max-w-3xl">{children}</article>
			</div>
		</>
	);
}

export type LegalTranslations = Partial<
	Record<Language, LazyExoticComponent<ComponentType>>
>;

/**
 * Shows the legal text in the current language. English is rendered directly
 * (SSR, crawlers, store reviewers); other languages are separate chunks loaded
 * only when picked, with the English text shown while they load.
 */
export function LocalizedLegal({
	english: English,
	translations,
}: {
	english: ComponentType;
	translations: LegalTranslations;
}) {
	const { language } = useLanguage();
	const Translated = translations[language];
	if (!Translated) return <English />;
	return (
		<Suspense fallback={<English />}>
			<Translated />
		</Suspense>
	);
}

/** Opening note of every translated legal page. */
export function TranslationNotice({ children }: { children: ReactNode }) {
	return (
		<p>
			<em>{children}</em>
		</p>
	);
}
