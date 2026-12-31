import {
	OnboardingProvider,
	type OnboardingStep,
	useOnboarding as useOnboardjsOnboarding,
} from "@onboardjs/react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { useLanguage } from "@/components/language-provider";
import { TOUR_STORAGE_KEY } from "./tour-gate";
import { useGroups } from "./useQuery/useGroups";
import { useCheckGoogleSession } from "./useQuery/useSocialLogin";

type TourPage =
	| "dashboard"
	| "group-form"
	| "settings-account"
	| "groups-list"
	| "group-detail"
	| "add-channel"
	| "unknown";

function detectPage(pathname: string): TourPage {
	if (pathname === "/dashboard" || pathname.startsWith("/dashboard?"))
		return "dashboard";
	if (
		pathname === "/dashboard/groups/new" ||
		pathname.startsWith("/dashboard/groups/new?")
	)
		return "group-form";
	if (pathname === "/dashboard/settings/account") return "settings-account";
	if (pathname === "/dashboard/groups") return "groups-list";
	if (/^\/dashboard\/groups\/[^/]+\/add-channel/.test(pathname))
		return "add-channel";
	if (/^\/dashboard\/groups\/[^/]+$/.test(pathname)) return "group-detail";
	return "unknown";
}

export interface TourStepData {
	id: string;
	title: string;
	description: string;
	target?: string;
	action?: {
		label: string;
		onClick: () => void;
	};
}

export interface TourContextValue {
	isComplete: boolean;
	isRunning: boolean;
	currentStep: TourStepData | null;
	currentStepIndex: number;
	totalSteps: number;
	canGoNext: boolean;
	canGoPrevious: boolean;
	startTour: () => void;
	resetTour: () => void;
	completeTour: () => void;
	onNext: () => void;
	onPrevious: () => void;
	onSkip: () => void;
	currentPage: TourPage;
}

/** A translation key (and its params), translated when the step renders. */
type Msg = { key: string; params?: Record<string, string> };
const msg = (key: string, params?: Record<string, string>): Msg => ({
	key,
	params,
});

interface RawStep {
	id: string;
	title: Msg;
	description: Msg;
	target?: string;
	action?: { label: Msg; onClick: () => void };
}

const TourContext = createContext<TourContextValue | null>(null);

// Dummy step component - we manage UI ourselves
function DummyStep() {
	return null;
}

