import "./theme-rune-divider.js";
import type { ThemeRuneDivider } from "./theme-rune-divider.js";

describe("theme-rune-divider", () => {
  it("is a separator", async () => {
    const el = document.createElement("theme-rune-divider") as ThemeRuneDivider;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.getAttribute("role")).toBe("separator");
    el.remove();
  });

  it("draws a node at each end", async () => {
    const el = document.createElement("theme-rune-divider") as ThemeRuneDivider;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelectorAll(".node")).toHaveLength(2);
    el.remove();
  });

  it("marks itself labelled when text is slotted", async () => {
    const el = document.createElement("theme-rune-divider") as ThemeRuneDivider;
    el.textContent = "Chapter one";
    document.body.appendChild(el);
    await el.updateComplete;
    el.shadowRoot?.querySelector("slot")?.dispatchEvent(new Event("slotchange"));
    expect(el.hasAttribute("has-label")).toBe(true);
    el.remove();
  });
});
