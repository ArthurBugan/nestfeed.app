import { AlertTriangle, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConfirmDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
	description: string;
	onConfirm: () => void;
	cancelText?: string;
	confirmText?: string;
	variant?: "default" | "destructive";
}

export function ConfirmDialog({
	open,
	onOpenChange,
	title,
	description,
	onConfirm,
	cancelText,
	confirmText,
	variant = "destructive",
}: ConfirmDialogProps) {
	const { t } = useLanguage();
	const destructive = variant === "destructive";
	const Icon = destructive ? Trash2 : AlertTriangle;
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent className="max-w-md">
				<div className="flex items-start gap-4">
					<div
						className={cn(
							"grid size-9 shrink-0 place-items-center rounded-lg border",
							destructive
								? "border-destructive/30 bg-destructive/10 text-destructive"
								: "bg-muted text-muted-foreground",
						)}
					>
						<Icon className="size-4" />
					</div>
					<AlertDialogHeader className="min-w-0 pt-0.5">
						<AlertDialogTitle>{title}</AlertDialogTitle>
						<AlertDialogDescription className="break-words">
							{description}
						</AlertDialogDescription>
					</AlertDialogHeader>
				</div>
				<AlertDialogFooter>
					<AlertDialogCancel
						className={buttonVariants({ variant: "outline", size: "sm" })}
					>
						{cancelText ?? t("confirm.cancel")}
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={(e) => {
							e.preventDefault();
							onConfirm();
						}}
						className={buttonVariants({
							variant: destructive ? "destructive" : "default",
							size: "sm",
						})}
					>
						{confirmText ?? t("confirm.delete")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
