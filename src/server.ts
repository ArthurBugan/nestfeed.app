// Server entry: TanStack Start's default handler, with public pages served
// from an in-memory HTML cache (lib/page-cache.ts).
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { createPageCache } from "@/lib/page-cache";

const pages = createPageCache();

export default createServerEntry({
	fetch(request) {
		return pages.handle(request, (req) => handler.fetch(req));
	},
});
