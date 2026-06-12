# Tasks: To-Do List Life Dashboard

## Task Dependency Graph

```
Task 1 (Project Scaffold)
  └── Task 2 (CSS Custom Properties & Reset)
        └── Task 3 (Topbar Layout)
              └── Task 4 (Dashboard Grid)
                    ├── Task 5 (Greeting Card UI)
                    ├── Task 6 (Focus Timer UI)
                    ├── Task 7 (To-Do List UI)
                    └── Task 8 (Quick Links UI)
                          └── Task 9 (JS Utilities & LocalStorage Helpers)
                                ├── Task 10 (Clock & Date Module)
                                ├── Task 11 (Light/Dark Mode Module)
                                ├── Task 12 (Custom Name Module)
                                ├── Task 13 (Focus Timer Logic)
                                ├── Task 14 (Pomodoro Duration Config)
                                ├── Task 15 (To-Do List Logic)
                                └── Task 16 (Quick Links Logic)
                                      └── Task 17 (Responsive Styles)
                                            └── Task 18 (Accessibility Polish)
```

---

## Tasks

- [x] Task 1: Set up project scaffold

  Create the folder structure and base files required by the project rules.

  - [x] 1.1 Create `index.html` at the project root with HTML5 boilerplate, `lang="en"`, `data-theme="light"` on `<html>`, viewport meta tag, title `Life Dashboard`, link to `css/style.css`, and script tag for `js/app.js`.
  - [x] 1.2 Create `css/style.css` as an empty file inside the `css/` folder.
  - [x] 1.3 Create `js/app.js` with `'use strict';` as the first line inside the `js/` folder.

- [x] Task 2: Define CSS custom properties, reset, and base styles

  Implement the full design token layer and global reset in `style.css`.

  - [x] 2.1 Define `:root` with the complete purple colour palette (`--clr-primary`, `--clr-primary-light`, `--clr-primary-dark`, `--clr-accent`), surface colours, text colours, shadow variables, border radius tokens, gap token, and font stack.
  - [x] 2.2 Define `[data-theme="dark"]` overriding all surface, text, accent, and shadow variables for dark mode.
  - [x] 2.3 Add a universal box-sizing reset, zero margin/padding reset, and base `body` styles (font, background, color, min-height, smooth theme transition).

- [x] Task 3: Build the topbar component

  Implement the sticky topbar with clock, date, and theme toggle button.

  - [x] 3.1 Add the `<header class="topbar">` markup to `index.html` containing `#clock`, `#date-display`, and `#theme-toggle` button.
  - [x] 3.2 Style `.topbar` as a flex row, sticky at top with `z-index: 100`, using surface background and border-bottom.
  - [x] 3.3 Style `.topbar__clock` with large bold primary-coloured text and `.topbar__date` with muted smaller text.
  - [x] 3.4 Style the `.btn--icon` variant for the theme toggle.

- [x] Task 4: Implement the dashboard CSS grid layout

  Create the two-column grid that positions all four cards.

  - [x] 4.1 Style `.dashboard` as a CSS grid with `grid-template-columns: repeat(2, 1fr)`, gap, max-width, and centred margin.
  - [x] 4.2 Assign grid placement: `.card--greeting` spans `1 / -1`, `.card--timer` is column 1 row 2, `.card--todo` is column 2 rows 2–4, `.card--links` is column 1 row 3.
  - [x] 4.3 Style the base `.card` with surface background, border, border-radius, padding, and box-shadow.
  - [x] 4.4 Style `.card__title` (uppercase, primary colour, tracking, margin-bottom).

- [x] Task 5: Build the Greeting Card markup and styles

  Implement the full-width gradient greeting card.

  - [x] 5.1 Add `<section class="card card--greeting">` to `index.html` containing `#greeting-text`, `#greeting-name` (with `#display-name` span), name input `#name-input`, and `#save-name-btn`.
  - [x] 5.2 Style `.card--greeting` with a purple linear gradient background, flex-wrap layout, and white text.
  - [x] 5.3 Style `.greeting__text` (large bold), `.greeting__name` (slightly smaller, 90% opacity), and `.greeting__name-editor` (flex row with gap).
  - [x] 5.4 Style the name editor input with semi-transparent white background and border to sit on the gradient.

