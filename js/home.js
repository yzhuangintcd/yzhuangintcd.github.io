/* ==========================================================================
   home.js — Typing line + hero Theo button
   ========================================================================== */

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Typing line ---------- */

  const PHRASES = [
    "MSc Computer Science student at Trinity College Dublin",
    "Ex-IBM watsonx and Microsoft Windows intern",
    "First Class Honours, TCD Computer Science",
    "Hackathon builder at HackEurope 2026"
  ];

  const target = document.getElementById("typed-text");

  if (target && !reduceMotion) {
    let phrase = 0;
    let chars = 0;
    let deleting = false;
    target.textContent = "";

    const tick = () => {
      const text = PHRASES[phrase];
      chars += deleting ? -1 : 1;
      target.textContent = text.slice(0, chars);

      let delay = deleting ? 25 : 50;
      if (!deleting && chars === text.length) {
        deleting = true;
        delay = 2600;
      } else if (deleting && chars === 0) {
        deleting = false;
        phrase = (phrase + 1) % PHRASES.length;
        delay = 400;
      }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 300);
  }

  /* ---------- Theo ---------- */

  const theo = document.getElementById("heroTheo");
  const button = document.getElementById("theoBtn");
  const counter = document.getElementById("petCount");

  if (theo && button) {
    button.addEventListener("click", () => {
      const wagging = theo.toggleWag();
      button.setAttribute("aria-pressed", String(wagging));
      button.textContent = wagging ? "Okay Theo, calm down" : "Say hello to Theo!";
      if (wagging) theo.say("Hello! Hello! Hello!", 2400);
    });
  }

  if (theo && counter) {
    theo.addEventListener("theo:pet", (e) => {
      const n = e.detail.count;
      counter.textContent = `you've petted Theo ${n} time${n === 1 ? "" : "s"}`;
    });
  }
})();
