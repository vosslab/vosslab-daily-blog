/* Keep Material's search index and instant navigation; delegate UI mechanics to HTML. */
(() => {
  const dialog = document.querySelector("#worklog-search");
  const toggle = document.querySelector("#__search");
  const label = document.querySelector(".md-header__button[for='__search']");

  if (dialog && toggle && label) {
    // Retain the label as Material's compatibility hook, not as an interactive control.
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "md-header__button md-icon worklog-search-trigger";
    trigger.setAttribute("aria-label", "Search");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", dialog.id);
    trigger.innerHTML = label.innerHTML;
    label.hidden = true;
    label.before(trigger);

    const setSearch = (active) => {
      if (toggle.checked !== active) toggle.click();
      if (active && !dialog.open) dialog.showModal();
      if (!active && dialog.open) dialog.close();
    };
    trigger.addEventListener("click", () => setSearch(true));
    toggle.addEventListener("change", () => setSearch(toggle.checked));
    dialog.addEventListener("close", () => {
      // close is queued; a quick reopen must not be undone by its stale close event.
      if (!dialog.open) setSearch(false);
    });

    // Let the browser handle Tab/Escape even when focus briefly moves to browser chrome.
    // This prevents Material's window-level close-on-Tab handler from undoing native modality.
    // Query arrows, Enter and suggestions still reach the upstream engine.
    document.addEventListener("keydown", (event) => {
      if (dialog.open && (event.key === "Tab" || event.key === "Escape"
          || event.target.closest("button"))) {
        event.stopPropagation();
        return;
      }
      const editing = event.target.closest("input, textarea, select, [contenteditable='true']");
      if (!dialog.open && !editing && !event.ctrlKey && !event.metaKey && !event.altKey
          && !event.isComposing && ["/", "s", "f"].includes(event.key)) {
        event.preventDefault();
        event.stopPropagation();
        setSearch(true);
      }
    }, { capture: true });

    // closedby is progressive enhancement; retain light dismiss where it is unavailable.
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (event) => {
        const box = dialog.getBoundingClientRect();
        return event.clientX < box.left || event.clientX > box.right
          || event.clientY < box.top || event.clientY > box.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => { pressedOutside = outside(event); });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && outside(event)) dialog.close();
      });
    }
    // A query deep link may already have activated the upstream search toggle.
    setSearch(toggle.checked);
  }

  const progress = document.querySelector("progress[data-md-component='progress']");
  if (progress) {
    // Bridge the existing navigation estimate to native value/hidden state, not a second timer.
    const updateProgress = () => {
      const value = Number(progress.style.getPropertyValue("--md-progress-value"));
      if (Number.isFinite(value)) {
        progress.value = Math.max(0, Math.min(progress.max, value));
        progress.hidden = value <= 0 || value >= progress.max;
      } else {
        // A response without a usable total has native indeterminate progress.
        progress.removeAttribute("value");
        progress.hidden = false;
      }
    };
    new MutationObserver(updateProgress).observe(progress, { attributes: true, attributeFilter: ["style"] });
    updateProgress();
  }
})();
