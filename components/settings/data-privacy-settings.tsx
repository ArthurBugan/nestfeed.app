"use client";

import { Download, FileText, Shield, Trash2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function DataPrivacySettings() {
	const { t } = useLanguage();
	const [dataSharing, setDataSharing] = useState(false);
	const [analytics, setAnalytics] = useState(true);
	const [deleteConfirmation, setDeleteConfirmation] = useState("");

	return <div>lalalal</div>;

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>{t("privacy.settings.title")}</CardTitle>
					<CardDescription>
						{t("privacy.settings.desc")}
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<Label htmlFor="data-sharing">{t("privacy.sharing")}</Label>
							<p className="text-sm text-muted-foreground">
								{t("privacy.sharing.desc")}
							</p>
						</div>
						<Switch
							id="data-sharing"
							checked={dataSharing}
							onCheckedChange={setDataSharing}
						/>
					</div>

					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<Label htmlFor="analytics">{t("privacy.analytics")}</Label>
							<p className="text-sm text-muted-foreground">
								{t("privacy.analytics.desc")}
							</p>
						</div>
						<Switch
							id="analytics"
							checked={analytics}
							onCheckedChange={setAnalytics}
						/>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>{t("privacy.export.title")}</CardTitle>
					<CardDescription>{t("privacy.export.desc")}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<p className="text-sm text-muted-foreground">
						{t("privacy.export.body")}
					</p>
					<div className="flex flex-wrap gap-2">
						<Button variant="outline">
							<Download className="mr-2 h-4 w-4" />
							{t("privacy.export.json")}
						</Button>
						<Button variant="outline">
							<Download className="mr-2 h-4 w-4" />
							{t("privacy.export.csv")}
						</Button>
						<Button variant="outline">
							<FileText className="mr-2 h-4 w-4" />
							{t("privacy.export.report")}
						</Button>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>{t("privacy.retention.title")}</CardTitle>
					<CardDescription>{t("privacy.retention.desc")}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="space-y-2">
						<div className="flex justify-between py-2 border-b">
							<span className="text-sm">{t("privacy.retention.logs")}</span>
							<span className="text-sm text-muted-foreground">{t("privacy.retention.days", { count: "90" })}</span>
						</div>
						<div className="flex justify-between py-2 border-b">
							<span className="text-sm">{t("privacy.retention.deletedgroups")}</span>
							<span className="text-sm text-muted-foreground">{t("privacy.retention.days", { count: "30" })}</span>
						</div>
						<div className="flex justify-between py-2 border-b">
							<span className="text-sm">{t("privacy.retention.analytics")}</span>
							<span className="text-sm text-muted-foreground">{t("privacy.retention.year")}</span>
						</div>
						<div className="flex justify-between py-2">
							<span className="text-sm">{t("privacy.retention.account")}</span>
							<span className="text-sm text-muted-foreground">
								{t("privacy.retention.untildeletion")}
							</span>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card className="border-destructive">
				<CardHeader>
					<CardTitle className="text-destructive">{t("account.danger")}</CardTitle>
					<CardDescription>
						{t("privacy.danger.desc")}
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<Alert>
						<Shield className="h-4 w-4" />
						<AlertDescription>
							{t("privacy.danger.alert")}
						</AlertDescription>
					</Alert>

					<div className="space-y-4">
						<div>
							<Dialog>
								<DialogTrigger asChild>
									<Button variant="destructive">
										<Trash2 className="mr-2 h-4 w-4" />
										{t("privacy.delete.button")}
									</Button>
								</DialogTrigger>
								<DialogContent>
									<DialogHeader>
										<DialogTitle>{t("privacy.delete.title")}</DialogTitle>
										<DialogDescription>
											{t("privacy.delete.desc")}
										</DialogDescription>
									</DialogHeader>
									<div className="grid gap-4 py-4">
										<Label htmlFor="delete-confirmation">
											{t("privacy.delete.type")}
										</Label>
										<Input
											id="delete-confirmation"
											value={deleteConfirmation}
											onChange={(e) => setDeleteConfirmation(e.target.value)}
										/>
									</div>
									<DialogFooter>
										<Button
											variant="destructive"
											disabled={deleteConfirmation !== "DELETE"}
										>
											{t("privacy.delete.confirm")}
										</Button>
									</DialogFooter>
								</DialogContent>
							</Dialog>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
