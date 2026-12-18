import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-field.js";
import "./theme-input.js";

const meta: Meta = {
  title: "Theme/Sheikah/Field",
  parameters: {
    intro: {
      tag: "theme-field",
      title: "Field",
      description: [
        "A field stacks a semibold stone-coloured label over its control. The label lives in the field's shadow root, where a for attribute can't reach a slotted control, so the field links them itself: it names the control for screen readers, unless the control already has a name, and clicking the label focuses the control.",
        "The linking comes from the shared FieldElement base; this theme only decides how the label looks.",
      ],
    },
  },
  render: (args) => html`
    <theme-field label=${args["label"]} for="email-input">
      <theme-input id="email-input" type="email" placeholder="you@example.com"></theme-input>
    </theme-field>
  `,
  args: { label: "Email address" },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
