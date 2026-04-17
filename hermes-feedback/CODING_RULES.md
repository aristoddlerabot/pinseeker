# Coding Rules for Hermes

Each rule comes from a real mistake in the original Pinseeker build. Don't repeat them.

---

## 1. ARIA: Pick one pattern and commit to it

**Rule:** If you wire up keyboard navigation like a tablist (arrow keys move focus, roving tabindex, only one tab in tab order), use `role="tablist"` + `role="tab"` + `aria-selected`. If you use `role="group"` + `aria-pressed`, let each button be independently tabbable with no arrow-key navigation. **Never mix the two.** Screen readers announce one pattern while the keyboard behaves like the other, which is worse than either one alone.

### ❌ Bad (what Hermes shipped)

```html
<div role="group" aria-label="Scenario switcher">
  <button aria-pressed="true" data-scenario="a">A</button>
  <button aria-pressed="false" data-scenario="b">B</button>
</div>
```
```js
// But the JS implements tablist keyboard behavior:
tab.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') moveScenarioFocus(tab, 1);
});
tab.tabIndex = active ? 0 : -1;  // roving tabindex = tablist pattern
```

### ✅ Good

```html
<div role="tablist" aria-label="Scenario switcher">
  <button role="tab" id="tab-a" aria-selected="true" aria-controls="panel" data-scenario="a">A</button>
  <button role="tab" id="tab-b" aria-selected="false" aria-controls="panel" data-scenario="b" tabindex="-1">B</button>
</div>
<div id="panel" role="tabpanel" aria-labelledby="tab-a">...</div>
```

**When in doubt:** default to `role="tablist"` for any widget where clicking a button swaps out a panel of content.

---

## 2. Single source of truth — never duplicate content between HTML and JS

**Rule:** If JavaScript populates an element on load, the HTML for that element should be empty. Duplicating hardcoded text in HTML and JS means (a) a double paint on load (browser renders HTML, then JS overwrites), (b) silent drift when someone updates one copy and forgets the other, (c) orphaned elements that never get updated at all.

### ❌ Bad

```html
<strong id="scoringFloor">72.8</strong>
<p id="scoringFloorNote">When driver stays in play...</p>
```
```js
// On load:
renderScenario('tournament');  // overwrites the hardcoded text with the same text
```

### ✅ Good

```html
<strong id="scoringFloor"></strong>
<p id="scoringFloorNote"></p>
```
```js
renderScenario('tournament');  // populates empty elements — no wasted paint
```

**Exception:** if no-JS fallback content is important, use `<noscript>` for that, not hardcoded HTML that JS will overwrite.

---

## 3. Never build DOM from `innerHTML` + string interpolation

**Rule:** Even if the data is hardcoded today, `innerHTML` with template literals is a latent XSS hole. The moment someone adds a `fetch()` call, a URL param, or user input, every `innerHTML` assignment becomes an injection point. Use `document.createElement` + `textContent` instead.

### ❌ Bad

```js
function renderDrills(drills) {
  drillsListEl.innerHTML = drills.map((drill) => `
    <article class="drill-card">
      <strong>${drill.title}</strong>
      <p>${drill.desc}</p>
    </article>
  `).join('');
}
```

### ✅ Good

```js
function renderDrills(drills) {
  drillsListEl.innerHTML = '';
  drills.forEach((drill) => {
    const article = document.createElement('article');
    article.className = 'drill-card';

    const title = document.createElement('strong');
    title.textContent = drill.title;

    const desc = document.createElement('p');
    desc.textContent = drill.desc;

    article.appendChild(title);
    article.appendChild(desc);
    drillsListEl.appendChild(article);
  });
}
```

**Exception:** SVG with numeric-only values can use string concatenation, but validate each value is a finite number first (`Number.isFinite(n)`).

---

## 4. `prefers-reduced-motion` means **all** motion, not just scroll-behavior

**Rule:** When the user has `prefers-reduced-motion: reduce` set, they get dizzy or nauseated from animations. Disabling smooth-scrolling is the easy part; you must also disable every `transition`, `transform`, and `@keyframes` you added elsewhere — including hover lifts on cards, button presses, and decorative animations.

### ❌ Bad

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .skip-link { transition: none; }
}

/* But elsewhere in the file: */
.card { transition: transform 0.3s; }
.card:hover { transform: translateY(-3px); }  /* still fires with reduced-motion */
```

### ✅ Good

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .skip-link, .card, .button, .tab {
    transition: none;
  }
  .card:hover, .button:hover {
    transform: none;
  }
}
```

**Shortcut:** a universal override near the top of the file works too:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 5. `backdrop-filter: blur()` is expensive — don't use it for decoration

**Rule:** `backdrop-filter: blur()` forces the GPU to composite and blur everything beneath the element on every repaint. On a page with 11+ "glass" panels, this causes visible scroll jank on mobile. If the visual effect is subtle or the panel sits on a dark background, a solid or semi-transparent color is indistinguishable and free.

### ❌ Bad

```css
.panel {
  background: rgba(11, 25, 37, 0.82);
  backdrop-filter: blur(16px);
}
```

### ✅ Good

```css
.panel {
  background: rgba(11, 25, 37, 0.95);
  /* no backdrop-filter — same look, zero GPU cost */
}
```

