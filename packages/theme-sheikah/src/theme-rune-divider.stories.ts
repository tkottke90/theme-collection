import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-rune-divider.js";

const meta: Meta = {
  title: "Theme/Sheikah/Rune divider",
  parameters: {
    intro: {
      tag: "theme-rune-divider",
      title: "Rune divider",
      description: [
        "A thin circuit-line divider: a hairline that runs from glowing teal to stone, a glowing node at each end and a rune triangle in the middle, after the connector lines around the eye in the source art.",
        "Slot a short label to replace the triangle with text. It carries the separator role.",
      ],
    },
  },
  render: (args) => html`<theme-rune-divider>${args["label"]}</theme-rune-divider>`,
  args: { label: "" },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
export const Labelled: Story = { args: { label: "Chapter one" } };
