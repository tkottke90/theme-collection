import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-spinner.js";

const meta: Meta = {
  title: "Theme/Sheikah/Spinner",
  parameters: {
    intro: {
      tag: "theme-spinner",
      title: "Spinner",
      description: [
        "A loading indicator built around the eye emblem: a stone ring and a dotted teal ring turn in opposite directions, a glowing node orbits the outside, and the eye itself blinks now and then while its pupil looks around. It reads as something old keeping watch.",
        "It is a status region named by label (Loading by default), so set a more specific label when you can. Size it with --spinner-size. Under reduced motion every ring, the blink and the gaze hold still. For loading text and cards use the skeleton elements instead.",
      ],
    },
  },
  render: (args) =>
    html`<theme-spinner
      label=${args["label"]}
      style="--spinner-size: ${args["size"]}"
    ></theme-spinner>`,
  args: { label: "Loading", size: "6rem" },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};

export const Small: Story = { args: { size: "2rem" } };
