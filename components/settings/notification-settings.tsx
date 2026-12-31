"use client";

import { Globe, Mail, Smartphone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";

export function NotificationSettings() {
	const { t } = useLanguage();
	const [emailNotifications, setEmailNotifications] = useState(true);
	const [pushNotifications, setPushNotifications] = useState(false);
	const [inAppNotifications, setInAppNotifications] = useState(true);
	const [emailFrequency, setEmailFrequency] = useState("daily");

	const [notifications, setNotifications] = useState({
		newVideos: true,
		subscriberMilestones: true,
		channelUpdates: true,
		weeklyReports: true,
		systemUpdates: false,
		marketingEmails: false,
	});

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>{t("notif.channels.title")}</CardTitle>
					<CardDescription>
						{t("notif.channels.desc")}
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<Mail className="h-5 w-5 text-muted-foreground" />
							<div className="space-y-0.5">
								<Label htmlFor="email-notifications">{t("notif.email")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.email.desc")}
								</p>
							</div>
						</div>
						<Switch
							id="email-notifications"
							checked={emailNotifications}
							onCheckedChange={setEmailNotifications}
						/>
					</div>

					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<Smartphone className="h-5 w-5 text-muted-foreground" />
							<div className="space-y-0.5">
								<Label htmlFor="push-notifications">{t("notif.push")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.push.desc")}
								</p>
							</div>
						</div>
						<Switch
							id="push-notifications"
							checked={pushNotifications}
							onCheckedChange={setPushNotifications}
						/>
					</div>

					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<Globe className="h-5 w-5 text-muted-foreground" />
							<div className="space-y-0.5">
								<Label htmlFor="in-app-notifications">
									{t("notif.inapp")}
								</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.inapp.desc")}
								</p>
							</div>
						</div>
						<Switch
							id="in-app-notifications"
							checked={inAppNotifications}
							onCheckedChange={setInAppNotifications}
						/>
					</div>
				</CardContent>
			</Card>

			{emailNotifications && (
				<Card>
					<CardHeader>
						<CardTitle>{t("notif.frequency.title")}</CardTitle>
						<CardDescription>
							{t("notif.frequency.desc")}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<RadioGroup
							value={emailFrequency}
							onValueChange={setEmailFrequency}
						>
							<div className="grid gap-4">
								<div className="flex items-center space-x-3 space-y-0">
									<RadioGroupItem value="realtime" id="realtime" />
									<Label htmlFor="realtime">{t("notif.frequency.realtime")}</Label>
								</div>
								<div className="flex items-center space-x-3 space-y-0">
									<RadioGroupItem value="daily" id="daily" />
									<Label htmlFor="daily">{t("notif.frequency.daily")}</Label>
								</div>
								<div className="flex items-center space-x-3 space-y-0">
									<RadioGroupItem value="weekly" id="weekly" />
									<Label htmlFor="weekly">{t("notif.frequency.weekly")}</Label>
								</div>
								<div className="flex items-center space-x-3 space-y-0">
									<RadioGroupItem value="never" id="never" />
									<Label htmlFor="never">{t("notif.frequency.never")}</Label>
								</div>
							</div>
						</RadioGroup>
					</CardContent>
				</Card>
			)}

			<Card>
				<CardHeader>
					<CardTitle>{t("notif.types.title")}</CardTitle>
					<CardDescription>
						{t("notif.types.desc")}
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="space-y-4">
						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="new-videos">{t("notif.newvideos")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.newvideos.desc")}
								</p>
							</div>
							<Switch
								id="new-videos"
								checked={notifications.newVideos}
								onCheckedChange={(checked) =>
									setNotifications({ ...notifications, newVideos: checked })
								}
							/>
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="subscriber-milestones">
									{t("notif.milestones")}
								</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.milestones.desc")}
								</p>
							</div>
							<Switch
								id="subscriber-milestones"
								checked={notifications.subscriberMilestones}
								onCheckedChange={(checked) =>
									setNotifications({
										...notifications,
										subscriberMilestones: checked,
									})
								}
							/>
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="channel-updates">{t("notif.channelupdates")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.channelupdates.desc")}
								</p>
							</div>
							<Switch
								id="channel-updates"
								checked={notifications.channelUpdates}
								onCheckedChange={(checked) =>
									setNotifications({
										...notifications,
										channelUpdates: checked,
									})
								}
							/>
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="weekly-reports">{t("notif.weeklyreports")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.weeklyreports.desc")}
								</p>
							</div>
							<Switch
								id="weekly-reports"
								checked={notifications.weeklyReports}
								onCheckedChange={(checked) =>
									setNotifications({ ...notifications, weeklyReports: checked })
								}
							/>
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="system-updates">{t("notif.system")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.system.desc")}
								</p>
							</div>
							<Switch
								id="system-updates"
								checked={notifications.systemUpdates}
								onCheckedChange={(checked) =>
									setNotifications({ ...notifications, systemUpdates: checked })
								}
							/>
						</div>

						<div className="flex items-center justify-between">
							<div className="space-y-0.5">
								<Label htmlFor="marketing-emails">{t("notif.marketing")}</Label>
								<p className="text-sm text-muted-foreground">
									{t("notif.marketing.desc")}
								</p>
							</div>
							<Switch
								id="marketing-emails"
								checked={notifications.marketingEmails}
								onCheckedChange={(checked) =>
									setNotifications({
										...notifications,
										marketingEmails: checked,
									})
								}
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<div className="flex justify-end">
				<Button>{t("notif.save")}</Button>
			</div>
		</div>
	);
}
