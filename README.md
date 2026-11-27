# yzhuangintcd.github.io

Personal website of Yuchen Zhuang, software engineer and MSc Computer Science student at Trinity College Dublin. Also home of **Theo**, a pixel-art dog.

**Live site:** [https://yzhuangintcd.github.io](https://yzhuangintcd.github.io)

---

## Tech stack

- Plain HTML, CSS and JavaScript. No framework, no build step.
- [Google Fonts](https://fonts.google.com/): Kanit (everything) and Caveat (Theo's handwritten notes)
- [Font Awesome](https://fontawesome.com/) kit for icons
- Deployed to GitHub Pages with GitHub Actions

---

## Project structure

```
.
├── index.html            Home: hero + Theo, experience timeline, latest project, awards
├── about.html            Full experience, education, skills, awards
├── projects.html         Filterable project list
├── contact.html          Email + socials
├── 404.html              "This page wandered off" (GitHub Pages serves it automatically)
├── CV.pdf
│
├── css/
│   ├── tokens.css        Colours, type scale, spacing. Change the look here.
│   ├── base.css          Reset, typography, layout helpers (.wrap, .section)
│   ├── components.css    Navbar, buttons, pixel edge, timeline, chips, footer
│   └── pages.css         Page sections: hero, roles, projects, contact, 404
│
├── js/
│   ├── data.js           ALL CV content: experience, education, projects, skills, awards, socials
│   ├── site.js           Injects navbar + footer, renders [data-render] blocks from data.js
│   ├── home.js           Typing line + "Say hello to Theo" button
│   └── theo/
│       ├── sprite.js     Theo's pixels as text grids (the whole dog lives here)
│       └── theo.js       <theo-dog> web component: draws, blinks, wags, talks
│
└── Images/               Photos (resized to ≤1400px) + favicon
```

Every page loads the same four stylesheets and the same scripts, in this order:
`data.js → theo/sprite.js → theo/theo.js → site.js → (page script)`.

---

## Common edits

**Update the CV content.** Edit `js/data.js`. Home and About both render from it, so a new job only needs adding once. Newest entries go first.

**Add a project.** Add an object to `projects` in `js/data.js`. `kind` controls the filter buttons (new kinds appear automatically). Set `featured: true` on one project to show it on the home page.

**Change colours or fonts.** Edit `css/tokens.css`.

**Put Theo somewhere.**

```html
<theo-dog size="4"></theo-dog>                       <!-- 4px pixels, click to pet -->
<theo-dog fluid></theo-dog>                          <!-- width set by your CSS -->
<theo-dog size="2" head decorative></theo-dog>       <!-- head only, not clickable -->
<theo-dog wag-on-view says="Hi!" lines="Woof|Hello"></theo-dog>
```

Petting is counted per browser in `localStorage` and fires a `theo:pet` event.

**Redraw Theo.** Edit the letter grids in `js/theo/sprite.js` (`k` outline, `g` fur, `b` shading, `w` shine, `p` tongue, `.` empty). Blink and tongue are small patches on top of the sitting frame.

---

## How Theo changed

Theo used to be ~1,450 hand-written `box-shadow` values per animation frame inside `index.css` (283 KB, five frames, only two of them different). He's now two 31 × 38 text grids drawn on a `<canvas>`, about 4 KB, and reusable on any page. Same pixels, same colours, same 250 ms wag. He also blinks, sticks his tongue out when petted, and talks.

---

## Local development

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

Opening the HTML files directly also works.

---

## Credits

The first version of this site was based on [this YouTube tutorial](https://www.youtube.com/watch?v=FazgJVnrVuI) and its [source code](https://github.com/briancodex/html-css-website-v1).
