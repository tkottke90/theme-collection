import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./theme-link.js";

const meta: Meta = {
  title: "Theme/Sheikah/Link",
  parameters: {
    intro: {
      tag: "theme-link",
      title: "Link",
      description: [
        "An inline link in glowing teal with a dimmer teal underline. Hover brightens the colour and adds a soft glow to the text; focus draws a teal outline, so keyboard users see where they are.",
        "The underline stays on at rest, so links are never told apart by colour alone.",
      ],
    },
  },
  render: (args) => html`<theme-link href=${args["href"]}>${args["content"]}</theme-link>`,
  args: { href: "https://example.com", content: "Visit example.com" },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};
