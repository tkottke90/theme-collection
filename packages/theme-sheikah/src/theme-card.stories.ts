import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-card.js";

const meta: Meta = {
  title: "Theme/Sheikah/Card",
  parameters: {
    intro: {
      tag: "theme-card",
      title: "Card",
      description: [
        "The standard content surface: a cut-corner slab with a stone-brown edge and a faint warm glow, on the lifted dark surface. An optional heading sits above the slotted content in the display face.",
        "The corners are cut, not rounded, because that is how the tablets in the source art are shaped. Reach for theme-rune-frame when one panel should stand out from the rest.",
      ],
    },
  },
  render: (args) => html` <theme-card heading=${args["heading"]}>${args["body"]}</theme-card> `,
  args: {
    heading: "Card title",
    body: "Body copy rendered inside the default slot.",
  },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
