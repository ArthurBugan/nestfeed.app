"use client";

import { Check, Globe } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LANGUAGES as languages, useLanguage } from "./language-provider";

type Code = (typeof languages)[number]["code"];

// A small menu written by hand: it sits in the header of every public
// page, and Radix's DropdownMenu would pull ~25 KB gzip (menu, popper,
// focus scope, scroll lock) into each of them for this one control.
export function LanguageSelector({ className }: { className?: string }) {
	const { language, setLanguage, t } = useLanguage();
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const menuId = useId();

	const current = languages.find((lang) => lang.code === language);

	useEffect(() => {
		if (!open) return;
		// Focus the selected language when the menu opens.
		const index = Math.max(
			0,
			languages.findIndex((lang) => lang.code === language),
		);
		itemRefs.current[index]?.focus();

		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open, language]);

	const close = (restoreFocus = true) => {
		setOpen(false);
		if (restoreFocus) triggerRef.current?.focus();
	};

	const choose = (code: Code) => {
		setLanguage(code);
		close();
	};

	const onMenuKeyDown = (event: React.KeyboardEvent) => {
		const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[];
		const index = items.indexOf(document.activeElement as HTMLButtonElement);
		const focusAt = (i: number) =>
			items[(i + items.length) % items.length]?.focus();
		switch (event.key) {
			case "ArrowDown":
				event.preventDefault();
				focusAt(index + 1);
				break;
			case "ArrowUp":
				event.preventDefault();
				focusAt(index - 1);
				break;
			case "Home":
				event.preventDefault();
				focusAt(0);
				break;
			case "End":
				event.preventDefault();
				focusAt(items.length - 1);
				break;
			case "Escape":
				event.preventDefault();
				close();
				break;
			case "Tab":
				close(false);
				break;
		}
	};

	return (
		<div ref={rootRef} className={cn("relative", className)}>
			<Button
				ref={triggerRef}
				variant="ghost"
				size="sm"
				className="gap-1.5 text-muted-foreground hover:text-foreground"
				// Kept in English for now: tests/header-and-language-selector.test.tsx
				// finds the trigger as "Language: Português" after switching.
				aria-label={t("language.current", { name: current?.name ?? language })}
				aria-haspopup="menu"
				aria-expanded={open}
				aria-controls={open ? menuId : undefined}
				onClick={() => setOpen((value) => !value)}
				onKeyDown={(event) => {
					if (event.key === "ArrowDown" && !open) {
						event.preventDefault();
						setOpen(true);
					}
				}}
			>
				<Globe />
				<span className="text-xs font-medium uppercase">{language}</span>
			</Button>
			{open && (
				<div
					id={menuId}
					role="menu"
					aria-label={t("language.label")}
					tabIndex={-1}
					onKeyDown={onMenuKeyDown}
					className="absolute right-0 top-full z-50 mt-1 min-w-[10rem] overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95"
				>
					{languages.map((lang, i) => (
						<button
							key={lang.code}
							ref={(el) => {
								itemRefs.current[i] = el;
							}}
							type="button"
							role="menuitemradio"
							aria-checked={lang.code === language}
							tabIndex={-1}
							onClick={() => choose(lang.code)}
							className="flex w-full cursor-default select-none items-center justify-between gap-6 rounded-md px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
						>
							<span>{lang.name}</span>
							{lang.code === language && (
								<Check className="size-3.5 text-primary" />
							)}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
