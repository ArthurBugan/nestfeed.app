"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useTheme } from "@/components/theme-provider";

const Toaster = ({ ...props }: ToasterProps) => {
	// Follow the in-app theme (not just the OS) so toasts match the UI.
	const { resolvedTheme } = useTheme();
	return (
		<Sonner
			theme={(resolvedTheme ?? "system") as ToasterProps["theme"]}
			className="toaster group"
			toastOptions={{
				classNames: {
					toast: "!rounded-lg !shadow-lg !font-sans",
				},
			}}
			style={
				{
					"--normal-bg": "var(--popover)",
					"--normal-text": "var(--popover-foreground)",
					"--normal-border": "var(--border)",
				} as React.CSSProperties
			}
			{...props}
		/>
	);
};

export { Toaster };
