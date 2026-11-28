/* Released-state copy is permanent HTML; only optional motion needs JavaScript. */
(() => {
  const section = document.getElementById("latest-release");
  if (!section) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const button = section.querySelector(".release__motion");
  const label = button.querySelector(".release__motion-label");
  const icon = button.querySelector(".release__motion-icon");
  let pausedByUser = false;
  function updateMotion() {
    const paused = motion.matches || pausedByUser;
    section.classList.toggle("is-motion-paused", paused);
    button.hidden = motion.matches;
    button.setAttribute("aria-pressed", String(paused));
    label.textContent = paused ? "RESUME RELEASE EFFECTS" : "PAUSE RELEASE EFFECTS";
    icon.textContent = paused ? "▷" : "Ⅱ";
  }
  button.addEventListener("click", () => {
    pausedByUser = !pausedByUser;
    updateMotion();
  });
  motion.addEventListener("change", updateMotion);
  updateMotion();
})();
