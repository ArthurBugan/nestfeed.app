"use client";

import { Check, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "./language-provider";

const languages = [
	{ code: "en", name: "English" },
	{ code: "pt", name: "Português" },
	{ code: "es", name: "Español" },
] as const;

export function LanguageSelector() {
	const { language, setLanguage } = useLanguage();

	const currentLanguage = languages.find((lang) => lang.code === language);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					size="sm"
					className="gap-1.5 text-muted-foreground hover:text-foreground"
					aria-label={`Language: ${currentLanguage?.name ?? language}`}
				>
					<Globe />
					<span className="text-xs font-medium uppercase">{language}</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				{languages.map((lang) => (
					<DropdownMenuItem
						key={lang.code}
						onClick={() => setLanguage(lang.code as "en" | "pt" | "es")}
						className="justify-between gap-6"
					>
						<span>{lang.name}</span>
						{lang.code === language && <Check className="size-3.5 text-primary" />}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
