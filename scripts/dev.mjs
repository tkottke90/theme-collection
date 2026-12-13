// `npm run dev` — local development: builds each package's Storybook once,
// then serves the Eleventy site with live reload. Storybooks are static
// copies (rerun to pick up story changes); only the site itself is watched.
//
//   npm run dev                          # build every Storybook, then serve
//   npm run dev -- theme-zero-dawn ...   # build only the named Storybooks
//   npm run dev -- --skip-storybook      # reuse existing storybook-static builds
//
// Site: http://localhost:8080/themes/
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packagesDir = path.join(root, "packages");
const bin = path.join(root, "node_modules/.bin");
const CONCURRENCY = 4;

const all = readdirSync(packagesDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const args = process.argv.slice(2);
const skip = args.includes("--skip-storybook");
const requested = args.filter((a) => !a.startsWith("--"));
const unknown = requested.filter((a) => !all.includes(a));
if (unknown.length) {
  console.error(`Unknown package(s): ${unknown.join(", ")}\nAvailable: ${all.join(", ")}`);
  process.exit(1);
}
const toBuild = skip ? [] : requested.length ? requested : all;

let current = null;
process.on("SIGINT", () => current?.kill("SIGTERM"));
process.on("SIGTERM", () => current?.kill("SIGTERM"));

function run(label, cmd, cmdArgs, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd === "node" ? process.execPath : path.join(bin, cmd), cmdArgs, {
      cwd,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const lines = (stream, out) => {
      let buf = "";
      stream.on("data", (chunk) => {
        buf += chunk;
        const parts = buf.split("\n");
        buf = parts.pop();
        for (const line of parts) out.write(`[${label}] ${line}\n`);
      });
    };
    lines(child.stdout, process.stdout);
    lines(child.stderr, process.stderr);
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${label} exited with ${code}`)),
    );
    current = child;
  });
}

async function buildStorybooks(names) {
  const queue = [...names];
  const failed = [];
  const worker = async () => {
    for (let name = queue.shift(); name; name = queue.shift()) {
      console.log(`[storybook] building ${name}…`);
      try {
        await run(name, "storybook", ["build", "--quiet"], path.join(packagesDir, name));
      } catch (err) {
        failed.push(name);
        console.error(`[storybook] ${err.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, names.length) }, worker));
  if (failed.length) console.warn(`[storybook] failed to build: ${failed.join(", ")}`);
}

const siteDir = path.join(root, "apps/site");

await buildStorybooks(toBuild);

// Eleventy doesn't clean _site, so the copied Storybooks survive its rebuilds.
await run("site", "node", ["scripts/collect-storybooks.mjs"], siteDir).catch(() => {});

console.log("\nSite: http://localhost:8080/themes/\n");
await run("site", "eleventy", ["--serve", "--port=8080"], siteDir).catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
