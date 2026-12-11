import "./theme-rune-frame.js";
import type { ThemeRuneFrame } from "./theme-rune-frame.js";

describe("theme-rune-frame", () => {
  it("renders the heading when provided", async () => {
    const el = document.createElement("theme-rune-frame") as ThemeRuneFrame;
    el.heading = "Tablet";
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector("h2")?.textContent?.trim()).toBe("Tablet");
    el.remove();
  });

  it("omits the heading and draws four corner runes", async () => {
    const el = document.createElement("theme-rune-frame") as ThemeRuneFrame;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector("h2")).toBeNull();
    expect(el.shadowRoot?.querySelectorAll(".rune")).toHaveLength(4);
    el.remove();
  });

  it("reflects the active property", async () => {
    const el = document.createElement("theme-rune-frame") as ThemeRuneFrame;
    el.active = true;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.hasAttribute("active")).toBe(true);
    el.remove();
  });
});
