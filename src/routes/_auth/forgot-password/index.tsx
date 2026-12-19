"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type React from "react";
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
import { Input } from "@/components/ui/input";
import {
	type ForgotPasswordRequest,
	useForgotPasswordMutation,
} from "@/hooks/mutations/useAuthMutations";
import { AuthShell } from "../-auth-shell";

export const Route = createFileRoute("/_auth/forgot-password/")({
	component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
	const { t } = useLanguage();
	const forgotPasswordSchema = z.object({
		email: z.email(t("login.validation.email.invalid")),
	});

	type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

	// React Hook Form with Zod validation
	const form = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: {
			email: "",
		},
	});

	// Use the new forgot password mutation hook
	const forgotPasswordMutation = useForgotPasswordMutation();

	// Handle form submission
	const onSubmit = async (data: ForgotPasswordFormData) => {
		try {
			const requestData: ForgotPasswordRequest = {
				email: data.email,
				encrypted_password: "",
			};

			await forgotPasswordMutation.mutateAsync(requestData);
		} catch (error) {
			// Handle forgot password error
			form.setError("root", {
				type: "manual",
				message: error instanceof Error ? error.message : t("forgot.error"),
			});
		}
	};

	return (
		<AuthShell
			title={t("forgot.title")}
			description={t("forgot.description")}
			footer={
				<Link
					to="/login"
					className="inline-flex items-center gap-1.5 rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<ArrowLeft className="size-4" />
					{t("forgot.backsignin")}
				</Link>
			}
		>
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
								<FormLabel>{t("forgot.email")}</FormLabel>
								<FormControl>
									<Input
										type="email"
										autoComplete="email"
										placeholder={t("forgot.email.placeholder")}
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<Button
						type="submit"
						className="w-full"
						disabled={forgotPasswordMutation.isPending}
					>
						{forgotPasswordMutation.isPending
							? t("forgot.sending")
							: t("forgot.send")}
					</Button>
				</form>
			</Form>
		</AuthShell>
	);
}
