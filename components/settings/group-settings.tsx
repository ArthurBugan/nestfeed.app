"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/components/language-provider";
import { SettingsRow, SettingsSection } from "@/components/settings/settings-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export function GroupSettings() {
	const { t } = useLanguage();
	const [maxChannels, setMaxChannels] = useState("50");
	const [allowDuplicates, setAllowDuplicates] = useState(false);
	const [autoSort, setAutoSort] = useState(true);
	const [defaultView, setDefaultView] = useState("grid");
	const [sortOrder, setSortOrder] = useState("subscribers-desc");
	const [categories, setCategories] = useState([
		"Gaming",
		"Technology",
		"Food",
		"Music",
	]);
	const [newCategory, setNewCategory] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		const saved = localStorage.getItem("groupSettings");
		if (saved) {
			try {
				const s = JSON.parse(saved);
				setMaxChannels(s.maxChannels || "50");
				setAllowDuplicates(s.allowDuplicates ?? false);
				setAutoSort(s.autoSort ?? true);
				setDefaultView(s.defaultView || "grid");
				setSortOrder(s.sortOrder || "subscribers-desc");
				if (s.categories) setCategories(s.categories);
			} catch {}
		}
	}, []);

	const saveToStorage = (overrides: { categories?: string[] } = {}) => {
		localStorage.setItem(
			"groupSettings",
			JSON.stringify({
				maxChannels,
				allowDuplicates,
				autoSort,
				defaultView,
				sortOrder,
				categories,
				...overrides,
			}),
		);
	};

	const addCategory = () => {
		const value = newCategory.trim();
		if (!value || categories.includes(value)) return;
		const next = [...categories, value];
		setCategories(next);
		setNewCategory("");
		saveToStorage({ categories: next });
	};

	const removeCategory = (c: string) => {
		const next = categories.filter((x) => x !== c);
		setCategories(next);
		saveToStorage({ categories: next });
	};

	const saveSettings = async () => {
		setIsSaving(true);
		saveToStorage();
		await new Promise((r) => setTimeout(r, 300));
		toast.success(t("group.settings.saved"));
		setIsSaving(false);
	};

	return (
		<>
			<SettingsSection title={t("group.settings.config")}>
				<SettingsRow
					label={t("group.settings.maxchannels")}
					htmlFor="max-channels"
					stackOnMobile={false}
				>
					<Input
						id="max-channels"
						type="number"
						min={1}
						inputMode="numeric"
						value={maxChannels}
						onChange={(e) => setMaxChannels(e.target.value)}
						className="tabular h-9 w-24"
					/>
				</SettingsRow>
				<SettingsRow
					label={t("group.settings.duplicates")}
					htmlFor="duplicates"
					stackOnMobile={false}
				>
					<Switch
						id="duplicates"
						checked={allowDuplicates}
						onCheckedChange={setAllowDuplicates}
					/>
				</SettingsRow>
				<SettingsRow
					label={t("group.settings.autosort")}
					htmlFor="auto-sort"
					stackOnMobile={false}
				>
					<Switch id="auto-sort" checked={autoSort} onCheckedChange={setAutoSort} />
				</SettingsRow>
			</SettingsSection>

			<SettingsSection title={t("group.settings.defaults")}>
				<SettingsRow label={t("group.settings.defaultview")} htmlFor="default-view">
					<Select value={defaultView} onValueChange={setDefaultView}>
						<SelectTrigger id="default-view" className="h-9 w-full sm:w-48">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="grid">{t("group.settings.grid")}</SelectItem>
							<SelectItem value="list">{t("group.settings.list")}</SelectItem>
							<SelectItem value="compact">{t("group.settings.compact")}</SelectItem>
						</SelectContent>
					</Select>
				</SettingsRow>
				<SettingsRow label={t("group.settings.sortorder")} htmlFor="sort-order">
					<Select value={sortOrder} onValueChange={setSortOrder}>
						<SelectTrigger id="sort-order" className="h-9 w-full sm:w-48">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="subscribers-desc">
								{t("group.settings.sort.subscribers")}
							</SelectItem>
							<SelectItem value="name-asc">{t("group.settings.sort.name")}</SelectItem>
						</SelectContent>
					</Select>
				</SettingsRow>
			</SettingsSection>

			<SettingsSection
				title={t("group.settings.categories")}
				footer={
					<Button size="sm" onClick={saveSettings} disabled={isSaving}>
						{isSaving ? t("group.settings.saving") : t("group.settings.save")}
					</Button>
				}
			>
				<div className="space-y-3 px-4 py-4">
					<form
						className="flex gap-2"
						onSubmit={(e) => {
							e.preventDefault();
							addCategory();
						}}
					>
						<Input
							aria-label={t("group.settings.addcategory")}
							placeholder={t("group.settings.addcategory")}
							value={newCategory}
							onChange={(e) => setNewCategory(e.target.value)}
							className="h-9 flex-1"
						/>
						<Button
							type="submit"
							size="icon"
							variant="outline"
							aria-label={t("group.settings.addcategory")}
						>
							<Plus />
						</Button>
					</form>
					{categories.length > 0 && (
						<ul className="flex flex-wrap gap-1.5">
							{categories.map((c) => (
								<li
									key={c}
									className="inline-flex h-7 items-center gap-1 rounded-md border bg-background pl-2.5 pr-1 text-xs"
								>
									{c}
									<button
										type="button"
										onClick={() => removeCategory(c)}
										aria-label={`${t("pages2.common.remove")} ${c}`}
										className="grid size-5 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									>
										<X className="size-3" />
									</button>
								</li>
							))}
						</ul>
					)}
				</div>
			</SettingsSection>
		</>
	);
}
