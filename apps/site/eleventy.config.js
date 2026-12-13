import { execFile } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import path from "node:path";

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const packagesDir = path.resolve(siteDir, "../../packages");
const tailwindCli = path.join(
  path.dirname(createRequire(import.meta.url).resolve("@tailwindcss/cli/package.json")),
  "dist/index.mjs",
);

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 14px stroke icons (Lucide "copy" and "square-check"), coloured by currentColor.
const svg = (cls, body) =>
  `<svg class="${cls}" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const COPY_ICON = svg(
  "codeblock-icon-copy",
  '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
);
const CHECK_ICON = svg(
  "codeblock-icon-check",
  '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
);

export default function (eleventyConfig) {
  // packages.js reads these at build time; rebuild when a package is added or edited.
  eleventyConfig.addWatchTarget("../../packages/*/package.json");
  eleventyConfig.addWatchTarget("../../packages/*/docs/screenshot.png");
  eleventyConfig.addWatchTarget("./src/_styles/");

  // Compile src/_styles/site.css (Tailwind + the TDK design system) before
  // every build, so `eleventy`, `eleventy --serve` and `npm run dev` all pick
  // up stylesheet edits and classes newly used in templates.
  eleventyConfig.on("eleventy.before", async ({ directories }) => {
    await promisify(execFile)(
      process.execPath,
      [
        tailwindCli,
        "--input",
        "src/_styles/site.css",
        "--output",
        path.join(directories.output, "css/site.css"),
        "--minify",
      ],
      { cwd: siteDir },
    );
  });

  eleventyConfig.addPassthroughCopy({ "src/js": "js" });

  // Nunjucks' selectattr can't compare values: `packages | where("kind", "wc")`.
  eleventyConfig.addFilter("where", (items, key, value) =>
    items.filter((item) => item[key] === value),
  );

  // {% codeblock %}…{% endcodeblock %}: a <pre><code> block with a copy
  // button. The body is rendered (so {{ vars }} work) and then HTML-escaped,
  // so write it as plain text. Styles live in src/_styles/site.css, the
  // click handling in src/js/codeblock.js.
  eleventyConfig.addPairedShortcode("codeblock", (content) => {
    const code = escapeHtml(content.replace(/^\n+|\s+$/g, ""));
    return `<div class="codeblock"><pre><code>${code}</code></pre><button type="button" class="codeblock-copy" data-codeblock-copy><span class="sr-only" data-codeblock-status aria-live="polite">Copy code</span>${COPY_ICON}${CHECK_ICON}</button></div>`;
  });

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
