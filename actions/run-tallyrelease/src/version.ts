/**
 * Picks the resolved version from `npm view <pkg>@<spec> version --json`, which prints a string for
 * one match and an ascending array for several.
 */
export function latestVersion(viewOutput: string): string {
	const parsed = JSON.parse(viewOutput || "null") as string | string[] | null;
	const version = Array.isArray(parsed) ? parsed.at(-1) : parsed;
	if (!version) {
		throw new Error("No matching @tallyrelease/cli version");
	}
	return version;
}
