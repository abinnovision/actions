import { describe, expect, it } from "vitest";

import { latestVersion } from "./version.js";

describe("latestVersion", () => {
	it("returns a single match", () => {
		expect(latestVersion('"0.8.0"\n')).toBe("0.8.0");
	});

	it("returns the highest of several matches", () => {
		expect(latestVersion('["0.8.0","0.8.1","0.9.0"]')).toBe("0.9.0");
	});

	it("fails without a match", () => {
		expect(() => latestVersion("")).toThrow("No matching");
		expect(() => latestVersion("[]")).toThrow("No matching");
	});
});