- [x] Task 6: Build the Focus Timer markup and styles

  Implement the timer card with large display, duration input row, and control buttons.

  - [x] 6.1 Add `<section class="card card--timer">` to `index.html` with `#timer-display`, duration row (`#timer-minutes` + `#set-timer-btn`), and control buttons (`#timer-start`, `#timer-stop`, `#timer-reset`).
  - [x] 6.2 Style `#timer-display` with a large tabular-numeric font (3.5 rem), bold, primary colour.
  - [x] 6.3 Style `.timer__duration-row` as a flex row with label and narrow input.
  - [x] 6.4 Style `.timer__controls` as a flex row with gap and wrap.
  - [x] 6.5 Style the three button variants used: `.btn--primary`, `.btn--secondary`, `.btn--ghost` (with hover states and active scale transform).

- [x] Task 7: Build the To-Do List markup and styles

  Implement the todo card with add-row input and scrollable list area.

  - [x] 7.1 Add `<section class="card card--todo">` to `index.html` with `#todo-input`, `#todo-add-btn`, and `<ul id="todo-list">`.
  - [x] 7.2 Style `.todo__add-row` as a flex row.
  - [x] 7.3 Style `.todo__list` with max-height, overflow-y auto, and custom scrollbar styling.
  - [x] 7.4 Style `.todo__item` (flex row with gap, surface-alt background, border, hover state).
  - [x] 7.5 Style `.todo__text` and `.todo__text--done` (strikethrough + muted colour).
  - [x] 7.6 Style `.todo__edit-input` for inline editing.
  - [x] 7.7 Style `.todo__actions` buttons at small size (`.btn--secondary` and `.btn--danger`).
  - [x] 7.8 Style `.btn--danger` with red tones and dark-mode override.

- [x] Task 8: Build the Quick Links markup and styles

  Implement the links card with label/URL add-row and chip grid.

  - [x] 8.1 Add `<section class="card card--links">` to `index.html` with `#link-label-input`, `#link-url-input`, `#link-add-btn`, and `#links-container`.
  - [x] 8.2 Style `.links__add-row` as a three-column grid (`1fr 1fr auto`).
  - [x] 8.3 Style `.links__grid` as a flex wrap row with gap.
  - [x] 8.4 Style `.link__chip` as a pill-shaped anchor with surface-alt background, primary-coloured text, hover lift effect.
  - [x] 8.5 Style `.link__chip-remove` as a subtle inline button that turns red on hover.

- [x] Task 9: Implement shared LocalStorage helpers and constants

  Add the `LS` constants object and `loadLS` / `saveLS` / `pad2` utilities at the top of `app.js`.

  - [x] 9.1 Define `const LS` with all five keys: `THEME`, `NAME`, `TODOS`, `LINKS`, `TIMER_MINUTES`.
  - [x] 9.2 Implement `saveLS(key, value)` using `JSON.stringify`.
  - [x] 9.3 Implement `loadLS(key, fallback)` with null-check and try/catch JSON parse.
  - [x] 9.4 Implement `pad2(n)` using `String.padStart(2, '0')`.

- [x] Task 10: Implement the Clock & Date module

  Wire up the live clock, date display, and time-based greeting.

  - [x] 10.1 Query DOM elements `#clock`, `#date-display`, `#greeting-text`.
  - [x] 10.2 Define `DAYS` and `MONTHS` arrays.
  - [x] 10.3 Implement `updateClock()` to write formatted time, date, and greeting phrase to the DOM.
  - [x] 10.4 Call `updateClock()` on load and `setInterval(updateClock, 1000)` for live updates.

- [x] Task 11: Implement the Light/Dark Mode module

  Wire up the theme toggle with localStorage persistence.

  - [x] 11.1 Query `#theme-toggle` button and `document.documentElement`.
  - [x] 11.2 Implement `applyTheme(theme)` setting `data-theme` attribute and updating button emoji and title.
  - [x] 11.3 Load saved theme from `localStorage` on startup and apply it.
  - [x] 11.4 Add click listener to toggle button: flip theme, call `applyTheme`, save to `localStorage`.

- [x] Task 12: Implement the Custom Name module

  Wire up name input with localStorage persistence and display update.

  - [x] 12.1 Query `#name-input`, `#save-name-btn`, `#display-name`.
  - [x] 12.2 Implement `applyName(name)` that trims and writes to `#display-name` (fallback: `"Friend"`).
  - [x] 12.3 Load saved name on startup, populate input field, call `applyName`.
  - [x] 12.4 Add click listener on Save button and `keydown` Enter listener on input.

