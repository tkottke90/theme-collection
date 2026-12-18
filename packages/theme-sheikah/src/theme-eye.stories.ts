import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-eye.js";

const meta: Meta = {
  title: "Theme/Sheikah/Eye",
  parameters: {
    intro: {
      tag: "theme-eye",
      title: "Eye",
      description: [
        "The eye emblem from the source art: three crest triangles over an eye with a glowing pupil, drawn as thin teal and stone line art in SVG, so it scales to any size.",
        "Set label to give it an accessible name, or leave it empty and it is hidden as decoration. The watching attribute makes the eye blink and its pupil look around, which makes it a quiet loader or a listening indicator; the motion stops for reduced motion.",
      ],
    },
  },
  render: (args) =>
    html`<theme-eye
      label=${args["label"]}
      ?watching=${args["watching"]}
      style="--eye-size: 8rem"
    ></theme-eye>`,
  args: { label: "Watching", watching: false },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
export const Watching: Story = { args: { watching: true } };
