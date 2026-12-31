"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Icons } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import {
	type RegisterCredentials,
	useRegisterMutation,
} from "@/hooks/mutations/useAuthMutations";
import { apiPreconnectLinks } from "@/lib/api-origin";
import {
	AuthDivider,
	AuthShell,
	authLinkClass,
	OAuthButtons,
	PasswordToggle,
} from "../-auth-shell";

export const Route = createFileRoute("/_auth/register/")({
	component: RegisterPage,
	head: () => ({ links: apiPreconnectLinks() }),
});

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;

function RegisterPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const { t } = useLanguage();
	const { mutateAsync: register, isPending } = useRegisterMutation();

	const registerSchema = z
		.object({
			name: z
				.string()
				.min(1, t("register.validation.name.required"))
				.min(2, t("register.validation.name.min")),
			email: z.email(t("register.validation.email.invalid")),
			password: z
				.string()
				.min(1, t("register.validation.password.required"))
				.min(6, t("register.validation.password.min")),
			confirmPassword: z
				.string()
				.min(1, t("register.validation.confirmpassword.required")),
			agreeToTerms: z
				.boolean()
				.refine((val) => val === true, t("pages2.auth.terms.required")),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: t("register.validation.confirmpassword.match"),
			path: ["confirmPassword"],
		});

	type RegisterFormData = z.infer<typeof registerSchema>;

	const form = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
			agreeToTerms: false,
		},
	});

	const onSubmit = async (data: RegisterFormData) => {
		try {
			await register({
				name: data.name,
				email: data.email,
				password: data.password,
				encryptedPassword: data.confirmPassword,
			});
		} catch (error) {
			form.setError("root", {
				type: "manual",
				message:
					error instanceof Error
						? error.message
						: (error as { message?: string })?.message ||
							t("pages2.auth.register.failed"),
			});
		}
	};

	const handleAuth = (provider: "google" | "discord") => {
		window.location.href = `${VITE_BASE_URL}/auth/${provider}`;
	};

	return (
		<AuthShell
			title={t("register.title")}
			description={t("register.description")}
			footer={
				<>
					{t("register.hasaccount")}{" "}
					<Link to="/login" className={authLinkClass}>
						{t("register.signin")}
					</Link>
				</>
			}
		>
			<OAuthButtons onAuth={handleAuth} disabled={isPending} />
			<AuthDivider label={t("pages2.auth.or")} />

			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-4"
					noValidate
				>
					{form.formState.errors.root && (
						<Alert variant="destructive" className="text-sm">
							<AlertDescription>
								{form.formState.errors.root.message}
							</AlertDescription>
						</Alert>
					)}

					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("register.name")}</FormLabel>
								<FormControl>
									<Input
										type="text"
										autoComplete="name"
										placeholder={t("register.name.placeholder")}
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("register.email")}</FormLabel>
								<FormControl>
									<Input
										type="email"
										autoComplete="email"
										placeholder={t("register.email.placeholder")}
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("register.password")}</FormLabel>
								<div className="relative">
									<FormControl>
										<Input
											type={showPassword ? "text" : "password"}
											autoComplete="new-password"
											placeholder={t("register.password.placeholder")}
											className="pr-10"
											{...field}
										/>
									</FormControl>
									<PasswordToggle
										visible={showPassword}
										onToggle={() => setShowPassword((v) => !v)}
									/>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="confirmPassword"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("register.confirmpassword")}</FormLabel>
								<div className="relative">
									<FormControl>
										<Input
											type={showConfirmPassword ? "text" : "password"}
											autoComplete="new-password"
											placeholder={t("register.confirmpassword.placeholder")}
											className="pr-10"
											{...field}
										/>
									</FormControl>
									<PasswordToggle
										visible={showConfirmPassword}
										onToggle={() => setShowConfirmPassword((v) => !v)}
									/>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="agreeToTerms"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<div className="flex items-start gap-2.5 pt-1">
									<FormControl>
										<Checkbox
											checked={field.value}
											onCheckedChange={(c) => field.onChange(c === true)}
											className="mt-0.5"
										/>
									</FormControl>
									<FormLabel className="text-sm font-normal leading-snug text-muted-foreground">
										<span>
											{t("register.terms")}{" "}
											<Link to="/terms" className={authLinkClass}>
												{t("register.terms.link")}
											</Link>{" "}
											{t("register.privacy")}{" "}
											<Link to="/privacy" className={authLinkClass}>
												{t("register.privacy.link")}
											</Link>
										</span>
									</FormLabel>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					<Button type="submit" className="w-full" disabled={isPending}>
						{isPending && <Icons.spinner className="animate-spin" />}
						{isPending ? t("register.signing") : t("register.signup")}
					</Button>
				</form>
			</Form>
		</AuthShell>
	);
}
