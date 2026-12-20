// Preloaded by `bun test` (see bunfig.toml): gives tests a browser-like DOM
// and unmounts React trees between tests, as vitest + happy-dom did.
import { GlobalRegistrator } from "@happy-dom/global-registrator";

GlobalRegistrator.register({
	url: "http://localhost:3000/",
	// Analytics SDKs (OpenObserve) create a blank iframe once consent is given.
	settings: {
		enableIframePageLoading: true,
		// Never fetch third-party scripts in tests; treat them as loaded.
		handleDisabledFileLoadingAsSuccess: true,
	},
});

const { afterEach } = await import("bun:test");
const { cleanup } = await import("@testing-library/react");

afterEach(() => {
	cleanup();
});
