"use client";

import { Icon } from "@iconify-icon/react";
import { Check, Search, X } from "lucide-react";
import * as React from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// Timer for debouncing search
let timer: ReturnType<typeof setTimeout>;

interface IconPickerContextValue {
	value: string;
	onChange: (value: string) => void;
	open: boolean;
	setOpen: React.Dispatch<React.SetStateAction<boolean>>;
	searchTerm: string;
	setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
	activeTab: string;
	setActiveTab: React.Dispatch<React.SetStateAction<string>>;
	categories: { name: string; key: string; icons: string[] }[];
	iconSet: string[];
	filteredIcons: string[];
	handleIconSelect: (iconName: string) => void;
	handleOpenChange: (newOpen: boolean) => void;
	handleFilter: (value: string) => void;
}

const IconPickerContext = React.createContext<
	IconPickerContextValue | undefined
>(undefined);

function useIconPicker() {
	const context = React.useContext(IconPickerContext);
	if (!context) {
		throw new Error("useIconPicker must be used within an IconPickerProvider");
	}
	return context;
}

interface IconPickerProps {
	value: string;
	onChange: (value: string) => void;
	children: React.ReactNode;
}

export function IconPicker({ value, onChange, children }: IconPickerProps) {
	const [open, setOpen] = React.useState(false);
	const [searchTerm, setSearchTerm] = React.useState("");
	const [activeTab, setActiveTab] = React.useState("Activities");
	const [categories, setCategories] = React.useState<
		{ name: string; key: string; icons: string[] }[]
	>([{ name: "", key: "", icons: [] }]);
	const [iconSet, setIconSet] = React.useState<string[]>([]);
	const [filteredIcons, setFilteredIcons] = React.useState<string[]>([]);

	React.useEffect(() => {
		(async () => {
			const resp = await (
				await fetch(
					`https://api.iconify.design/collection?prefix=twemoji&chars=true&aliases=true`,
				)
			).json();

			setIconSet(Object.values(resp.categories)?.flat() as string[]);
			setCategories(
				Object.keys(resp.categories).map((category) => ({
					name: category,
					key: category,
					icons: resp.categories[category],
				})),
			);
			setActiveTab("Activities");
		})();
	}, []);

	const handleIconSelect = (iconName: string) => {
		const formattedIconName = iconName.includes(":")
			? iconName
			: `twemoji:${iconName}`;
		onChange(formattedIconName);
		setOpen(false);
		setSearchTerm("");
	};

	const handleOpenChange = (newOpen: boolean) => {
		setOpen(newOpen);
		if (!newOpen) {
			setSearchTerm("");
		}
	};

	const handleFilter = (value: string) => {
		setSearchTerm(value);
		clearTimeout(timer);

		timer = setTimeout(async () => {
			if (value.trim() === "") {
				setFilteredIcons([]);
				return;
			}

			const resp = await (
				await fetch(
					`https://api.iconify.design/search?query=${encodeURIComponent(value)}&limit=200`,
				)
			).json();

			setFilteredIcons(resp?.icons || []);
		}, 500);
	};

	return (
		<IconPickerContext.Provider
			value={{
				value,
				onChange,
				open,
				setOpen,
				searchTerm,
				setSearchTerm,
				activeTab,
				setActiveTab,
				categories,
				iconSet,
				filteredIcons,
				handleIconSelect,
				handleOpenChange,
				handleFilter,
			}}
		>
			<Dialog open={open} onOpenChange={handleOpenChange}>
				{children}
			</Dialog>
		</IconPickerContext.Provider>
	);
}

// Sub-components
interface IconPickerTriggerProps {
	asChild?: boolean;
	children?: React.ReactNode;
}

export function IconPickerTrigger({
	asChild = false,
	children,
}: IconPickerTriggerProps) {
	const { open, handleOpenChange, value } = useIconPicker();
	const { t } = useLanguage();

	if (asChild && children) {
		return <DialogTrigger asChild>{children}</DialogTrigger>;
	}

	return (
		<DialogTrigger asChild>
			<Button
				variant="outline"
				className="w-full justify-between font-normal"
				type="button"
				onClick={() => handleOpenChange(!open)}
			>
				<span className="flex items-center gap-2">
					{value ? (
						<Icon height={18} width={18} icon={value} />
					) : (
						<span className="text-muted-foreground">
							{t("lib2.icon.select")}
						</span>
					)}
				</span>
				<Search className="size-4 shrink-0 text-muted-foreground" />
			</Button>
		</DialogTrigger>
	);
}

