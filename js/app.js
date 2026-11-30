(() => {
  const root = document.documentElement;

  function setupToggle({ button, key, defaultOn, apply }) {
    let on = defaultOn;

    // Use the saved choice if there is one
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) on = saved === "on";
    } catch (e) {}

    function update() {
      apply(on);
      button.setAttribute("aria-pressed", String(on));
    }

    button.addEventListener("click", () => {
      on = !on;
      update();
      try { localStorage.setItem(key, on ? "on" : "off"); } catch (e) {}
    });

    update(); // set the initial state on page load
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Toggle 1: background animation
  setupToggle({
    button: document.getElementById("animation-toggle"),
    key: "animations",
    defaultOn: !prefersReduced,
    apply: (on) => root.classList.toggle("animations-off", !on),
  });

  // Toggle 2: dyslexia-friendly font
  setupToggle({
    button: document.getElementById("font-toggle"),
    key: "dyslexia-font",
    defaultOn: false,
    apply: (on) => root.classList.toggle("dyslexia-font", on),
  });
})();