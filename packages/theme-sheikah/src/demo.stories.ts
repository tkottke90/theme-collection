import type { Meta, StoryObj } from "@storybook/web-components";
import { html } from "lit";
import "./index.js";

/**
 * A small full page composed only from this package's components: a
 * personal-site / game-hub landing page. The working form proves the controls
 * submit and reset.
 */

const QUESTS = [
  {
    heading: "Shrine of Trials",
    body: "A sealed chamber where every step has to be earned. Three runes, one door.",
  },
  {
    heading: "The Lost Archive",
    body: "Notes left by a people who bound magic to machines, and then vanished.",
  },
  {
    heading: "Guardian Watch",
    body: "Something old still patrols the ridge. It remembers the way you came.",
  },
];

const SECTION = "display: flex; flex-direction: column; gap: 1.25rem; margin-top: 2.5rem;";
const GRID = (min: string) =>
  `display: grid; grid-template-columns: repeat(auto-fit, minmax(${min}, 1fr)); gap: 1.5rem;`;
const STACK = "display: flex; flex-direction: column; gap: 1rem;";
const INLINE_LABEL =
  "display: inline-flex; gap: 0.5rem; align-items: center; font-family: var(--font-sans); color: var(--color-text)";

function onReset(e: Event) {
  const out = (e.currentTarget as HTMLFormElement).querySelector(".demo-result");
  if (out) out.textContent = "Nothing submitted yet.";
}

function onSubmit(e: SubmitEvent) {
  e.preventDefault();
  const form = e.currentTarget as HTMLFormElement;
  const entries = [...new FormData(form)].map(([k, v]) => `${k}=${String(v)}`);
  const out = form.querySelector(".demo-result");
  if (out) out.textContent = entries.length ? `Submitted: ${entries.join(", ")}` : "Empty form.";
}

export const demoPage = () => html`
  <div
    style="background: radial-gradient(ellipse at 50% -10%, color-mix(in srgb, var(--color-brand-900) 70%, var(--color-bg)), var(--color-bg) 60%); color: var(--color-text); font-family: var(--font-sans); padding: 2.5rem 1.5rem; min-height: 100vh"
  >
    <div style="max-width: 64rem; margin: 0 auto">
      <header
        style="display: flex; flex-direction: column; align-items: center; gap: 0.75rem; text-align: center"
      >
        <theme-eye label="Watching" watching style="--eye-size: 5rem"></theme-eye>
        <theme-text variant="caption">Field notes · Web Components</theme-text>
        <theme-heading level="1">What the ancients left behind</theme-heading>
        <theme-text
          >A small site for a long adventure: runes that glow faintly in the dark, and stone that
          remembers.</theme-text
        >
        <div
          style="display: flex; gap: 0.75rem; flex-wrap: wrap; justify-content: center; margin-top: 0.5rem"
        >
          <theme-button label="Begin the trial"></theme-button>
          <theme-button variant="secondary" label="Read the archive"></theme-button>
          <theme-button variant="ghost" label="Skip"></theme-button>
        </div>
      </header>

      <div style=${SECTION}>
        <theme-rune-divider></theme-rune-divider>
        <theme-rune-frame heading="The Ancient Tablet" active>
          <theme-text
            >Carved long ago, still faintly lit. This is the one panel on the page that should draw
            the eye.</theme-text
          >
        </theme-rune-frame>
      </div>

      <section style=${SECTION}>
        <theme-heading level="2">Journal</theme-heading>
        <div style=${GRID("16rem")}>
          ${QUESTS.map(
            (p) =>
              html`<theme-card heading=${p.heading}
                ><theme-text>${p.body}</theme-text></theme-card
              >`,
          )}
        </div>
      </section>

      <section style=${SECTION}>
        <theme-rune-divider>Send word</theme-rune-divider>
        <div style=${GRID("20rem")}>
          <theme-container>
            <form style=${STACK} @submit=${onSubmit} @reset=${onReset}>
              <theme-field label="Name">
                <theme-input name="name" placeholder="Traveller"></theme-input>
              </theme-field>
              <theme-field label="Email">
                <theme-input name="email" type="email" placeholder="you@example.com"></theme-input>
              </theme-field>
              <theme-field label="Destination">
                <theme-select name="destination">
                  ${QUESTS.map((p) => html`<option>${p.heading}</option>`)}
                </theme-select>
              </theme-field>
              <theme-field label="Message">
                <theme-textarea name="message" rows="3" placeholder="What did you find?">
                </theme-textarea>
              </theme-field>
              <theme-field label="Reply by">
                <div style="display: flex; gap: 1.25rem">
                  ${["Email", "Letter"].map(
                    (c) =>
                      html`<label style=${INLINE_LABEL}
                        ><theme-input
                          type="radio"
                          name="reply"
                          value=${c.toLowerCase()}
                          ?checked=${c === "Email"}
                        ></theme-input
                        >${c}</label
                      >`,
                  )}
                </div>
              </theme-field>
              <label style=${INLINE_LABEL}
                ><theme-input type="checkbox" name="updates" value="yes"></theme-input>Send me
                updates</label
              >
              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap">
                <theme-button type="submit" label="Send"></theme-button>
                <theme-button type="reset" variant="secondary" label="Reset"></theme-button>
              </div>
              <theme-text variant="caption" class="demo-result" aria-live="polite"
                >Nothing submitted yet.</theme-text
              >
            </form>
          </theme-container>

          <div style=${STACK}>
            <theme-blockquote type="tip"
              >Every control here submits with the form and resets with it.</theme-blockquote
            >
            <theme-blockquote type="warning"
              >The ridge guardian wakes when you step on the bright stones.</theme-blockquote
            >
            <theme-container as="ul">
              <theme-item>Light the first rune</theme-item>
              <theme-item>Cross the bridge of stone</theme-item>
              <theme-item>Wake the archive</theme-item>
            </theme-container>
            <theme-detail summary="Where do the colours come from?">
              <theme-text
                >From one theme file, compiled into each component. See the
                <theme-link href="#">package README</theme-link> for details.</theme-text
              >
            </theme-detail>
            <theme-container>
              <div style="display: flex; justify-content: center; padding-bottom: 0.75rem">
                <theme-spinner
                  label="Opening the shrine"
                  style="--spinner-size: 3.5rem"
                ></theme-spinner>
              </div>
              <theme-skeleton-heading width="50%"></theme-skeleton-heading>
              <theme-skeleton-text></theme-skeleton-text>
              <theme-skeleton-text width="80%"></theme-skeleton-text>
            </theme-container>
          </div>
        </div>
      </section>
    </div>
  </div>
`;

const meta: Meta = {
  title: "Theme/Sheikah/Demo",
  // demoPage is exported for reuse (e.g. a standalone demo bundle), not as a story.
  excludeStories: ["demoPage"],
  parameters: { intro: null, layout: "fullscreen" },
};
export default meta;

export const Overview: StoryObj = { render: demoPage };