- [x] Task 13: Implement the Focus Timer countdown logic

  Implement start, pause, and reset behaviour with browser notification on completion.

  - [x] 13.1 Query all timer DOM elements.
  - [x] 13.2 Initialise state variables (`timerDurationMin`, `totalSeconds`, `remainingSeconds`, `timerInterval`, `timerRunning`), loading duration from `localStorage`.
  - [x] 13.3 Implement `renderTimer()` writing `MM:SS` to `#timer-display`.
  - [x] 13.4 Implement `startTimer()` with running guard, interval creation, completion detection, and Notification/alert fallback.
  - [x] 13.5 Implement `stopTimer()` clearing interval and resetting running state.
  - [x] 13.6 Implement `resetTimer()` calling `stopTimer` and restoring `remainingSeconds`.
  - [x] 13.7 Attach click listeners to `#timer-start`, `#timer-stop`, `#timer-reset`.
  - [x] 13.8 Request Notification permission on page load if not yet decided.

- [x] Task 14: Implement the Pomodoro duration configuration

  Wire up the duration input and Set button with validation and persistence.

  - [x] 14.1 Implement `setTimerDuration()` validating input range 1–120.
  - [x] 14.2 On valid input: stop any running timer, update state, save to `localStorage`, re-render.
  - [x] 14.3 On invalid input: revert input field to last valid value, do nothing else.
  - [x] 14.4 Attach click listener to `#set-timer-btn` and `keydown` Enter listener to `#timer-minutes`.

- [x] Task 15: Implement the To-Do List module

  Wire up add, toggle, edit, delete operations with localStorage persistence.

  - [x] 15.1 Query `#todo-input`, `#todo-add-btn`, `#todo-list`.
  - [x] 15.2 Load `todos` array from `localStorage`.
  - [x] 15.3 Implement `renderTodos()` building `<li>` elements with checkbox, text span, edit and delete buttons; show empty-state message when array is empty.
  - [x] 15.4 Implement `addTodo()` with empty-string guard, `crypto.randomUUID()` id, push, save, render, clear input.
  - [x] 15.5 Implement `toggleTodo(id)` flipping `done`, saving, re-rendering.
  - [x] 15.6 Implement `deleteTodo(id)` filtering array, saving, re-rendering.
  - [x] 15.7 Implement `editTodo(id, li, span)` with inline input replacement, blur/Enter commit, and Escape revert.
  - [x] 15.8 Attach click and Enter listeners; call `renderTodos()` on load.

- [x] Task 16: Implement the Quick Links module

  Wire up add and delete link operations with favicon display and localStorage persistence.

  - [x] 16.1 Query `#link-label-input`, `#link-url-input`, `#link-add-btn`, `#links-container`.
  - [x] 16.2 Load `links` array from `localStorage` with default seed (Google, YouTube, GitHub).
  - [x] 16.3 Implement `renderLinks()` creating `<a class="link__chip">` elements with favicon, label, and remove button; show empty-state message when array is empty.
  - [x] 16.4 Implement `addLink()` with empty-guard, `https://` auto-prepend, URL validation via `new URL()`, error highlight on invalid URL, push, save, render, clear inputs.
  - [x] 16.5 Implement `deleteLink(id)` filtering array, saving, re-rendering.
  - [x] 16.6 Attach click and Enter listeners; call `renderLinks()` on load.

- [x] Task 17: Implement responsive styles

  Add the mobile breakpoint that switches to a single-column layout.

  - [x] 17.1 Add `@media (max-width: 720px)` block to `style.css`.
  - [x] 17.2 Inside the breakpoint: set `.dashboard` to `grid-template-columns: 1fr` and reduce padding.
  - [x] 17.3 Override all card grid-column and grid-row assignments to `1` / `auto`.
  - [x] 17.4 Override `.links__add-row` to single-column grid.
  - [x] 17.5 Reduce `#timer-display` font-size to `2.8rem` on small screens.

- [x] Task 18: Accessibility and final polish

  Add all ARIA attributes and keyboard interaction to meet accessibility requirements.

  - [x] 18.1 Add `aria-label` to all interactive controls that lack visible labels (`#theme-toggle`, checkboxes, edit/delete buttons, chip remove buttons).
  - [x] 18.2 Add `aria-live="polite"` to the `.timer__display` wrapper div.
  - [x] 18.3 Verify all `<section>` elements have `aria-label` attributes.
  - [x] 18.4 Verify `<ul id="todo-list">` has `aria-label="Tasks"`.
  - [x] 18.5 Verify all text inputs trigger primary action on `Enter` keydown.
  - [x] 18.6 Add `.input` base styles with focus ring (box-shadow with primary colour at 15% opacity) and smooth transition.
