import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-skeleton-heading.js";

const meta: Meta = {
  title: "Theme/Sheikah/Skeleton Heading",
  parameters: {
    intro: {
      tag: "theme-skeleton-heading",
      title: "Skeleton heading",
      description: [
        "A loading placeholder the height of a heading, shimmering between two warm dark neutrals (the surface and a slightly lifted stone-grey) rather than a bright highlight, so loading states stay dim instead of flashing against the dark page.",
        "The shimmer stops for people who prefer reduced motion.",
      ],
    },
  },
  render: (args) => html`<theme-skeleton-heading width=${args["width"]}></theme-skeleton-heading>`,
  args: { width: "60%" },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
