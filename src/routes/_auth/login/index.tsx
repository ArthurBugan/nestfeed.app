"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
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
	type LoginCredentials,
	useLoginMutation,
} from "@/hooks/mutations/useAuthMutations";
import { apiPreconnectLinks } from "@/lib/api-origin";
import {
	AuthDivider,
	AuthShell,
	authLinkClass,
	OAuthButtons,
	PasswordToggle,
} from "../-auth-shell";

export const Route = createFileRoute("/_auth/login/")({
	component: LoginPage,
	head: () => ({ links: apiPreconnectLinks() }),
});

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;

function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const { t } = useLanguage();
	const { mutateAsync: login, isPending } = useLoginMutation();

	const loginSchema = z.object({
		email: z.email(t("login.validation.email.invalid")),
		password: z
			.string()
			.min(1, t("login.validation.password.required"))
			.min(6, t("login.validation.password.min")),
	});

	type LoginFormData = z.infer<typeof loginSchema>;

	const form = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: { email: "", password: "" },
	});

	const onSubmit = async (data: LoginFormData) => {
		try {
			await login(data as LoginCredentials);
		} catch (error) {
			form.setError("root", {
				type: "manual",
				message:
					error instanceof Error
						? error.message
						: (error as { message?: string })?.message ||
							t("pages2.auth.login.failed"),
			});
		}
	};

	const handleAuth = (provider: "google" | "discord") => {
		window.location.href = `${VITE_BASE_URL}/auth/${provider}`;
	};

	return (
		<AuthShell
			title={t("login.title")}
			description={t("login.subtitle")}
			footer={
				<>
					{t("login.noaccount")}{" "}
					<Link to="/register" className={authLinkClass}>
						{t("login.signup")}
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
						name="email"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("login.email")}</FormLabel>
								<FormControl>
									<Input
										type="email"
										autoComplete="email"
										placeholder={t("login.email.placeholder")}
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
								<div className="flex items-center justify-between gap-2">
									<FormLabel>{t("login.password")}</FormLabel>
									<Link
										to="/forgot-password"
										className="rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									>
										{t("login.forgot")}
									</Link>
								</div>
								<div className="relative">
									<FormControl>
										<Input
											type={showPassword ? "text" : "password"}
											autoComplete="current-password"
											placeholder={t("login.password.placeholder")}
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

					<Button type="submit" className="w-full" disabled={isPending}>
						{isPending && <Icons.spinner className="animate-spin" />}
						{isPending ? t("login.signing") : t("login.signin")}
					</Button>
				</form>
			</Form>
		</AuthShell>
	);
}
