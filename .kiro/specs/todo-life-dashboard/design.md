# Design: To-Do List Life Dashboard

## Overview

The Life Dashboard is a single-page, zero-dependency web application. The entire UI is rendered by the browser from three static files: `index.html`, `css/style.css`, and `js/app.js`. No build step, server, or external library is needed. All state is persisted to `localStorage`.

---

## Architecture

```
project root/
├── index.html          ← Document structure, semantic HTML5
├── css/
│   └── style.css       ← All styling: custom properties, layout, components, themes, responsive
└── js/
    └── app.js          ← All logic: clock, theme, greeting, timer, todos, links
```

The JavaScript file is structured as six self-contained sections, each responsible for one feature module. Sections communicate only via shared `localStorage` helpers — there are no cross-module function calls except for the two shared helpers (`loadLS` / `saveLS`) and the shared `pad2` formatting utility.

---

## High-Level Design

### Page Layout (CSS Grid)

```
┌─────────────────────────────────────┐
│  TOPBAR  (sticky, clock + date)     │
├─────────────────────────────────────┤
│         GREETING CARD  (full width) │
├──────────────────┬──────────────────┤
│   FOCUS TIMER    │                  │
├──────────────────┤   TO-DO LIST     │
│   QUICK LINKS    │                  │
└──────────────────┴──────────────────┘
```

- Desktop (> 720 px): two-column grid, Greeting spans both columns.
- Mobile (≤ 720 px): single column, all cards stacked.
- Topbar is `position: sticky; top: 0; z-index: 100`.

### Theme System

All colours are defined as CSS custom properties on `:root` (light mode defaults). The `[data-theme="dark"]` selector overrides the surface and text variables. JavaScript writes `data-theme="light|dark"` on `<html>` and saves the preference to `localStorage`.

```
:root                   → light purple palette
[data-theme="dark"]     → dark purple palette
```

Transitions on `background-color` and `color` produce a smooth 300 ms crossfade.

### Data Model

All persistent data is stored as JSON strings in `localStorage`:

| Key | Type | Default | Description |
|---|---|---|---|
| `ld_theme` | `"light" \| "dark"` | `"light"` | Current colour theme |
| `ld_name` | `string` | `""` | User's custom name |
| `ld_todos` | `TodoItem[]` | `[]` | Array of todo objects |
| `ld_links` | `LinkItem[]` | `[Google, YouTube, GitHub]` | Array of link objects |
| `ld_timer_minutes` | `number` | `25` | Timer duration in minutes |

```ts
// Type definitions (for documentation purposes only — project uses JSDoc)
type TodoItem = { id: string; text: string; done: boolean };
type LinkItem = { id: string; label: string; url: string };
```

IDs are generated with `crypto.randomUUID()` (with a `Date.now().toString(36)` fallback for older browsers).

---

## Low-Level Design

### Shared Utilities (`app.js` top section)

```js
const LS = {
  THEME: 'ld_theme', NAME: 'ld_name', TODOS: 'ld_todos',
  LINKS: 'ld_links', TIMER_MINUTES: 'ld_timer_minutes',
};

function saveLS(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function loadLS(key, fallback) {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}
function pad2(n) { return String(n).padStart(2, '0'); }
```

---

### Module 1 — Clock & Date

**Algorithm:**
1. On load call `updateClock()` immediately, then `setInterval(updateClock, 1000)`.
2. `updateClock` reads `new Date()`, formats time as `HH:MM:SS`, formats date as `Day, D Month YYYY`, and picks a greeting phrase based on `getHours()`.

**DOM targets:** `#clock`, `#date-display`, `#greeting-text`

**Greeting phrase mapping:**
```
 0–11  → "Good Morning!"
12–16  → "Good Afternoon!"
17–19  → "Good Evening!"
20–23  → "Good Night!"
```

---

### Module 2 — Light / Dark Mode

**State:** `currentTheme` (string, `'light'` or `'dark'`)

**`applyTheme(theme)`:**
- Sets `html[data-theme]` attribute.
- Updates button emoji and `title`.

**On load:** `loadLS(LS.THEME, 'light')` → `applyTheme()`.
**On click:** Toggle `currentTheme`, call `applyTheme()`, call `saveLS()`.

---

### Module 3 — Custom Name

**State:** `savedName` (string)

**`applyName(name)`:** Trims input; writes to `#display-name`; falls back to `"Friend"` if blank.

