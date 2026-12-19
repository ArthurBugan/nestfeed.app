"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import { apiClient } from "@/hooks/api/api-client";
import { AuthShell, PasswordToggle } from "../../../-auth-shell";

export const Route = createFileRoute("/_auth/forgot-password/confirm/$id/")({
	component: ForgotPasswordConfirmPage,
});

const makeResetPasswordSchema = (minMessage: string) =>
	z.object({
		password: z.string().min(6, minMessage),
		password_confirmation: z.string().min(6, minMessage),
	});

type ResetPasswordFormData = z.infer<
	ReturnType<typeof makeResetPasswordSchema>
>;

function ForgotPasswordConfirmPage() {
	const { t } = useLanguage();
	const { id } = Route.useParams();
	const [isPending, setIsPending] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);

	const form = useForm<ResetPasswordFormData>({
		resolver: zodResolver(
			makeResetPasswordSchema(t("register.validation.password.min")),
		),
		defaultValues: {
			password: "",
			password_confirmation: "",
		},
	});

	const onSubmit = async (data: ResetPasswordFormData) => {
		if (data.password !== data.password_confirmation) {
			form.setError("password_confirmation", {
				type: "manual",
				message: t("forgot.confirm.error.match"),
			});
			return;
		}

		setIsPending(true);
		setError(null);

		try {
			await apiClient.post(`/forget-password/confirm/${id}`, {
				password: data.password,
				password_confirmation: data.password_confirmation,
			});

			toast.success(t("forgot.confirm.success"));
			window.location.href = "/forgot-password/success/new-password";
		} catch (err: any) {
			setError(err.message || t("forgot.confirm.error.default"));
		} finally {
			setIsPending(false);
		}
	};

	return (
		<AuthShell
			title={t("forgot.confirm.title")}
			description={t("forgot.confirm.desc")}
			footer={
				<Link
					to="/login"
					className="inline-flex items-center gap-1.5 rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<ArrowLeft className="size-4" />
					{t("forgot.confirm.back")}
				</Link>
			}
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-4"
					noValidate
				>
					{error && (
						<Alert variant="destructive" className="text-sm">
							<AlertDescription>{error}</AlertDescription>
						</Alert>
					)}

					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("forgot.confirm.newpassword")}</FormLabel>
								<div className="relative">
									<FormControl>
										<Input
											type={showPassword ? "text" : "password"}
											autoComplete="new-password"
											className="pr-10"
											{...field}
										/>
									</FormControl>
									<PasswordToggle
										visible={showPassword}
										onToggle={() => setShowPassword((x) => !x)}
									/>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="password_confirmation"
						render={({ field }) => (
							<FormItem className="space-y-1.5">
								<FormLabel>{t("forgot.confirm.confirmpassword")}</FormLabel>
								<div className="relative">
									<FormControl>
										<Input
											type={showConfirm ? "text" : "password"}
											autoComplete="new-password"
											className="pr-10"
											{...field}
										/>
									</FormControl>
									<PasswordToggle
										visible={showConfirm}
										onToggle={() => setShowConfirm((x) => !x)}
									/>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					<Button type="submit" className="w-full" disabled={isPending}>
						{isPending && <Loader2 className="animate-spin" />}
						{t("forgot.confirm.reset")}
					</Button>
				</form>
			</Form>
		</AuthShell>
	);
}
