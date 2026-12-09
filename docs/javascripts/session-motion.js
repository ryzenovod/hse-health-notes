(() => {
  const sheet = document.querySelector(".session-sheet");
  const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (!sheet || !window.VanillaTilt) return;

  function syncMotion() {
    if (motion.matches) {
      VanillaTilt.init(sheet, { max: 3, perspective: 1300, speed: 450, gyroscope: false });
    } else {
      sheet.vanillaTilt?.destroy();
    }
  }

  syncMotion();
  motion.addEventListener("change", syncMotion);
})();