**On load:** Read from `localStorage`, populate input field, call `applyName()`.
**On Save click / Enter:** Read input, call `applyName()`, call `saveLS()`.

---

### Module 4 — Focus Timer

**State variables:**
```js
let timerDurationMin  // loaded from localStorage, default 25
let totalSeconds      // timerDurationMin * 60
let remainingSeconds  // counts down
let timerInterval     // setInterval handle
let timerRunning      // boolean guard
```

**`renderTimer()`:** Writes `MM:SS` to `#timer-display`.

**`startTimer()`:**
- Guard: returns if already running or if `remainingSeconds <= 0` (auto-resets first).
- Sets `timerRunning = true`, disables Start button.
- `setInterval` decrements `remainingSeconds` each second.
- On zero: clears interval, re-enables Start, fires browser Notification or `alert`.

**`stopTimer()`:** Clears interval, sets `timerRunning = false`, re-enables Start.

**`resetTimer()`:** Calls `stopTimer()`, restores `remainingSeconds = totalSeconds`, re-renders.

**`setTimerDuration()`:** Validates input (1–120), stops running timer, updates state, saves to `localStorage`.

---

### Module 5 — To-Do List

**State:** `todos` — `TodoItem[]`, loaded from `localStorage`.

**`renderTodos()`:** Clears `#todo-list`, iterates `todos` array, creates `<li class="todo__item">` for each:
- Checkbox → calls `toggleTodo(id)` on `change`.
- `<span class="todo__text">` with conditional `todo__text--done` class.
- Edit button → calls `editTodo(id, li, span)`.
- Delete button → calls `deleteTodo(id)`.
- Shows empty-state message when array is empty.

**`addTodo()`:** Validates non-empty input, pushes new `TodoItem`, saves, re-renders, clears input.

**`toggleTodo(id)`:** Finds item by id, flips `done`, saves, re-renders.

**`deleteTodo(id)`:** Filters out item by id, saves, re-renders.

**`editTodo(id, li, span)`:**
1. Creates `<input class="todo__edit-input">` and replaces the `<span>`.
2. On `blur` or `Enter`: commits non-empty value, saves, re-renders.
3. On `Escape`: reverts value, triggers blur (no save).

---

### Module 6 — Quick Links

**State:** `links` — `LinkItem[]`, loaded from `localStorage`. Default seed: Google, YouTube, GitHub.

**`renderLinks()`:** Clears `#links-container`, creates `<a class="link__chip">` for each link:
- `href`, `target="_blank"`, `rel="noopener noreferrer"`.
- Favicon `<img>` from `${origin}/favicon.ico` with `onerror` hide fallback.
- Label `<span>`.
- Remove `<button class="link__chip-remove">` with `e.preventDefault()` + `e.stopPropagation()` to block navigation.

**`addLink()`:**
1. Validates both label and URL are non-empty.
2. Auto-prepends `https://` if missing.
3. Tests with `new URL(url)` — on error: highlights input, returns early.
4. Pushes new `LinkItem`, saves, re-renders, clears inputs.

**`deleteLink(id)`:** Filters out by id, saves, re-renders.

---

## Component Map

| HTML Element | CSS Class | JS Handler |
|---|---|---|
| `<header>` | `.topbar` | Clock module |
| `#theme-toggle` | `.btn--icon` | Theme module |
| `.card--greeting` | gradient card | Name module |
| `#timer-display` | large monospace | Timer module |
| `#timer-minutes` + `#set-timer-btn` | `.input--narrow` | Timer duration module |
| `#todo-list` | `.todo__list` | Todo module |
| `#links-container` | `.links__grid` | Links module |

---

## Accessibility Design

- All `<section>` elements carry `aria-label` for landmark navigation.
- `#timer-display` has `aria-live="polite"` for screen reader announcements.
- All buttons and inputs have `aria-label` attributes where no visible `<label>` is present.
- `<ul id="todo-list">` carries `aria-label="Tasks"`.
- `Enter` key bindings replicate the primary button action in every input field.

---

## Browser Compatibility

The application uses only widely supported APIs:
- `localStorage` (universal)
- `crypto.randomUUID()` (Chrome 92+, Firefox 95+, Safari 15.4+ — with `Date.now()` fallback)
- `Notification` API (with permission check guard)
- CSS Grid and Custom Properties (universal in modern browsers)
- No ES modules, no optional chaining, no nullish coalescing — maximum compatibility.
