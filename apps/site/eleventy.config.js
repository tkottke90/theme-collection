import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const packagesDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../packages");

export default function (eleventyConfig) {
  // packages.js reads these at build time; rebuild when a package is added or edited.
  eleventyConfig.addWatchTarget("../../packages/*/package.json");
  eleventyConfig.addWatchTarget("../../packages/*/docs/screenshot.png");

  // Each package's docs/screenshot.png (written by scripts/screenshot.mjs) is
  // served as /previews/<dirName>.png. Every source file has the same name,
  // so map them one by one rather than with a glob that would flatten them.
  // packages.js only sets `screenshot` when the file exists, matching this.
  for (const entry of readdirSync(packagesDir, { withFileTypes: true })) {
    const src = path.join(packagesDir, entry.name, "docs", "screenshot.png");
    if (entry.isDirectory() && existsSync(src)) {
      eleventyConfig.addPassthroughCopy({ [src]: `previews/${entry.name}.png` });
    }
  }

  return {
    // The site is deployed under <host>/themes/ (see release.yml), so every
    // internal link goes through the `url` filter.
    pathPrefix: "/themes/",
    dir: {
      input: "src",
      output: "_site",
    },
  };
}
