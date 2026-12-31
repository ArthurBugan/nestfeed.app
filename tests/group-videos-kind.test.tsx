import { beforeEach, describe, expect, it, mock } from "bun:test";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

type Params = { kind?: string; page?: number };
const calls: Params[] = [];
let videos: Array<Record<string, unknown>> = [];

mock.module("@/components/language-provider", () => ({
	useLanguage: () => ({ t: (key: string) => key, language: "en" }),
	localeOf: () => "en-US",
}));
mock.module("@/hooks/useQuery/useGroups", () => ({
	useGroup: () => ({ data: { channels: [] } }),
}));
mock.module("@/hooks/useQuery/useGroupVideos", () => ({
	useGroupVideos: (_groupId: string, params: Params) => {
		calls.push(params);
		return {
			data: {
				data: videos,
				pagination: { total: videos.length, page: 1, limit: 8, totalPages: 1 },
			},
			isLoading: false,
			error: null,
			refetch: () => {},
			isFetching: false,
		};
	},
	useDeleteAllGroupVideos: () => ({ mutate: () => {}, isPending: false }),
}));

const { GroupVideosList } = await import("@/components/group-videos-list");

const video = (id: string, isShort: boolean) => ({
	id,
	externalId: id,
	title: `title ${id}`,
	description: "",
	thumbnail: "https://i.example/t.jpg",
	publishedAt: "2026-12-01T00:00:00Z",
	channelId: "UCx",
	groupId: "g1",
	contentType: "youtube",
	url: `https://www.youtube.com/watch?v=${id}`,
	isShort,
});

const chip = (label: string) => screen.getByRole("button", { name: label });
const lastKind = () => calls.at(-1)?.kind;

describe("group videos kind filter", () => {
	beforeEach(() => {
		calls.length = 0;
		videos = [video("a", false), video("b", true)];
		localStorage.clear();
	});

	it("offers All, Videos and Shorts and starts on All", () => {
		render(<GroupVideosList groupId="g1" />);
		for (const label of [
			"groups2.videos.kind.all",
			"groups2.videos.kind.videos",
			"groups2.videos.kind.shorts",
		]) {
			expect(chip(label)).toBeTruthy();
		}
		expect(chip("groups2.videos.kind.all").getAttribute("aria-pressed")).toBe(
			"true",
		);
		expect(lastKind()).toBeUndefined();
	});

	it("asks the API for the chosen kind and remembers it per group", async () => {
		const { unmount } = render(<GroupVideosList groupId="g1" />);
		await userEvent.click(chip("groups2.videos.kind.shorts"));
		expect(lastKind()).toBe("shorts");
		expect(
			chip("groups2.videos.kind.shorts").getAttribute("aria-pressed"),
		).toBe("true");
		expect(JSON.parse(localStorage.getItem("groupVideosKind") ?? "{}")).toEqual(
			{ g1: "shorts" },
		);
		unmount();

		// Back on the same group the choice comes back; other groups start on All.
		const again = render(<GroupVideosList groupId="g1" />);
		await waitFor(() => expect(lastKind()).toBe("shorts"));
		again.unmount();
		render(<GroupVideosList groupId="g2" />);
		await waitFor(() => expect(lastKind()).toBeUndefined());
	});

	it("choosing All forgets the group's choice", async () => {
		localStorage.setItem("groupVideosKind", JSON.stringify({ g1: "videos" }));
		render(<GroupVideosList groupId="g1" />);
		await waitFor(() => expect(lastKind()).toBe("videos"));
		await userEvent.click(chip("groups2.videos.kind.all"));
		expect(lastKind()).toBeUndefined();
		expect(localStorage.getItem("groupVideosKind")).toBe("{}");
	});

	it("marks Shorts on their thumbnails", () => {
		render(<GroupVideosList groupId="g1" />);
		expect(screen.getAllByText("groups2.videos.short")).toHaveLength(1);
	});

	it("says there are no Shorts when the Shorts filter is empty", async () => {
		videos = [];
		render(<GroupVideosList groupId="g1" />);
		await userEvent.click(chip("groups2.videos.kind.shorts"));
		expect(screen.getByText("groups2.videos.noshorts")).toBeTruthy();
	});
});
