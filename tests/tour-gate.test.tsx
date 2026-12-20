import { beforeEach, describe, expect, it, mock } from "bun:test";
import { act, render, screen, waitFor } from "@testing-library/react";

// Stand-in for the heavy tour (onboardjs + API queries).
const tourMounted = mock(() => {});
mock.module("@/components/onboarding-tour", () => ({
	default: ({ onComplete }: { onComplete: () => void }) => {
		tourMounted();
		return (
			<button type="button" onClick={onComplete}>
				finish tour
			</button>
		);
	},
}));

const { TOUR_STORAGE_KEY, TourGate, useTourController } = await import(
	"@/hooks/tour-gate"
);

function RedoButton() {
	const { resetTour } = useTourController();
	return (
		<button type="button" onClick={resetTour}>
			redo
		</button>
	);
}

describe("TourGate", () => {
	beforeEach(() => {
		window.localStorage.clear();
		tourMounted.mockClear();
	});

	it("never loads the tour for users who finished it", async () => {
		window.localStorage.setItem(TOUR_STORAGE_KEY, "true");
		render(
			<TourGate>
				<p>dashboard</p>
			</TourGate>,
		);
		await new Promise((r) => setTimeout(r, 20));
		expect(screen.getByText("dashboard")).toBeTruthy();
		expect(screen.queryByText("finish tour")).toBeNull();
		expect(tourMounted).not.toHaveBeenCalled();
	});

	it("loads the tour for new users and unloads it once finished", async () => {
		render(
			<TourGate>
				<p>dashboard</p>
			</TourGate>,
		);
		const finish = await screen.findByText("finish tour");
		act(() => finish.click());
		await waitFor(() => expect(screen.queryByText("finish tour")).toBeNull());
	});

	it("lets settings restart the tour", async () => {
		window.localStorage.setItem(TOUR_STORAGE_KEY, "true");
		render(
			<TourGate>
				<RedoButton />
			</TourGate>,
		);
		await new Promise((r) => setTimeout(r, 20));
		expect(screen.queryByText("finish tour")).toBeNull();
		act(() => screen.getByText("redo").click());
		expect(window.localStorage.getItem(TOUR_STORAGE_KEY)).toBeNull();
		expect(await screen.findByText("finish tour")).toBeTruthy();
	});

	it("useTourController throws outside the gate", () => {
		expect(() => render(<RedoButton />)).toThrow(
			"useTourController must be used within a TourGate",
		);
	});
});
