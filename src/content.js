function getComposerBox() {
  return (
    document.querySelector('div.ProseMirror[data-composer-markdown][contenteditable="true"]') ||
    document.querySelector('div.ProseMirror[role="textbox"][contenteditable="true"]') ||
    document.querySelector('div.ProseMirror[contenteditable="true"]')
  );
}

document.addEventListener(
  "paste",
  (event) => {
    const target = event.target;
    if (!target || !(target instanceof HTMLElement)) return;

    const composer = getComposerBox();
    if (!composer) return;

    // 1. Ensure the paste is targeting the ChatGPT composer (either directly or via ChatGPT's window paste router)
    const isComposerPaste =
      target === composer ||
      composer.contains(target) ||
      target.isContentEditable;

    if (!isComposerPaste) return;

    const clipboard = event.clipboardData;
    if (!clipboard) return;

    // 2. Allow actual image or binary file pastes (e.g., screenshots) to upload normally
    const hasFiles = clipboard.files && clipboard.files.length > 0;
    if (hasFiles) return;

    // 3. Extract plain text from clipboard
    const plainText = clipboard.getData("text/plain");
    if (!plainText) return;

    // 4. Intercept before ChatGPT's paste-to-file handler executes
    event.preventDefault();
    event.stopImmediatePropagation();

    // 5. Focus the ProseMirror composer, insert text inline, and ensure focus remains at the end
    composer.focus();
    document.execCommand("insertText", false, plainText);
    composer.focus();
  },
  true, // Capture phase: runs before ChatGPT's own event listeners
);