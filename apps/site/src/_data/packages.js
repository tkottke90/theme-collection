import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoUrl = "https://github.com/tkottke90/theme-collection";
const packagesDir = path.resolve(__dirname, "../../../../packages");

/**
 * Query string that opens a package's Demo story in its built Storybook.
 * Story ids depend on each package's story names, so read them from the
 * build's index.json rather than hardcoding. Falls back to "" (Storybook's
 * default landing page) when the build is missing or has no Demo story.
 */
function demoQuery(dirName) {
  const indexPath = path.join(packagesDir, dirName, "storybook-static", "index.json");
  if (!existsSync(indexPath)) return "";
  try {
    const { entries } = JSON.parse(readFileSync(indexPath, "utf8"));
    const demo = Object.values(entries).find((e) => e.type === "story" && /\/demo$/i.test(e.title));
    return demo ? `?path=/story/${demo.id}` : "";
  } catch {
    return "";
  }
}

/** "wc" (Lit Web Components), "preact" (Preact components) or "css" (stylesheet only). */
function kindOf(pkg) {
  const deps = { ...pkg.dependencies, ...pkg.peerDependencies };
  if ("lit" in deps) return "wc";
  if ("preact" in deps || "react" in deps) return "preact";
  return "css";
}

export default function () {
  return readdirSync(packagesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const pkgPath = path.join(packagesDir, entry.name, "package.json");
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      // npm pack names tarballs "<scope>-<name>-<version>.tgz" with the "@"
      // dropped and "/" turned into "-".
      const tarballName = `${pkg.name.replace(/^@/, "").replace("/", "-")}-${pkg.version}.tgz`;
      return {
        tarballName,
        releaseUrl: `${repoUrl}/releases/download/v${pkg.version}/${tarballName}`,
        dirName: entry.name,
        kind: kindOf(pkg),
        // theme-starter-* packages are reference templates, not showcase themes.
        isStarter: entry.name.startsWith("theme-starter-"),
        storybookQuery: demoQuery(entry.name),
        // Copied to this path by eleventy.config.js; null when the package has no screenshot.
        screenshot: existsSync(path.join(packagesDir, entry.name, "docs", "screenshot.png"))
          ? `/previews/${entry.name}.png`
          : null,
        name: pkg.name,
        version: pkg.version,
        description: pkg.description ?? "",
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
