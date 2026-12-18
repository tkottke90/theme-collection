import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-rune-frame.js";

const meta: Meta = {
  title: "Theme/Sheikah/Rune frame",
  parameters: {
    intro: {
      tag: "theme-rune-frame",
      title: "Rune frame",
      description: [
        "The tablet panel: a larger cut-corner frame in lighter stone, with a second hairline inside it and a pulsing teal rune triangle in each corner. It is the theme's showpiece surface.",
        "Use one per view for the thing that should read as inscribed, such as a hero or a featured item. The active attribute brightens its glow. Everything else should be a card.",
      ],
    },
  },
  render: (args) =>
    html`<theme-rune-frame heading=${args["heading"]} ?active=${args["active"]}
      ><theme-text>${args["body"]}</theme-text></theme-rune-frame
    >`,
  args: {
    heading: "The Ancient Tablet",
    body: "Carved long ago, still faintly lit.",
    active: false,
  },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
export const Active: Story = { args: { active: true } };
