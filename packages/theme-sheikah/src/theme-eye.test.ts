import "./theme-eye.js";
import { ThemeEye } from "./theme-eye.js";

describe("theme-eye", () => {
  it("is hidden from assistive tech without a label", async () => {
    const el = document.createElement("theme-eye") as ThemeEye;
    document.body.appendChild(el);
    await el.updateComplete;
    const svg = el.shadowRoot?.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    el.remove();
  });

  it("exposes the label as an image name", async () => {
    const el = document.createElement("theme-eye") as ThemeEye;
    el.label = "Watching";
    document.body.appendChild(el);
    await el.updateComplete;
    const svg = el.shadowRoot?.querySelector("svg");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-label")).toBe("Watching");
    el.remove();
  });

  it("reflects the watching property", async () => {
    const el = document.createElement("theme-eye") as ThemeEye;
    el.watching = true;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.hasAttribute("watching")).toBe(true);
    el.remove();
  });
});

describe("theme-eye geometry", () => {
  it("pivots its blink on a scale-independent origin", () => {
    const css = [ThemeEye.styles]
      .flat()
      .map((s) => (s as { cssText: string }).cssText)
      .join("");
    expect(css).not.toMatch(/transform-origin:\s*\d+px/);
  });
});
