/**
 * Renders schema.org structured data. Serialized via innerHTML so SSR and
 * hydration produce identical markup; "<" is escaped so content can never
 * close the script tag.
 */
export function JsonLd({ data }: { data: unknown }) {
	const json = JSON.stringify(data).replace(/</g, "\\u003c");
	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: serialized, escaped JSON built from trusted local data
			dangerouslySetInnerHTML={{ __html: json }}
		/>
	);
}
