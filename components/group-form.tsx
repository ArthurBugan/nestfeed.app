"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
	IconPicker,
	IconPickerContent,
	IconPickerTrigger,
	IconViewer,
} from "@/components/icon-picker";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { Group } from "@/hooks/useQuery/useGroups";

function createGroupFormSchema(t: (key: string) => string) {
	return z.object({
		name: z
			.string()
			.min(1, t("group.form.validation.required"))
			.max(50, t("group.form.validation.max50"))
			.regex(
				/^[a-zA-Z0-9\s\-_]+$/,
				t("group.form.validation.pattern"),
			),
		description: z.string().max(200).optional(),
		category: z.string().min(1, t("group.form.category.placeholder")),
		icon: z.string().min(1, t("group.form.icon.placeholder")),
		parentId: z.string().optional(),
		enableGroupshelf: z.boolean().optional(),
	});
}

export type GroupFormData = z.infer<ReturnType<typeof createGroupFormSchema>>;

interface GroupFormProps {
	initialData?: Partial<GroupFormData>;
	groups?: Group[];
	isLoading?: boolean;
	onSubmit: (data: GroupFormData) => Promise<void>;
	submitLabel?: string;
	cancelPath?: string;
	title?: string;
	description?: string;
	parentId?: string;
}

const DEFAULT_CATEGORIES = [
	"Apps & Software",
	"Arts",
	"Business",
	"Education",
	"Entertainment",
	"Gaming",
	"Lifestyle",
	"Music",
	"News",
	"Science & Technology",
	"Sports",
	"Travel",
];

/** Translation keys for the built-in category names (stored in English). */
const CATEGORY_KEYS: Record<string, string> = {
	"Apps & Software": "group.category.apps",
	Arts: "group.category.arts",
	Business: "group.category.business",
	Education: "group.category.education",
	Entertainment: "group.category.entertainment",
	Gaming: "group.category.gaming",
	Lifestyle: "group.category.lifestyle",
	Music: "group.category.music",
	News: "group.category.news",
	"Science & Technology": "group.category.science",
	Sports: "group.category.sports",
	Travel: "group.category.travel",
	Technology: "group.category.technology",
	Food: "group.category.food",
	General: "group.category.general",
};

/** Display label for a group category: built-in names are translated, custom ones shown as typed. */
export function groupCategoryLabel(
	t: (key: string) => string,
	category: string,
): string {
	const key = CATEGORY_KEYS[category];
	return key ? t(key) : category;
}

export function GroupForm({
	initialData,
	groups = [],
	isLoading = false,
	onSubmit,
	submitLabel,
	cancelPath = "/dashboard/groups",
	title,
	description = "",
	parentId,
}: GroupFormProps) {
	const navigate = useNavigate();
	const { t } = useLanguage();
	const formSchema = createGroupFormSchema(t);
	const resolvedSubmitLabel = submitLabel ?? t("group.form.submit");
	const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);

	useEffect(() => {
		const savedSettings = localStorage.getItem("groupSettings");
		if (savedSettings) {
			try {
				const settings = JSON.parse(savedSettings);
				if (
					settings.categories &&
					Array.isArray(settings.categories) &&
					settings.categories.length > 0
				) {
					setCategories(settings.categories);
				}
			} catch (error) {
				console.error("Error parsing settings:", error);
			}
		}
	}, []);

	const form = useForm<GroupFormData>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: initialData?.name || "",
			description: initialData?.description || "",
			category: initialData?.category || "",
			icon: initialData?.icon || "twemoji:rocket",
			parentId: initialData?.parentId || parentId,
			enableGroupshelf: initialData?.enableGroupshelf || false,
		},
	});

	const { control, setValue } = form;
	useEffect(() => {
		if (parentId) setValue("parentId", parentId);
	}, [parentId, setValue]);

	const handleSubmitWithTransform = async (data: GroupFormData) => {
		const transformedData = {
			...data,
			parentId: data.parentId === "none" ? undefined : data.parentId,
		};
		await onSubmit(transformedData);
	};

	return (
		<div className="mx-auto w-full max-w-2xl space-y-6">
			<DashboardHeader title={title ?? t("group.create.title")} description={description || undefined} />

			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(handleSubmitWithTransform)}
					className="overflow-hidden rounded-xl border bg-card shadow-xs"
				>
					<div className="space-y-5 p-4 sm:p-6">
						<FormField
							control={control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel>{t("group.form.name")}</FormLabel>
									<FormControl>
										<Input
											placeholder={t("group.form.name.placeholder")}
											autoComplete="off"
											data-tour="group-name-input"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel>{t("group.form.description")}</FormLabel>
									<FormControl>
										<Input
											placeholder={t("group.form.description.placeholder")}
											autoComplete="off"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<div className="grid gap-5 sm:grid-cols-2">
							<FormField
								control={control}
								name="category"
								render={({ field }) => (
									<FormItem>
										<FormLabel>{t("group.form.category")}</FormLabel>
										<Select onValueChange={field.onChange} value={field.value}>
											<FormControl>
												<SelectTrigger
													className="w-full"
													data-tour="group-category"
												>
													<SelectValue
														placeholder={t("group.form.category.placeholder")}
													/>
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{categories.map((c) => (
													<SelectItem key={c} value={c}>
														{groupCategoryLabel(t, c)}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={control}
								name="icon"
								render={({ field }) => (
									<FormItem>
										<FormLabel>{t("group.form.icon")}</FormLabel>
										<FormControl>
											<IconPicker
												value={field.value}
												onChange={(v) => field.onChange(v)}
											>
												<IconPickerTrigger />
												<IconPickerContent />
											</IconPicker>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<FormField
							control={control}
							name="parentId"
							render={({ field }) => (
								<FormItem>
									<FormLabel>{t("group.form.parent")}</FormLabel>
									<Select onValueChange={field.onChange} value={field.value}>
										<FormControl>
											<SelectTrigger className="w-full">
												<SelectValue placeholder={t("group.form.parent.none")} />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											<SelectItem value="none">
												{t("group.form.parent.none")}
											</SelectItem>
											{groups.map((g) => (
												<SelectItem key={g.id} value={g.id}>
													<span className="flex items-center gap-2">
														<IconViewer
															icon={g.icon || "FolderKanban"}
															size={16}
														/>
														{g.name}
													</span>
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormDescription className="text-xs">
										{t("group.form.parent.hint")}
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					<FormField
						control={control}
						name="enableGroupshelf"
						render={({ field }) => (
							<FormItem className="flex flex-row items-center justify-between gap-4 space-y-0 border-t px-4 py-4 sm:px-6">
								<div className="space-y-0.5">
									<FormLabel>{t("group.form.shelf")}</FormLabel>
									<FormDescription className="text-xs">
										{t("groups2.form.shelf.desc")}
									</FormDescription>
								</div>
								<FormControl>
									<Switch
										checked={field.value}
										onCheckedChange={field.onChange}
									/>
								</FormControl>
							</FormItem>
						)}
					/>

					<div className="flex justify-end gap-2 border-t bg-muted/30 px-4 py-3 sm:px-6">
						<Button
							variant="ghost"
							size="sm"
							type="button"
							onClick={() => navigate({ to: cancelPath })}
						>
							{t("group.form.cancel")}
						</Button>
						<Button
							size="sm"
							type="submit"
							disabled={isLoading}
							data-tour="group-create-btn"
						>
							{isLoading ? (
								<>
									<Loader2 className="animate-spin" />
									{t("group.form.creating")}
								</>
							) : (
								resolvedSubmitLabel
							)}
						</Button>
					</div>
				</form>
			</Form>
		</div>
	);
}
