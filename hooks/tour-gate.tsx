import {
	createContext,
	lazy,
	type ReactNode,
	Suspense,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";

export const TOUR_STORAGE_KEY = "Nestfeed_onboarding_complete";

// The onboarding tour (onboardjs + its steps + two API queries) only matters
// until the user finishes or skips it. This gate is the light part that wraps
// the dashboard: it reads the "done" flag and loads the tour on demand.
const TourRoot = lazy(() => import("@/components/onboarding-tour"));

interface TourGateValue {
	/** null until read from localStorage on the client. */
	isComplete: boolean | null;
	/** Forget that the tour was done; it starts again on /dashboard. */
	resetTour: () => void;
}

const TourGateContext = createContext<TourGateValue | null>(null);

export function TourGate({ children }: { children: ReactNode }) {
	const [isComplete, setIsComplete] = useState<boolean | null>(null);

	useEffect(() => {
		setIsComplete(localStorage.getItem(TOUR_STORAGE_KEY) === "true");
	}, []);

	const markComplete = useCallback(() => setIsComplete(true), []);
	const resetTour = useCallback(() => {
		localStorage.removeItem(TOUR_STORAGE_KEY);
		setIsComplete(false);
	}, []);

	const value = useMemo(
		() => ({ isComplete, resetTour }),
		[isComplete, resetTour],
	);

	return (
		<TourGateContext.Provider value={value}>
			{children}
			{isComplete === false && (
				<Suspense fallback={null}>
					<TourRoot onComplete={markComplete} />
				</Suspense>
			)}
		</TourGateContext.Provider>
	);
}

export function useTourController(): TourGateValue {
	const ctx = useContext(TourGateContext);
	if (!ctx) throw new Error("useTourController must be used within a TourGate");
	return ctx;
}
