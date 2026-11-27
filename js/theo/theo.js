/* ==========================================================================
   theo/theo.js — <theo-dog>, a reusable pixel-art Theo.

   Usage:
     <theo-dog size="10"></theo-dog>                 big, interactive
     <theo-dog size="3" wag-on-view></theo-dog>      wags when scrolled into view
     <theo-dog size="2" head decorative></theo-dog>  head only, no interaction
     <theo-dog says="Hello!"></theo-dog>             speech bubble on load

   Attributes
     size         pixel size in CSS px (default 8)
     fluid        fill the width set in CSS instead (pixels stay crisp)
     head         draw only the head (rows 0–19)
     decorative   no clicking, hidden from screen readers
     wag-on-view  wag briefly the first time Theo scrolls into view
     says         text for a speech bubble shown on load
     lines        "|"-separated lines Theo says when petted (overrides defaults)

   Methods: el.pet(), el.wag(ms), el.say(text, ms)
   Events:  "theo:pet" (detail.count = total pets in this browser)

   Needs theo/sprite.js loaded first.
   ========================================================================== */

(function () {
  const SPRITE = window.THEO_SPRITE;
  if (!SPRITE) {
    console.warn("theo.js: load theo/sprite.js first");
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const DEFAULT_LINES = [
    "Woof!",
    "More pets please.",
    "I approve this website.",
    "Did someone say walk?",
    "Yuchen wrote the code. I supervised.",
    "Good human. You may continue scrolling.",
    "I'm made of 893 pixels and all of them are happy."
  ];

  // Apply [row, col, char] patches to a frame without mutating it
  function patch(frame, edits) {
    const rows = frame.map((r) => r.split(""));
    edits.forEach(([r, c, ch]) => {
      if (rows[r]) rows[r][c] = ch;
    });
    return rows.map((r) => r.join(""));
  }

  const FRAMES = {
    sit: SPRITE.sit,
    wagLeft: SPRITE.wagLeft,
    blink: patch(SPRITE.sit, SPRITE.patches.blink),
    happy: patch(SPRITE.sit, SPRITE.patches.tongue),
    happyLeft: patch(SPRITE.wagLeft, SPRITE.patches.tongue)
  };

  const HEAD_ROWS = 20;

  function readPets() {
    try {
      return parseInt(localStorage.getItem("theo-pets") || "0", 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function savePets(n) {
    try {
      localStorage.setItem("theo-pets", String(n));
    } catch (e) {
      /* storage unavailable — pets still count for this visit */
    }
  }

  const STYLE = `
    :host {
      display: inline-block;
      position: relative;
      line-height: 0;
      -webkit-tap-highlight-color: transparent;
    }
    :host([interactive]) { cursor: pointer; }
    :host(:focus-visible) {
      outline: 3px solid var(--ink, #000);
      outline-offset: 6px;
    }
    canvas {
      display: block;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .bubble {
      position: absolute;
      left: 50%;
      bottom: calc(100% + 14px);
      transform: translateX(-50%);
      width: max-content;
      max-width: 15rem;
      padding: 0.45rem 0.85rem 0.55rem;
      background: var(--paper, #faebd7);
      color: var(--ink, #000);
      font: 600 1.45rem/1.1 "Caveat", cursive;
      text-align: center;
      /* pixel-style border: hard shadows instead of a rounded outline */
      box-shadow:
        0 -3px 0 0 var(--ink, #000),
        0 3px 0 0 var(--ink, #000),
        -3px 0 0 0 var(--ink, #000),
        3px 0 0 0 var(--ink, #000);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      transform: translateX(-50%) translateY(6px);
    }
    .bubble::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 100%;
      width: 9px;
      height: 9px;
      margin-left: -4px;
      background: var(--paper, #faebd7);
      box-shadow: 3px 3px 0 0 var(--ink, #000), 3px 0 0 0 var(--ink, #000), 0 3px 0 0 var(--ink, #000);
      clip-path: polygon(0 0, 100% 0, 100% 100%);
      transform: translateY(-3px);
    }
    .bubble.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .heart {
      position: absolute;
      width: 3px; height: 3px;
      pointer-events: none;
      color: var(--heart, #e0707a);
      box-shadow:
        3px 0 0 0, 12px 0 0 0, 0 3px 0 0, 6px 3px 0 0, 9px 3px 0 0, 15px 3px 0 0,
        3px 3px 0 0, 12px 3px 0 0,
        0 6px 0 0, 3px 6px 0 0, 6px 6px 0 0, 9px 6px 0 0, 12px 6px 0 0, 15px 6px 0 0,
        3px 9px 0 0, 6px 9px 0 0, 9px 9px 0 0, 12px 9px 0 0,
        6px 12px 0 0, 9px 12px 0 0;
      animation: float 1.1s ease-out forwards;
    }
    @keyframes float {
      from { opacity: 1; transform: translate(0, 0) scale(1.4); }
      to   { opacity: 0; transform: translate(var(--dx, 0px), -70px) scale(1.4); }
    }
    @media (prefers-reduced-motion: reduce) {
      .heart { animation-duration: 0.01s; }
      .bubble { transition: none; }
    }
  `;

  class TheoDog extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;

      this.px = Math.max(1, parseInt(this.getAttribute("size") || "8", 10));
      this.headOnly = this.hasAttribute("head");
      this.decorative = this.hasAttribute("decorative");

      const rows = this.headOnly ? HEAD_ROWS : FRAMES.sit.length;
      const cols = FRAMES.sit[0].length;

      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${STYLE}</style><canvas></canvas><div class="bubble" aria-live="polite"></div>`;
      this.canvas = root.querySelector("canvas");
      this.bubble = root.querySelector(".bubble");
      this.root = root;

      // Draw at device resolution so pixels stay crisp
      const dpr = window.devicePixelRatio || 1;
      this.canvas.width = cols * this.px * dpr;
      this.canvas.height = rows * this.px * dpr;
      if (this.hasAttribute("fluid")) {
        // Width comes from CSS on the <theo-dog>; pixels scale with it
        this.canvas.style.width = "100%";
        this.canvas.style.height = "auto";
      } else {
        this.canvas.style.width = cols * this.px + "px";
        this.canvas.style.height = rows * this.px + "px";
      }
      this.ctx = this.canvas.getContext("2d");
      this.ctx.scale(dpr, dpr);
      this.rows = rows;

      this.frame = "sit";
      this.draw("sit");

      if (this.decorative) {
        this.setAttribute("aria-hidden", "true");
      } else {
        this.setAttribute("interactive", "");
        this.setAttribute("role", "button");
        this.setAttribute("tabindex", "0");
        if (!this.hasAttribute("aria-label")) {
          this.setAttribute("aria-label", "Theo, a pixel-art golden dog. Press to pet him.");
        }
        this.addEventListener("click", () => this.pet());
        this.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.pet();
          }
        });
      }

      this.scheduleBlink();

      if (this.hasAttribute("wag-on-view") && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            this.wag(1600);
            io.disconnect();
          }
        }, { threshold: 0.8 });
        io.observe(this);
      }

      const says = this.getAttribute("says");
      if (says) setTimeout(() => this.say(says, 4200), 900);
    }

    disconnectedCallback() {
      clearTimeout(this._blinkT);
      clearInterval(this._wagT);
    }

    draw(name) {
      const grid = FRAMES[name] || FRAMES.sit;
      const { ctx, px } = this;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (let y = 0; y < this.rows; y++) {
        const row = grid[y];
        for (let x = 0; x < row.length; x++) {
          const color = SPRITE.palette[row[x]];
          if (!color) continue;
          ctx.fillStyle = color;
          ctx.fillRect(x * px, y * px, px, px);
        }
      }
      this.frame = name;
    }

    scheduleBlink() {
      clearTimeout(this._blinkT);
      if (reduceMotion.matches) return;
      this._blinkT = setTimeout(() => {
        if (!this._wagging) {
          this.draw("blink");
          setTimeout(() => {
            if (!this._wagging) this.draw("sit");
          }, 140);
        }
        this.scheduleBlink();
      }, 2500 + Math.random() * 3500);
    }

    /** Wag the tail for `ms` milliseconds. Same 250ms beat as the original CSS. */
    wag(ms = 2000, happy = false) {
      if (this.headOnly) return;
      clearInterval(this._wagT);
      clearTimeout(this._wagEnd);
      const a = happy ? "happy" : "sit";
      const b = happy ? "happyLeft" : "wagLeft";

      const forever = ms === Infinity;
      this._continuous = forever;

      if (reduceMotion.matches) {
        // No animation: show one changed frame so the action still registers
        this._wagging = forever;
        this.draw("happy");
        if (!forever) this._wagEnd = setTimeout(() => this.draw("sit"), ms);
        return;
      }

      this._wagging = true;
      let flip = false;
      this.draw(b);
      this._wagT = setInterval(() => {
        flip = !flip;
        this.draw(flip ? a : b);
      }, 250);
      if (!forever) this._wagEnd = setTimeout(() => this.stopWag(), ms);
    }

    stopWag() {
      clearInterval(this._wagT);
      clearTimeout(this._wagEnd);
      this._wagging = false;
      this._continuous = false;
      this.draw("sit");
    }

    /** Toggle a continuous wag (used by the hero button). Returns true if now wagging. */
    toggleWag() {
      if (this._continuous) {
        this.stopWag();
        return false;
      }
      this.wag(Infinity);
      return true;
    }

    say(text, ms = 2600) {
      clearTimeout(this._sayT);
      this.bubble.textContent = text;
      this.bubble.classList.add("show");
      this.setAttribute("speaking", "");
      this._sayT = setTimeout(() => {
        this.bubble.classList.remove("show");
        this.removeAttribute("speaking");
      }, ms);
    }

    heart() {
      const h = document.createElement("span");
      h.className = "heart";
      const w = this.canvas.offsetWidth;
      h.style.left = w * (0.3 + Math.random() * 0.4) + "px";
      h.style.top = this.canvas.offsetHeight * 0.15 + "px";
      h.style.setProperty("--dx", Math.round((Math.random() - 0.5) * 60) + "px");
      this.root.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }

    pet() {
      const count = readPets() + 1;
      savePets(count);

      const custom = this.getAttribute("lines");
      const lines = custom ? custom.split("|") : DEFAULT_LINES;
      let line = lines[Math.floor(Math.random() * lines.length)];
      if (count === 1) line = "You found me! Pet #1.";
      else if (count % 10 === 0) line = `That's ${count} pets. We're best friends now.`;

      if (!this._continuous) this.wag(2400, true);
      this.heart();
      this.say(line);
      this.dispatchEvent(new CustomEvent("theo:pet", { bubbles: true, detail: { count } }));
    }
  }

  customElements.define("theo-dog", TheoDog);
})();