export function IconPickerContent() {
	const {
		searchTerm,
		handleFilter,
		filteredIcons,
		activeTab,
		setActiveTab,
		categories,
		handleIconSelect,
		value,
	} = useIconPicker();
	const { t } = useLanguage();

	return (
		<DialogContent className="max-w-3xl">
			<DialogHeader>
				<DialogTitle>{t("lib2.icon.title")}</DialogTitle>
			</DialogHeader>

			<div className="min-w-0 space-y-3">
				{/* Search Input */}
				<div className="relative">
					<Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						placeholder={t("lib2.icon.search")}
						aria-label={t("lib2.icon.search")}
						value={searchTerm}
						onChange={(e) => handleFilter(e.target.value)}
						className="pl-8 pr-9"
					/>
					{searchTerm && (
						<Button
							variant="ghost"
							size="icon-sm"
							className="absolute right-0.5 top-1/2 size-7 -translate-y-1/2"
							onClick={() => handleFilter("")}
							aria-label={t("lib2.search.clear")}
							type="button"
						>
							<X className="size-4" />
						</Button>
					)}
				</div>

				{/* Content */}
				{searchTerm ? <IconPickerSearchResults /> : <IconPickerCategoryTabs />}
			</div>
		</DialogContent>
	);
}

function IconPickerSearchResults() {
	const { searchTerm, filteredIcons, handleIconSelect, value } =
		useIconPicker();
	const { t } = useLanguage();

	return (
		<div className="space-y-2">
			<div className="text-xs text-muted-foreground tabular">
				{t("lib2.icon.found", {
					count: String(filteredIcons.length),
					query: searchTerm,
				})}
			</div>
			<ScrollArea className="h-[min(400px,50dvh)] rounded-lg border">
				<div className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-1 p-2">
					{filteredIcons.map((iconName) => (
						<IconButton
							key={iconName}
							iconName={iconName}
							isSelected={value === iconName}
							onSelect={handleIconSelect}
						/>
					))}
				</div>
			</ScrollArea>
		</div>
	);
}

/** Translation keys for the Twemoji category names Iconify returns. */
const ICON_CATEGORY_KEYS: Record<string, string> = {
	Activities: "lib2.icon.category.activities",
	"Animals & Nature": "lib2.icon.category.animals",
	Component: "lib2.icon.category.component",
	Flags: "lib2.icon.category.flags",
	"Food & Drink": "lib2.icon.category.food",
	Objects: "lib2.icon.category.objects",
	"People & Body": "lib2.icon.category.people",
	"Smileys & Emotion": "lib2.icon.category.smileys",
	Symbols: "lib2.icon.category.symbols",
	"Travel & Places": "lib2.icon.category.travel",
};

function IconPickerCategoryTabs() {
	const { activeTab, setActiveTab, categories, value, handleIconSelect } =
		useIconPicker();
	const { t } = useLanguage();
	const label = (name: string) => {
		const key = ICON_CATEGORY_KEYS[name];
		return key ? t(key) : name;
	};

	return (
		<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
			<div className="-mx-1 overflow-x-auto px-1 pb-1">
				<TabsList className="h-8 w-max">
					{categories.map((category) => (
						<TabsTrigger
							key={category.key}
							value={category.key}
							className="px-2.5 text-xs"
						>
							{label(category.name).split(" ")[0]}
						</TabsTrigger>
					))}
				</TabsList>
			</div>

			{categories.map((category) => (
				<TabsContent key={category.key} value={category.key} className="mt-2">
					<ScrollArea className="h-[min(400px,50dvh)] rounded-lg border">
						<div className="space-y-2 p-2">
							<h3 className="px-1 text-xs font-medium text-muted-foreground">
								{label(category.name)}{" "}
								<span className="tabular">({category.icons.length})</span>
							</h3>
							<div className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-1">
								{category.icons.map((iconName) => (
									<IconButton
										key={iconName}
										iconName={iconName}
										isSelected={value === iconName}
										onSelect={handleIconSelect}
									/>
								))}
							</div>
						</div>
					</ScrollArea>
				</TabsContent>
			))}
		</Tabs>
	);
}

interface IconButtonProps {
	iconName: string;
	isSelected: boolean;
	onSelect: (iconName: string) => void;
}

function IconButton({ iconName, isSelected, onSelect }: IconButtonProps) {
	return (
		<Button
			variant="ghost"
			className={cn(
				"relative h-12 w-full p-0",
				isSelected && "bg-accent ring-2 ring-primary",
			)}
			onClick={() => onSelect(iconName)}
			type="button"
			title={iconName}
			aria-label={iconName}
			aria-pressed={isSelected}
		>
			<Icon
				height={26}
				width={26}
				icon={iconName.includes(":") ? iconName : `twemoji:${iconName}`}
			/>
			{isSelected && (
				<span className="absolute right-0.5 top-0.5 grid size-3.5 place-items-center rounded-full bg-primary text-primary-foreground">
					<Check className="size-2.5" strokeWidth={3} />
				</span>
			)}
		</Button>
	);
}

// Icon Viewer component
interface IconViewerProps {
	icon: string;
	size?: number;
	className?: string;
}

export function IconViewer({ icon, size = 24, className }: IconViewerProps) {
	return (
		<Icon
			height={size}
			width={size}
			icon={icon}
			className={cn("inline-block", className)}
		/>
	);
}

// Legacy component for backward compatibility
interface LegacyIconPickerProps {
	value: string;
	onChange: (value: string) => void;
}

export function LegacyIconPicker({ value, onChange }: LegacyIconPickerProps) {
	return (
		<IconPicker value={value} onChange={onChange}>
			<IconPickerTrigger />
			<IconPickerContent />
		</IconPicker>
	);
}
