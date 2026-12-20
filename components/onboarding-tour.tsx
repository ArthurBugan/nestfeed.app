"use client";

import { useLocation } from "@tanstack/react-router";
import {
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	FolderKanban,
	Plus,
	Search,
	Sparkles,
	X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { YoutubeIcon } from "@/components/brand-icons";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { TourProvider, useOnboardingTour } from "@/hooks/useOnboardingTour";

// Step icons mapping
const STEP_ICONS: Record<string, React.ElementType> = {
	welcome: Sparkles,
	"connect-youtube": YoutubeIcon,
	"google-connect-btn": YoutubeIcon,
	"create-group": FolderKanban,
	"group-name": FolderKanban,
	"group-create": FolderKanban,
	"add-channels": FolderKanban,
	"open-group": FolderKanban,
	"add-channel-btn": Plus,
	"channel-search": Search,
	"channel-add": Plus,
	done: CheckCircle2,
};

function getStepIcon(stepId: string | undefined): React.ElementType {
	return STEP_ICONS[stepId || ""] || Sparkles;
}

export function OnboardingTour() {
	const { t } = useLanguage();
	const {
		isComplete,
		isRunning,
		currentStep,
		currentStepIndex,
		totalSteps,
		canGoNext,
		canGoPrevious,
		onNext,
		onPrevious,
		onSkip,
		startTour,
		completeTour,
	} = useOnboardingTour();

	const location = useLocation();
	const [showModal, setShowModal] = useState(false);
	const [spotlightTarget, setSpotlightTarget] = useState<HTMLElement | null>(
		null,
	);
	const overlayRef = useRef<HTMLDivElement>(null);

	// Auto-start tour on first dashboard visit
	useEffect(() => {
		if (!isComplete && !isRunning && location.pathname === "/dashboard") {
			const timer = setTimeout(() => {
				startTour();
				setShowModal(true);
			}, 1500);
			return () => clearTimeout(timer);
		}
	}, [location.pathname, isComplete, isRunning, startTour]);

	// Show/hide modal based on tour state
	useEffect(() => {
		setShowModal(isRunning && !!currentStep);
	}, [isRunning, currentStep]);

	// Update spotlight target when step changes
	useEffect(() => {
		if (!currentStep?.target) {
			setSpotlightTarget(null);
			return;
		}

		const updateTarget = () => {
			if (!currentStep?.target) return;
			const target = document.querySelector(currentStep.target as any);
			if (target) {
				setSpotlightTarget(target as HTMLElement);
				target.scrollIntoView({ behavior: "smooth", block: "center" });
			}
		};

		// Try immediately, then retry after a short delay (for navigation)
		updateTarget();
		const timer = setTimeout(updateTarget, 400);
		const timer2 = setTimeout(updateTarget, 800);

		return () => {
			clearTimeout(timer);
			clearTimeout(timer2);
		};
	}, [currentStep?.target, location.pathname]);

	const handleClose = useCallback(() => {
		setShowModal(false);
		onSkip();
	}, [onSkip]);

	const handleNext = useCallback(() => {
		if (currentStep?.action?.onClick) {
			currentStep.action.onClick();
		}
		if (currentStep?.id === "done") {
			completeTour();
		}
		onNext();
	}, [currentStep, onNext, completeTour]);

	if (!showModal || !currentStep) return null;

	const StepIcon = getStepIcon(currentStep.id);
	const progress =
		totalSteps > 0 ? ((currentStepIndex + 1) / totalSteps) * 100 : 0;
	const hasSpotlight = !!currentStep.target;

	// Calculate spotlight position
	const spotlightRect = spotlightTarget?.getBoundingClientRect?.() || null;
	const spotPadding = 16;

	return (
		<>
			{/* Overlay - always shown so the modal is modal */}
			<div
				ref={overlayRef}
				className="fixed inset-0 z-[9998] bg-foreground/40 transition-opacity duration-300 dark:bg-black/60"
				style={
					hasSpotlight && spotlightRect
						? {
								clipPath: `polygon(
                  0% 0%, 
                  100% 0%, 
                  100% 100%, 
                  0% 100%, 
                  0% ${spotlightRect.top - spotPadding}px,
                  ${spotlightRect.left - spotPadding}px ${spotlightRect.top - spotPadding}px,
                  ${spotlightRect.left - spotPadding}px ${spotlightRect.top + spotlightRect.height + spotPadding}px,
                  ${spotlightRect.left + spotlightRect.width + spotPadding}px ${spotlightRect.top + spotlightRect.height + spotPadding}px,
                  ${spotlightRect.left + spotlightRect.width + spotPadding}px ${spotlightRect.top - spotPadding}px,
                  0% ${spotlightRect.top - spotPadding}px
                )`,
							}
						: undefined
				}
			>
				{/* Spotlight border effect - only when target is found */}
				{hasSpotlight && spotlightRect && (
					<div
						className="pointer-events-none absolute rounded-xl border-2 border-primary"
						style={{
							left: spotlightRect.left - spotPadding - 2,
							top: spotlightRect.top - spotPadding - 2,
							width: spotlightRect.width + spotPadding * 2 + 4,
							height: spotlightRect.height + spotPadding * 2 + 4,
						}}
					/>
				)}
			</div>

			{/* Modal */}
			<div className="fixed inset-0 z-[9999] flex items-start justify-center pointer-events-none p-4">
				<div className="pointer-events-auto w-full max-w-lg mt-8">
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="onboarding-tour-title"
						className="relative overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-xl"
					>
						{/* Progress bar */}
						<div>
							<div className="h-0.5 w-full overflow-hidden bg-muted">
								<div
									className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
									style={{ width: `${progress}%` }}
								/>
							</div>
						</div>

						<div className="p-5 sm:p-6">
							{/* Close button */}
							<button
								type="button"
								onClick={handleClose}
								aria-label={t("onboarding.skip")}
								className="absolute top-3 right-3 grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								<X className="size-4" />
							</button>

							{/* Step icon */}
							<div className="mb-4">
								<div className="grid size-9 place-items-center rounded-md border bg-background">
									<StepIcon className="size-4 text-muted-foreground" />
								</div>
							</div>

							{/* Title */}
							<h3
								id="onboarding-tour-title"
								className="mb-1.5 pr-8 text-base font-semibold tracking-tight text-foreground"
							>
								{currentStep.title}
							</h3>

							{/* Description */}
							<div
								className="mb-6 text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_strong]:font-medium [&_strong]:text-foreground"
								dangerouslySetInnerHTML={{
									__html: currentStep.description,
								}}
							/>

							{/* Action buttons */}
							<div className="flex items-center justify-between gap-3">
								<div className="flex items-center gap-2">
									{canGoPrevious && (
										<Button
											variant="ghost"
											size="sm"
											onClick={onPrevious}
											className="text-muted-foreground hover:text-foreground"
										>
											<ChevronLeft />
											{t("onboarding.back")}
										</Button>
									)}
								</div>

								<div className="flex items-center gap-2">
									<Button
										variant="ghost"
										size="sm"
										onClick={handleClose}
										className="text-muted-foreground"
									>
										{t("onboarding.skip")}
									</Button>

									<Button size="sm" onClick={handleNext}>
										{currentStep.action?.label ||
											(currentStep.id === "done"
												? t("onboarding.finish")
												: t("onboarding.next"))}
										<ChevronRight />
									</Button>
								</div>
							</div>
						</div>

						{/* Step counter */}
						<div className="flex items-center justify-between border-t bg-muted/40 px-5 py-2.5 sm:px-6">
							<span className="tabular text-xs text-muted-foreground">
								{t("onboarding.step", {
									current: String(currentStepIndex + 1),
									total: String(totalSteps),
								})}
							</span>
							<div className="flex items-center gap-1">
								{Array.from({ length: Math.min(totalSteps, 10) }).map(
									(_, i) => (
										<div
											key={i}
											className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
												i === currentStepIndex
													? "w-4 bg-primary"
													: i < currentStepIndex
														? "w-1.5 bg-primary/50"
														: "w-1.5 bg-muted-foreground/25"
											}`}
										/>
									),
								)}
								{totalSteps > 10 && (
									<span className="text-xs text-muted-foreground ml-1">
										+{totalSteps - 10}
									</span>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

// Loaded on demand by TourGate (hooks/tour-gate.tsx) only while the tour is
// not finished, so finished users never download onboardjs or run the
// tour's API queries.
export default function TourRoot({ onComplete }: { onComplete: () => void }) {
	return (
		<TourProvider onComplete={onComplete}>
			<OnboardingTour />
		</TourProvider>
	);
}
