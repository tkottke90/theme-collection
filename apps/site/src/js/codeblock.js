// Copy buttons for {% codeblock %} blocks (see eleventy.config.js). One
// delegated listener handles every block on the page.
const CONFIRM_MS = 3000;

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-codeblock-copy]");
  if (!button) return;

  const code = button.closest(".codeblock")?.querySelector("code");
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code.textContent);
  } catch {
    // Clipboard API unavailable (e.g. plain-http page): select the code so
    // the user can copy it themselves.
    getSelection().selectAllChildren(code);
    return;
  }

  const status = button.querySelector("[data-codeblock-status]");
  button.dataset.copied = "";
  status.textContent = "Copied";
  clearTimeout(button.copyTimer);
  button.copyTimer = setTimeout(() => {
    delete button.dataset.copied;
    status.textContent = "Copy code";
  }, CONFIRM_MS);
});
