// Reads the expiry out of the API's JWT without verifying it. Only used to
// decide whether to show "Dashboard" instead of "Sign in" in the public
// header; the API still checks the token on every request.

function decodeBase64Url(part: string): string {
	const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
	const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
	return atob(padded);
}

/** True when the token looks like a JWT whose `exp` is still in the future. */
export function isSessionTokenUsable(
	token: string | undefined | null,
	now: number = Date.now(),
): boolean {
	if (!token) return false;
	const parts = token.split(".");
	if (parts.length !== 3) return false;
	try {
		const payload = JSON.parse(decodeBase64Url(parts[1])) as { exp?: unknown };
		// No expiry claim: trust the cookie's own lifetime.
		if (payload.exp === undefined) return true;
		return typeof payload.exp === "number" && payload.exp * 1000 > now;
	} catch {
		return false;
	}
}

/** Value of one cookie from a raw `Cookie` request header. */
export function readCookie(
	header: string | undefined | null,
	name: string,
): string | undefined {
	if (!header) return undefined;
	for (const part of header.split(";")) {
		const index = part.indexOf("=");
		if (index === -1) continue;
		if (part.slice(0, index).trim() !== name) continue;
		const value = part.slice(index + 1).trim();
		try {
			return decodeURIComponent(value);
		} catch {
			return value;
		}
	}
	return undefined;
}
