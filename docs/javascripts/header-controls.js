(() => {
  const toggles = document.querySelectorAll(".md-header label[for^='__palette_'], .md-header label[for='__drawer']");
  for (const toggle of toggles) {
    toggle.tabIndex = 0;
    const input = document.getElementById(toggle.htmlFor);
    input.tabIndex = -1;
    toggle.setAttribute("role", "button");
    toggle.setAttribute("aria-label", toggle.title || "Меню");
    toggle.addEventListener("keydown", event => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      toggle.click();

      const next = [...toggles].find(label => label !== toggle && !label.hidden && label.htmlFor.startsWith("__palette_"));
      if (toggle.htmlFor.startsWith("__palette_")) next?.focus();
    });
  }
})();
