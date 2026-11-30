document.addEventListener(
  "paste",
  (event) => {
    const target = event.target;
    if (!target || !(target instanceof HTMLElement)) return;

    // 1. Ensure the paste occurs inside ChatGPT's prompt input area
    const isPromptBox =
      target.id === "prompt-textarea" ||
      Boolean(target.closest("#prompt-textarea")) ||
      target.isContentEditable;

    if (!isPromptBox) return;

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

    // 5. Insert text directly into the active editor so React/ProseMirror updates state cleanly
    document.execCommand("insertText", false, plainText);
  },
  true, // Capture phase: runs before ChatGPT's own event listeners
);
