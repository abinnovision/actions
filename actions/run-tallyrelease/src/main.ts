import * as cache from "@actions/cache";
import * as core from "@actions/core";
import * as tc from "@actions/tool-cache";
import { execFile, spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

import { parseArgs, withOut } from "./args.js";
import { parseGithubOutput } from "./outputs.js";
import { latestVersion } from "./version.js";

const PACKAGE = "@tallyrelease/cli";
const CLI_DIR = path.join("node_modules", "@tallyrelease", "cli");

/** Runs `npm <command> @tallyrelease/cli@<spec> ...args` and returns stdout. */
async function npm(
	command: string,
	spec: string,
	args: string[],
): Promise<string> {
	const win = process.platform === "win32";
	// cmd.exe treats `^`, `<` and `>` specially, so the spec is quoted there.
	const pkg = win ? `"${PACKAGE}@${spec}"` : `${PACKAGE}@${spec}`;
	try {
		const { stdout } = await promisify(execFile)(
			win ? "npm.cmd" : "npm",
			[command, pkg, ...args],
			{ shell: win },
		);
		return stdout;
	} catch (error) {
		throw new Error(
			`npm ${command} ${PACKAGE}@${spec} failed (npm must be on PATH): ${error instanceof Error ? error.message : String(error)}`,
			{ cause: error },
		);
	}
}

/**
 * Returns the directory holding the installed CLI, reusing the tool cache and the actions cache
 * keyed by the resolved exact version.
 */
async function installCli(spec: string, tempDir: string): Promise<string> {
	const version = latestVersion(await npm("view", spec, ["version", "--json"]));

	const tcPath = tc.find("tallyrelease", version);
	if (tcPath) {
		core.info(`tallyrelease ${version} restored from tool cache`);
		return tcPath;
	}

	const dir = path.join(tempDir, "run-tallyrelease-cli", version);
	const key = `run-tallyrelease-cli-${version}-${process.platform}-${process.arch}`;
	if (await cache.restoreCache([dir], key)) {
		core.info(`tallyrelease ${version} restored from actions cache`);
	} else {
		await npm("install", version, [
			"--prefix",
			dir,
			"--no-audit",
			"--no-fund",
			"--ignore-scripts",
			"--no-package-lock",
		]);
		try {
			await cache.saveCache([dir], key);
		} catch (error) {
			core.warning(
				error instanceof Error
					? error.message
					: "Failed to save to actions cache",
			);
		}
	}
	return await tc.cacheDir(dir, "tallyrelease", version);
}

void (async () => {
	const token = core.getInput("token");
	const tempDir = process.env["RUNNER_TEMP"] ?? tmpdir();
	const cliDir = await installCli(
		core.getInput("version", { required: true }),
		tempDir,
	);
	const cliPath = path.join(cliDir, CLI_DIR);
	const { version: cliVersion } = JSON.parse(
		readFileSync(path.join(cliPath, "package.json"), "utf8"),
	) as { version: string };
	core.info(`tallyrelease ${cliVersion}`);
	core.setOutput("cli-version", cliVersion);

	const { args, out } = withOut(
		parseArgs(core.getInput("args", { required: true })),
		tempDir,
	);
	// The CLI writes to a private file so outputs can be re-emitted and `releases` also saved as a file.
	const outputFile = path.join(
		tempDir,
		`tallyrelease-github-output-${randomUUID()}`,
	);
	writeFileSync(outputFile, "");
	const exitCode = await new Promise<number | null>((resolve, reject) => {
		spawn(process.execPath, [path.join(cliPath, "dist", "bin.js"), ...args], {
			env: {
				...process.env,
				GITHUB_OUTPUT: outputFile,
				...(token ? { GITHUB_TOKEN: token } : {}),
			},
			stdio: "inherit",
		})
			.on("error", reject)
			.on("close", resolve);
	});

	// Also after a failure: the file may be partially written.
	for (const [key, value] of parseGithubOutput(
		readFileSync(outputFile, "utf8"),
	)) {
		core.setOutput(key, value);
		if (key === "releases") {
			const releasesFile = path.join(tempDir, "tallyrelease-releases.json");
			writeFileSync(releasesFile, value);
			core.setOutput("releases-file", releasesFile);
		}
	}

	// Also after a failure: the document may be written before the command exits non-zero.
	if (out !== undefined) {
		const file = path.resolve(out);
		if (existsSync(file)) {
			core.setOutput("result-file", file);
			core.setOutput("result", readFileSync(file, "utf8").trim());
		}
	}
	if (exitCode !== 0) {
		core.setFailed(
			exitCode === null
				? "tallyrelease was terminated by a signal"
				: `tallyrelease exited with code ${String(exitCode)}`,
		);
	}
})().catch((error: unknown) => {
	core.setFailed(error instanceof Error ? error.message : String(error));
});
