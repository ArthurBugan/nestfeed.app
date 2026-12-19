"use client";

import { Check } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { SettingsSection } from "@/components/settings/settings-section";
import { useTheme } from "@/components/theme-provider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

/**
 * Swatches mirror the tokens in src/styles/app.css. They are drawn with inline
 * values (not CSS variables) so every tile shows its own theme regardless of
 * the one currently applied to the page.
 */
type Palette = {
	bg: string;
	card: string;
	fg: string;
	muted: string;
	border: string;
	primary: string;
};

const LIGHT: Palette = {
	bg: "oklch(0.985 0.002 95)",
	card: "oklch(1 0 0)",
	fg: "oklch(0.21 0.006 95)",
	muted: "oklch(0.915 0.004 95)",
	border: "oklch(0.915 0.004 95)",
	primary: "oklch(0.5 0.12 158)",
};
const DARK: Palette = {
	bg: "oklch(0.155 0.003 95)",
	card: "oklch(0.185 0.003 95)",
	fg: "oklch(0.95 0.003 95)",
	muted: "oklch(0.3 0.004 95)",
	border: "oklch(0.27 0.004 95)",
	primary: "oklch(0.74 0.14 158)",
};
const EMBER: Palette = {
	bg: "oklch(0.16 0.008 50)",
	card: "oklch(0.195 0.01 50)",
	fg: "oklch(0.95 0.008 70)",
	muted: "oklch(0.31 0.01 50)",
	border: "oklch(0.28 0.01 50)",
	primary: "oklch(0.75 0.15 60)",
};

function Preview({ p }: { p: Palette }) {
	return (
		<div
			className="flex h-full w-full gap-1.5 p-2"
			style={{ background: p.bg } as CSSProperties}
		>
			<div className="flex w-1/4 flex-col gap-1 pt-1">
				<span className="h-1.5 w-full rounded-full" style={{ background: p.muted }} />
				<span className="h-1.5 w-4/5 rounded-full" style={{ background: p.primary }} />
				<span className="h-1.5 w-3/5 rounded-full" style={{ background: p.muted }} />
			</div>
			<div
				className="flex flex-1 flex-col gap-1.5 rounded-md border p-1.5"
				style={{ background: p.card, borderColor: p.border }}
			>
				<span className="h-1.5 w-1/2 rounded-full" style={{ background: p.fg }} />
				<span className="h-1.5 w-4/5 rounded-full" style={{ background: p.muted }} />
				<span className="h-1.5 w-2/3 rounded-full" style={{ background: p.muted }} />
				<span
					className="mt-auto h-2.5 w-8 self-end rounded-sm"
					style={{ background: p.primary }}
				/>
			</div>
		</div>
	);
}

function SystemPreview() {
	return (
		<div className="relative h-full w-full">
			<div className="absolute inset-0">
				<Preview p={LIGHT} />
			</div>
			<div
				className="absolute inset-0"
				style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }}
			>
				<Preview p={DARK} />
			</div>
		</div>
	);
}

export function AppearanceSettings() {
	const { t } = useLanguage();
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);

	// 'groupify' is the persisted value of the Ember theme: keep it.
	const options = [
		{ value: "light", label: t("appearance.light"), preview: <Preview p={LIGHT} /> },
		{ value: "dark", label: t("appearance.dark"), preview: <Preview p={DARK} /> },
		{ value: "system", label: t("pages2.appearance.system"), preview: <SystemPreview /> },
		{ value: "groupify", label: t("appearance.nestfeed"), preview: <Preview p={EMBER} /> },
	];

	return (
		<SettingsSection
			title={t("appearance.theme")}
			description={t("pages2.appearance.theme.desc")}
		>
			<div className="p-4">
				{mounted ? (
					<RadioGroup
						value={theme}
						onValueChange={setTheme}
						aria-label={t("appearance.theme")}
						className="grid grid-cols-2 gap-3 sm:grid-cols-4"
					>
						{options.map((o) => {
							const selected = theme === o.value;
							const id = `theme-${o.value}`;
							return (
								<label
									key={o.value}
									htmlFor={id}
									className="group cursor-pointer space-y-2"
								>
									<div
										className={cn(
											"relative aspect-[4/3] overflow-hidden rounded-lg border transition-[box-shadow,border-color]",
											selected
												? "border-primary ring-2 ring-primary/30"
												: "group-hover:border-foreground/20",
										)}
									>
										{o.preview}
										{selected && (
											<span className="absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
												<Check className="size-2.5" strokeWidth={3} />
											</span>
										)}
									</div>
									<div className="flex items-center gap-2">
										<RadioGroupItem id={id} value={o.value} />
										<span
											className={cn(
												"text-sm",
												selected ? "font-medium" : "text-muted-foreground",
											)}
										>
											{o.label}
										</span>
									</div>
								</label>
							);
						})}
					</RadioGroup>
				) : (
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-hidden="true">
						{options.map((o) => (
							<div key={o.value} className="space-y-2">
								<div className="aspect-[4/3] rounded-lg border bg-muted/40" />
								<div className="h-4 w-16 rounded bg-muted" />
							</div>
						))}
					</div>
				)}
			</div>
		</SettingsSection>
	);
}
