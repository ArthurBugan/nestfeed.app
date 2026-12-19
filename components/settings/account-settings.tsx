"use client";

import {
	AlertTriangle,
	Check,
	Eye,
	EyeOff,
	Link,
	RefreshCw,
	Trash2,
	Unlink,
} from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { useTourController } from "@/components/onboarding-tour";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Icons } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SettingsRow, SettingsSection } from "@/components/settings/settings-section";
import {
	useDeleteAccountMutation,
	useUpdatePasswordMutation,
} from "@/hooks/mutations/useAuthMutations";
import {
	useCheckDiscordSession,
	useCheckGoogleSession,
	useDisconnectDiscordSession,
	useDisconnectGoogleSession,
} from "@/hooks/useQuery/useSocialLogin";
import { useUser } from "@/hooks/useQuery/useUser";

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;

export function AccountSettings() {
	const { t } = useLanguage();
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [deleteConfirmation, setDeleteConfirmation] = useState("");
	const [acknowledgeDataLoss, setAcknowledgeDataLoss] = useState(false);
	const [acknowledgeNoRecovery, setAcknowledgeNoRecovery] = useState(false);
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const ids = useId();
	const { data: user } = useUser();
	const { data: discordSession } = useCheckDiscordSession();
	const { data: googleSession } = useCheckGoogleSession();
	const disconnectGoogleMutation = useDisconnectGoogleSession();
	const disconnectDiscordMutation = useDisconnectDiscordSession();
	const deleteAccountMutation = useDeleteAccountMutation();
	const { mutateAsync: updatePasswordMutation, isPending: passwordMutation } =
		useUpdatePasswordMutation();

	const [socialConnections, setSocialConnections] = useState({
		discord: { connected: false, expired: false },
		google: { connected: false, expired: false },
	});

	const { resetTour } = useTourController();

	const handleRedoTour = () => {
		resetTour();
	};

	useEffect(() => {
		if (discordSession)
			setSocialConnections((p) => ({
				...p,
				discord: {
					connected: discordSession.connected,
					expired: discordSession.expired,
				},
			}));
	}, [discordSession]);
	useEffect(() => {
		if (googleSession)
			setSocialConnections((p) => ({
				...p,
				google: {
					connected: googleSession.connected,
					expired: googleSession.expired,
				},
			}));
	}, [googleSession]);

	const handleConnect = async (provider: "google" | "discord") => {
		window.location.href = `${VITE_BASE_URL}/auth/${provider}`;
	};

	const handleDisconnect = async (provider: "google" | "discord") => {
		if (provider === "google") await disconnectGoogleMutation.mutateAsync();
		else await disconnectDiscordMutation.mutateAsync();
	};

	const canDeleteAccount =
		deleteConfirmation === "DELETE" &&
		acknowledgeDataLoss &&
		acknowledgeNoRecovery;

	const passwordTooShort = newPassword.length > 0 && newPassword.length < 6;
	const passwordMismatch =
		confirmPassword.length > 0 && newPassword !== confirmPassword;
	const canUpdatePassword =
		!!newPassword &&
		newPassword === confirmPassword &&
		newPassword.length >= 6 &&
		!passwordMutation;

	const providers = [
		{
			id: "google" as const,
			name: t("account.google"),
			icon: <Icons.google />,
			state: socialConnections.google,
		},
		{
			id: "discord" as const,
			name: t("account.discord"),
			icon: <Icons.discord />,
			state: socialConnections.discord,
		},
	];

	return (
		<>
			{/* Profile */}
			{user && (
				<SettingsSection
					title={t("pages2.account.profile")}
					description={t("pages2.account.profile.desc")}
				>
					<SettingsRow label={t("pages2.account.username")}>
						<span className="truncate text-sm text-muted-foreground">
							{user.username}
						</span>
					</SettingsRow>
					<SettingsRow label={t("pages2.account.email")}>
						<span className="truncate font-mono text-[13px] text-muted-foreground">
							{user.email}
						</span>
					</SettingsRow>
				</SettingsSection>
			)}

			{/* Social Connections */}
			<SettingsSection
				title={t("account.social")}
				description={t("pages2.account.social.desc")}
			>
				{providers.map((p) => (
					<SettingsRow
						key={p.id}
						icon={p.icon}
						label={p.name}
						description={
							p.state.connected ? (
								<span className="inline-flex items-center gap-1 text-primary">
									<Check className="size-3" /> {t("account.connected")}
								</span>
							) : (
								t("account.notconnected")
							)
						}
						stackOnMobile={false}
					>
						<Button
							size="sm"
							variant="outline"
							{...(p.id === "google"
								? { "data-tour": "google-connect-btn" }
								: {})}
							onClick={() =>
								p.state.connected
									? handleDisconnect(p.id)
									: handleConnect(p.id)
							}
						>
							{p.state.connected ? (
								<>
									<Unlink /> {t("account.disconnect")}
								</>
							) : (
								<>
									<Link /> {t("account.connect")}
								</>
							)}
						</Button>
					</SettingsRow>
				))}
			</SettingsSection>

			{/* Password */}
			<form
				onSubmit={(e) => {
					e.preventDefault();
					if (!canUpdatePassword) return;
					updatePasswordMutation({
						password: newPassword,
						passwordConfirmation: confirmPassword,
					});
				}}
			>
				<SettingsSection
					title={t("account.password.section")}
					description={t("pages2.account.password.desc")}
					footer={
						<Button type="submit" size="sm" disabled={!canUpdatePassword}>
							{t("account.updatepassword")}
						</Button>
					}
				>
					<SettingsRow
						label={t("account.newpassword")}
						htmlFor={`${ids}-new`}
						description={
							passwordTooShort ? (
								<span className="text-destructive">
									{t("pages2.account.password.min")}
								</span>
							) : undefined
						}
					>
						<PasswordInput
							id={`${ids}-new`}
							value={newPassword}
							onChange={setNewPassword}
							visible={showNewPassword}
							onToggle={() => setShowNewPassword((v) => !v)}
							invalid={passwordTooShort}
							autoComplete="new-password"
							showLabel={t("pages2.auth.showpassword")}
							hideLabel={t("pages2.auth.hidepassword")}
						/>
					</SettingsRow>
					<SettingsRow
						label={t("account.confirmpassword")}
						htmlFor={`${ids}-confirm`}
						description={
							passwordMismatch ? (
								<span className="text-destructive">
									{t("register.validation.confirmpassword.match")}
								</span>
							) : undefined
						}
					>
						<PasswordInput
							id={`${ids}-confirm`}
							value={confirmPassword}
							onChange={setConfirmPassword}
							visible={showConfirmPassword}
							onToggle={() => setShowConfirmPassword((v) => !v)}
							invalid={passwordMismatch}
							autoComplete="new-password"
							showLabel={t("pages2.auth.showpassword")}
							hideLabel={t("pages2.auth.hidepassword")}
						/>
					</SettingsRow>
				</SettingsSection>
			</form>

			{/* Tour */}
			<SettingsSection title={t("account.tour")}>
				<SettingsRow
					label={t("account.retour")}
					description={t("account.retour.desc")}
				>
					<Button size="sm" variant="outline" onClick={handleRedoTour}>
						<RefreshCw /> {t("account.retour.button")}
					</Button>
				</SettingsRow>
			</SettingsSection>

			{/* Danger zone */}
			<SettingsSection title={t("account.danger")} tone="danger">
				<SettingsRow
					label={t("account.delete")}
					description={t("account.delete.body")}
				>
					<Dialog
						open={deleteDialogOpen}
						onOpenChange={(o) => {
							setDeleteDialogOpen(o);
							if (!o) {
								setDeleteConfirmation("");
								setAcknowledgeDataLoss(false);
								setAcknowledgeNoRecovery(false);
							}
						}}
					>
						<DialogTrigger asChild>
							<Button
								variant="outline"
								size="sm"
								className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
							>
								<Trash2 /> {t("account.delete")}
							</Button>
						</DialogTrigger>
						<DialogContent className="sm:max-w-md">
							<DialogHeader>
								<DialogTitle className="flex items-center gap-2">
									<AlertTriangle className="size-4 text-destructive" />
									{t("account.delete.confirm")}
								</DialogTitle>
								<DialogDescription>
									{t("account.delete.irreversible")}{" "}
									{t("account.delete.body")}
								</DialogDescription>
							</DialogHeader>
							<div className="space-y-3">
								<div className="flex items-start gap-2.5">
									<Checkbox
										id={`${ids}-ack1`}
										className="mt-0.5"
										checked={acknowledgeDataLoss}
										onCheckedChange={(c) => setAcknowledgeDataLoss(c === true)}
									/>
									<Label htmlFor={`${ids}-ack1`} className="font-normal">
										{t("account.delete.check1")}
									</Label>
								</div>
								<div className="flex items-start gap-2.5">
									<Checkbox
										id={`${ids}-ack2`}
										className="mt-0.5"
										checked={acknowledgeNoRecovery}
										onCheckedChange={(c) =>
											setAcknowledgeNoRecovery(c === true)
										}
									/>
									<Label htmlFor={`${ids}-ack2`} className="font-normal">
										{t("account.delete.check2")}
									</Label>
								</div>
								<div className="space-y-1.5 pt-1">
									<Label htmlFor={`${ids}-type`} className="text-xs">
										{t("account.delete.type")}
									</Label>
									<Input
										id={`${ids}-type`}
										placeholder="DELETE"
										autoComplete="off"
										className="font-mono"
										value={deleteConfirmation}
										onChange={(e) => setDeleteConfirmation(e.target.value)}
									/>
								</div>
							</div>
							<DialogFooter className="gap-2">
								<Button
									variant="outline"
									size="sm"
									onClick={() => setDeleteDialogOpen(false)}
								>
									{t("account.delete.cancel")}
								</Button>
								<Button
									variant="destructive"
									size="sm"
									disabled={!canDeleteAccount || deleteAccountMutation.isPending}
									onClick={() => deleteAccountMutation.mutateAsync()}
								>
									{t("account.delete.confirm.btn")}
								</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</SettingsRow>
			</SettingsSection>
		</>
	);
}

function PasswordInput({
	id,
	value,
	onChange,
	visible,
	onToggle,
	invalid,
	autoComplete,
	showLabel,
	hideLabel,
}: {
	id: string;
	value: string;
	onChange: (v: string) => void;
	visible: boolean;
	onToggle: () => void;
	invalid?: boolean;
	autoComplete?: string;
	showLabel: string;
	hideLabel: string;
}) {
	return (
		<div className="relative w-full sm:w-64">
			<Input
				id={id}
				type={visible ? "text" : "password"}
				value={value}
				autoComplete={autoComplete}
				aria-invalid={invalid || undefined}
				onChange={(e) => onChange(e.target.value)}
				className="h-9 pr-10"
			/>
			<Button
				type="button"
				variant="ghost"
				size="icon-sm"
				onClick={onToggle}
				aria-label={visible ? hideLabel : showLabel}
				aria-pressed={visible}
				className="absolute right-0.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
			>
				{visible ? <EyeOff /> : <Eye />}
			</Button>
		</div>
	);
}
