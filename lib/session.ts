import { createServerFn } from "@tanstack/react-start";
import {
	getRequestHeader,
	setResponseHeader,
} from "@tanstack/react-start/server";
import { useEffect, useState } from "react";
import { isSessionTokenUsable, readCookie } from "@/lib/session-token";

// The API's `auth-token` cookie is HttpOnly on .nestfeed.app, so page
// scripts cannot see it, but requests to this site carry it. Asking the
// server after hydration keeps the public HTML identical for everyone (and
// so cacheable) while the header can still offer "Dashboard".
export const getSessionHint = createServerFn({ method: "GET" }).handler(
	async () => {
		setResponseHeader("Cache-Control", "private, no-store");
		// Parsed by hand: start-server-core's getCookie collides with another
		// getCookie in the bundled server entry (nitro build error).
		const token = readCookie(getRequestHeader("cookie"), "auth-token");
		return { signedIn: isSessionTokenUsable(token) };
	},
);

let cached: Promise<boolean> | null = null;

/** Forget the cached answer (call after logging out). */
export function resetSessionHint() {
	cached = null;
}

/** Whether the server sees a usable session (asked once per page load). */
export function isSignedIn(): Promise<boolean> {
	cached ??= getSessionHint()
		.then((r) => r.signedIn)
		.catch(() => false);
	return cached;
}

/** `true` once the server confirms a session; `false` until then. */
export function useSignedIn(): boolean {
	const [signedIn, setSignedIn] = useState(false);
	useEffect(() => {
		let active = true;
		void isSignedIn().then((value) => {
			if (active) setSignedIn(value);
		});
		return () => {
			active = false;
		};
	}, []);
	return signedIn;
}