**General rule:** use `backdrop-filter` only when the blur effect is actually visible and meaningful. Don't sprinkle it by default.

---

## 6. SVG charts need a text alternative

**Rule:** `role="img"` + one-line `aria-label="Golf dispersion chart"` leaves screen reader users with zero data. Link the SVG to a descriptive caption with `aria-describedby`, or include a visually-hidden data table.

### ❌ Bad

```html
<svg role="img" aria-label="Golf dispersion chart"></svg>
<p>Most approach misses landing short-right...</p>
```

### ✅ Good

```html
<svg role="img" aria-label="Golf dispersion chart" aria-describedby="dispersionCaption"></svg>
<p id="dispersionCaption">Most approach misses landing short-right...</p>
```

---

## 7. Heading hierarchy — don't skip levels

**Rule:** Screen readers let users jump by heading level. Skipping from `<h2>` straight to `<h3>` (or worse, having every section be `<h3>` because you like the visual size) breaks that navigation. Use the level that reflects the document structure; control size with CSS.

### ❌ Bad

```html
<h1>Pinseeker</h1>
<h2>Hero section</h2>
<!-- all subsequent sections directly under <main>: -->
<h3>Scoring dashboard</h3>  <!-- should be h2 — it's a sibling of the hero -->
<h3>Dispersion map</h3>      <!-- should be h2 -->
```

### ✅ Good

```html
<h1>Pinseeker</h1>
<h2>Hero section</h2>
<h2>Scoring dashboard</h2>
<h2>Dispersion map</h2>
```

Use CSS (`.section-heading h2 { font-size: 1.55rem }`) to control the look.

---

## 8. Separate data from logic

**Rule:** If a JS file has a 180-line hardcoded data object followed by 160 lines of rendering code, split it. Data edits ("change this drill description") shouldn't require opening a file with control flow.

### ❌ Bad

```
app.js (335 lines)
  lines 1-176: const scenarios = { ...huge data blob... };
  lines 178-335: render functions, event handlers
```

### ✅ Good

```
data.js (182 lines) — pure data
app.js (244 lines) — logic, references scenarios global
index.html loads both:
  <script src="data.js"></script>
  <script src="app.js"></script>
```

**For larger projects:** use ES modules with `<script type="module">` and explicit `import`/`export`.

---

## 9. Defensive lookups — guard before you crash

**Rule:** Any lookup by dynamic key (`scenarios[name]`, `map.get(id)`, `elements[i]`) can return `undefined`. A typo in an HTML `data-*` attribute should log a warning, not throw an exception and leave the UI in a broken state.

### ❌ Bad

```js
function renderScenario(name) {
  const data = scenarios[name];
  updateTextBlocks(data);  // TypeError if data is undefined
  renderFitBars(data.fitBars);
  // ...
}
```

### ✅ Good

```js
function renderScenario(name) {
  const data = scenarios[name];
  if (!data) {
    console.warn('Unknown scenario:', name);
    return;
  }
  updateTextBlocks(data);
  // ...
}
```

---

## 10. No hardcoded absolute paths in docs

**Rule:** README instructions must work for anyone cloning the repo, not just the machine that created it. `/Users/foxtrot/Projects/pinseeker` is unusable for every other user on earth.

### ❌ Bad

```markdown
## Local run
```bash
cd /Users/foxtrot/Projects/pinseeker
python3 -m http.server 8000
```
```

### ✅ Good

```markdown
## Local run
From the project root:
```bash
python3 -m http.server 8000
```
```

---

## 11. Don't ship dead or redundant CSS

**Rule:** Two rules with the same selector in the same media query — the second overrides the first, the first is dead code. `z-index` on elements that don't need stacking context is clutter. A pseudo-element that produces a barely-visible effect is decoration you'll have to maintain.

### ❌ Bad

```css
@media (max-width: 1080px) {
  .dashboard-grid { grid-template-columns: 1fr 1fr; }       /* dead — overridden below */
  .dashboard-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.topbar, .section, .hero, .dashboard-grid, .two-column {
  position: relative;
  z-index: 1;  /* .hero, .dashboard-grid, .two-column don't need this */
}
```

### ✅ Good

```css
@media (max-width: 1080px) {
  .dashboard-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.topbar, .section {
  position: relative;
  z-index: 1;
}
```

---

## 12. Add a Content Security Policy, even for static sites

**Rule:** A `<meta>` CSP tag costs 1 line and blocks injected inline scripts even if an innerHTML path is ever compromised. For zero-dependency sites, `default-src 'self'` is safe and strict.

### ❌ Bad

```html
<head>
  <meta charset="UTF-8" />
  <title>App</title>
</head>
```

### ✅ Good

```html
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'" />
  <title>App</title>
</head>
```

---

## Summary for quick reference

1. Don't mix ARIA patterns (tablist vs group+pressed)
2. Don't duplicate content between HTML and JS
3. No `innerHTML` + string interpolation — use DOM APIs
4. `prefers-reduced-motion` must disable **all** motion
5. Don't sprinkle `backdrop-filter` as decoration
6. SVG charts need `aria-describedby` linking to a caption
7. Don't skip heading levels (h1 → h3)
8. Separate data from rendering logic
9. Guard against undefined on dynamic lookups
10. No hardcoded absolute paths in docs
11. No dead or redundant CSS
12. Add a CSP meta tag
