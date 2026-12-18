import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-select.js";

const meta: Meta = {
  title: "Theme/Sheikah/Select",
  parameters: {
    intro: {
      tag: "theme-select",
      title: "Select",
      description: [
        "A native select in a form-associated host, styled like the text input: a dark well, a stone edge and a teal glow on focus. Write option elements as children: they're mirrored into the shadow select, because Chromium doesn't render options slotted into one.",
        "The control opts into the dark colour scheme so the browser's own dropdown matches.",
      ],
    },
  },
  render: () => html`
    <theme-select>
      <option value="one">One</option>
      <option value="two">Two</option>
      <option value="three">Three</option>
    </theme-select>
  `,
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
