import "./theme-spinner.js";
import { ThemeSpinner } from "./theme-spinner.js";

describe("theme-spinner", () => {
  it("is a status region named Loading by default", async () => {
    const el = document.createElement("theme-spinner") as ThemeSpinner;
    document.body.appendChild(el);
    await el.updateComplete;
    const svg = el.shadowRoot?.querySelector("svg");
    expect(svg?.getAttribute("role")).toBe("status");
    expect(svg?.getAttribute("aria-label")).toBe("Loading");
    el.remove();
  });

  it("uses the label property as its name", async () => {
    const el = document.createElement("theme-spinner") as ThemeSpinner;
    el.label = "Opening the shrine";
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector("svg")?.getAttribute("aria-label")).toBe(
      "Opening the shrine",
    );
    el.remove();
  });

  it("draws two rings and an orbiting node", async () => {
    const el = document.createElement("theme-spinner") as ThemeSpinner;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector(".outer")).not.toBeNull();
    expect(el.shadowRoot?.querySelector(".inner")).not.toBeNull();
    expect(el.shadowRoot?.querySelector(".orbit")).not.toBeNull();
    el.remove();
  });
});

describe("theme-spinner eye", () => {
  it("has an eyelid that blinks and a gaze group that moves the pupil", async () => {
    const el = document.createElement("theme-spinner") as ThemeSpinner;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector(".blink")).not.toBeNull();
    expect(el.shadowRoot?.querySelector(".gaze circle.solid")).not.toBeNull();
    expect(el.shadowRoot?.querySelector("clipPath#lid")).not.toBeNull();
    el.remove();
  });
});

describe("theme-spinner geometry", () => {
  it("pivots its animations on scale-independent origins", () => {
    // `transform-origin: 50px 50px` doesn't scale with the SVG, so the rings
    // and orbit wobbled off-centre at any size but 100px.
    const css = [ThemeSpinner.styles]
      .flat()
      .map((s) => (s as { cssText: string }).cssText)
      .join("");
    expect(css).not.toMatch(/transform-origin:\s*\d+px/);
  });
});