// Inner provider that uses onboardjs hooks
function TourProviderInner({
	children,
	stepsData,
	onComplete,
}: {
	children: React.ReactNode;
	stepsData: TourStepData[];
	onComplete?: () => void;
}) {
	const location = useLocation();
	const currentPage = detectPage(location.pathname);

	const {
		state: onboardState,
		next,
		previous,
		skip,
	} = useOnboardjsOnboarding();

	const [isRunning, setIsRunning] = useState(false);
	const [isComplete, setIsComplete] = useState(() => {
		if (typeof window !== "undefined") {
			return localStorage.getItem(TOUR_STORAGE_KEY) === "true";
		}
		return false;
	});

	const currentStep = onboardState?.currentStep
		? stepsData.find((s) => s.id === (onboardState.currentStep as any).id) ||
			null
		: null;

	const stepIds = stepsData.map((s) => s.id);
	const currentStepId = onboardState?.currentStep?.id || null;
	const currentStepIndex = currentStepId
		? stepIds.indexOf(String(currentStepId))
		: 0;

	const completeTour = useCallback(() => {
		localStorage.setItem(TOUR_STORAGE_KEY, "true");
		setIsComplete(true);
		setIsRunning(false);
		onComplete?.();
	}, [onComplete]);

	const startTour = useCallback(() => {
		setIsRunning(true);
	}, []);

	const resetTour = useCallback(() => {
		localStorage.removeItem(TOUR_STORAGE_KEY);
		setIsComplete(false);
		setIsRunning(false);
	}, []);

	const onNext = useCallback(() => {
		next();
	}, [next]);

	const onPrevious = useCallback(() => {
		previous();
	}, [previous]);

	const onSkip = useCallback(() => {
		completeTour();
		skip();
	}, [completeTour, skip]);

	const value = useMemo<TourContextValue>(
		() => ({
			isComplete,
			isRunning,
			currentStep,
			currentStepIndex,
			totalSteps: stepsData.length,
			canGoNext: onboardState?.canGoNext ?? false,
			canGoPrevious: onboardState?.canGoPrevious ?? false,
			startTour,
			resetTour,
			completeTour,
			onNext,
			onPrevious,
			onSkip,
			currentPage,
		}),
		[
			isComplete,
			isRunning,
			currentStep,
			currentStepIndex,
			stepsData.length,
			onboardState?.canGoNext,
			onboardState?.canGoPrevious,
			startTour,
			resetTour,
			completeTour,
			onNext,
			onPrevious,
			onSkip,
			currentPage,
		],
	);

	return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

// Component that builds steps and wraps with OnboardingProvider
function StepsBuilder({
	children,
	onComplete,
}: {
	children: React.ReactNode;
	onComplete?: () => void;
}) {
	const navigate = useNavigate();
	const { t } = useLanguage();
	const { data: googleSession, isLoading: googleLoading } =
		useCheckGoogleSession();
	const { data: groupsData, isLoading: groupsLoading } = useGroups({
		limit: 1,
	});

	const isDataReady = !googleLoading && !groupsLoading;
	const hasGoogleConnected = googleSession?.connected ?? false;
	const hasGroups = (groupsData?.data?.length ?? 0) > 0;

	// Build step data — only after data is loaded so we don't default to false
	const rawSteps: RawStep[] = useMemo(() => {
		if (!isDataReady) return [];
		const s: RawStep[] = [];

		// Welcome
		s.push({
			id: "welcome",
			title: msg("onboarding.tour.welcome.title"),
			description: msg("onboarding.tour.welcome.desc"),
			target: "[data-tour='welcome-section']",
		});

		// Connect YouTube (only if not connected)
		if (!hasGoogleConnected) {
			s.push({
				id: "connect-youtube",
				title: msg("onboarding.tour.connect.title", { step: "1" }),
				description: msg("onboarding.tour.connect.desc"),
				target: "[data-tour='settings-nav-link']",
				action: {
					label: msg("onboarding.tour.connect.action"),
					onClick: () => navigate({ to: "/dashboard/settings/account" }),
				},
			});

			s.push({
				id: "google-connect-btn",
				title: msg("onboarding.tour.google.title"),
				description: msg("onboarding.tour.google.desc"),
				target: "[data-tour='google-connect-btn']",
			});
		}

		// Create first group (only if no groups)
		if (!hasGroups) {
			const stepNum = hasGoogleConnected ? "1" : "2";
			s.push({
				id: "create-group",
				title: msg("onboarding.tour.creategroup.title", { step: stepNum }),
				description: msg("onboarding.tour.creategroup.desc"),
				target: "[data-tour='new-group-btn']",
				action: {
					label: msg("onboarding.tour.creategroup.action"),
					onClick: () =>
						navigate({ to: "/dashboard/groups/new", search: { parentId: "" } }),
				},
			});

			s.push({
				id: "group-name",
				title: msg("onboarding.tour.groupname.title"),
				description: msg("onboarding.tour.groupname.desc"),
				target: "[data-tour='group-name-input']",
			});

			s.push({
				id: "group-create",
				title: msg("onboarding.tour.groupcreate.title"),
				description: msg("onboarding.tour.groupcreate.desc"),
				target: "[data-tour='group-create-btn']",
			});
		}

		// Add channels
		const addStepNum =
			!hasGoogleConnected && !hasGroups ? "3" : !hasGroups ? "2" : "1";
		s.push({
			id: "add-channels",
			title: msg("onboarding.tour.addchannels.title", { step: addStepNum }),
			description: msg("onboarding.tour.addchannels.desc"),
			target: "[data-tour='groups-nav-link']",
			action: {
				label: msg("onboarding.tour.addchannels.action"),
				onClick: () => navigate({ to: "/dashboard/groups" }),
			},
		});

		s.push({
			id: "open-group",
			title: msg("onboarding.tour.opengroup.title"),
			description: msg("onboarding.tour.opengroup.desc"),
			target: "[data-tour='first-group-link']",
		});

		s.push({
			id: "add-channel-btn",
			title: msg("onboarding.tour.addchannelbtn.title"),
			description: msg("onboarding.tour.addchannelbtn.desc"),
			target: "[data-tour='add-channel-btn']",
		});

		s.push({
			id: "channel-search",
			title: msg("onboarding.tour.search.title"),
			description: msg("onboarding.tour.search.desc"),
			target: "[data-tour='channel-search-input']",
		});

		s.push({
			id: "channel-add",
			title: msg("onboarding.tour.channeladd.title"),
			description: msg("onboarding.tour.channeladd.desc"),
			target: "[data-tour='channel-add-btn']",
		});

		// Done
		s.push({
			id: "done",
			title: msg("onboarding.tour.done.title"),
			description: msg("onboarding.tour.done.desc"),
		});

		return s;
	}, [isDataReady, hasGoogleConnected, hasGroups, navigate]);

	// Translated on every render (cheap); the onboardjs steps below only
	// depend on rawSteps, so a language change never restarts the tour.
	const stepsData: TourStepData[] = rawSteps.map((step) => ({
		...step,
		title: t(step.title.key, step.title.params),
		description: t(step.description.key),
		action: step.action && {
			...step.action,
			label: t(step.action.label.key),
		},
	}));

	// Convert to onboardjs steps
	const onboardjsSteps: OnboardingStep[] = useMemo(
		() =>
			rawSteps.map((step, i) => ({
				id: step.id,
				component: DummyStep,
				nextStep: rawSteps[i + 1]?.id || null,
			})),
		[rawSteps],
	);

	return (
		<OnboardingProvider
			key={isDataReady ? "ready" : "loading"}
			steps={onboardjsSteps}
			localStoragePersistence={undefined}
			initialStepId={rawSteps[0]?.id}
		>
			<TourProviderInner stepsData={stepsData} onComplete={onComplete}>
				{children}
			</TourProviderInner>
		</OnboardingProvider>
	);
}

export { StepsBuilder as TourProvider };

export function useOnboardingTour(): TourContextValue {
	const ctx = useContext(TourContext);
	if (!ctx)
		throw new Error("useOnboardingTour must be used within a TourProvider");
	return ctx;
}
