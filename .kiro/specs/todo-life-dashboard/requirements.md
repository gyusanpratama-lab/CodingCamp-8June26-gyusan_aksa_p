# Requirements: To-Do List Life Dashboard

## Introduction

The To-Do List Life Dashboard is a client-side web application that helps users organise their day from a single page. It displays the current time and date, a personalised greeting, a configurable Pomodoro-style focus timer, a persistent to-do list, and a collection of quick-access website links. All data is stored locally in the browser using the Web Storage API — no backend or server is required.

The application is built with plain HTML, CSS, and Vanilla JavaScript. It must work in all modern browsers (Chrome, Firefox, Edge, Safari) and may be used as a standalone web page.

---

## Glossary

| Term | Definition |
|---|---|
| Dashboard | The single-page layout that contains all widgets |
| Greeting Card | The full-width banner showing a time-based greeting and the user's custom name |
| Focus Timer | A countdown timer (Pomodoro-style) with a configurable duration |
| Todo Item | A single task entry with a text label and a completion state |
| Quick Link | A labelled URL shortcut displayed as a chip/pill button |
| LocalStorage | The browser's `localStorage` API used for client-side persistence |
| Light/Dark Mode | A toggle between a light-purple and a dark-purple colour theme |
| Pomodoro | A time-management technique using focused work intervals |

---

## Requirements

### Requirement 1: Live Clock and Date Display

**User Story:** As a user, I want to see the current time and date at all times, so that I always know when it is without switching apps.

#### Acceptance Criteria

1. WHEN the page loads, THEN the topbar SHALL display the current time in `HH:MM:SS` format, updated every second.
2. WHEN the page loads, THEN the topbar SHALL display the current date in `Day, DD Month YYYY` format (e.g. `Saturday, 13 June 2026`).
3. WHILE the page is open, THE clock SHALL continue to tick in real time without requiring a page refresh.

---

### Requirement 2: Time-Based Greeting

**User Story:** As a user, I want to see a greeting that changes based on the time of day, so that the dashboard feels personalised and contextually appropriate.

#### Acceptance Criteria

1. WHEN the hour is between 00:00 and 11:59, THEN the greeting text SHALL read `Good Morning!`.
2. WHEN the hour is between 12:00 and 16:59, THEN the greeting text SHALL read `Good Afternoon!`.
3. WHEN the hour is between 17:00 and 19:59, THEN the greeting text SHALL read `Good Evening!`.
4. WHEN the hour is between 20:00 and 23:59, THEN the greeting text SHALL read `Good Night!`.
5. WHILE the page is open, THE greeting SHALL update automatically as the hour changes.

---

### Requirement 3: Custom Name in Greeting

**User Story:** As a user, I want to set my own name so that the greeting addresses me personally.

#### Acceptance Criteria

1. WHEN the page loads, THE greeting card SHALL display a text input for entering a name and a Save button.
2. WHEN the user types a name and clicks Save (or presses Enter), THEN the displayed name in `Hello, <name> 👋` SHALL update immediately.
3. WHEN no name has been saved, THEN the displayed name SHALL fall back to `Friend`.
4. WHEN the user saves a name, THEN the name SHALL be persisted to `localStorage` under the key `ld_name`.
5. WHEN the page is reloaded, THEN the previously saved name SHALL be restored from `localStorage` automatically.
6. THE name input SHALL accept a maximum of 30 characters.

---

### Requirement 4: Focus Timer

**User Story:** As a user, I want a countdown timer so that I can track focused work sessions without leaving the dashboard.

#### Acceptance Criteria

1. WHEN the page loads, THE timer SHALL default to 25 minutes and display `25:00`.
2. WHEN the user clicks Start, THEN the timer SHALL begin counting down one second at a time.
3. WHEN the user clicks Pause, THEN the timer SHALL pause and retain the remaining time.
4. WHEN the user clicks Reset, THEN the timer SHALL stop and return to the full configured duration.
5. WHEN the timer reaches `00:00`, THEN the timer SHALL stop automatically and notify the user (browser Notification API if permission is granted, otherwise an `alert`).
6. WHILE the timer is running, THE Start button SHALL be disabled to prevent duplicate intervals.

---

### Requirement 5: Configurable Pomodoro Duration

**User Story:** As a user, I want to change the timer duration so that I can adapt it to different working styles or tasks.

#### Acceptance Criteria

1. WHEN the Focus Timer card is displayed, IT SHALL include a numeric input labelled `Minutes:` and a Set button.
2. WHEN the user enters a number between 1 and 120 and clicks Set (or presses Enter), THEN the timer SHALL reset to that duration.
3. WHEN the user enters a value outside the range 1–120 or a non-numeric value, THEN the input SHALL revert to the last valid duration without changing the timer.
4. WHEN a valid duration is set, THEN the duration SHALL be saved to `localStorage` under the key `ld_timer_minutes`.
5. WHEN the page is reloaded, THEN the last saved duration SHALL be restored automatically.

---

### Requirement 6: To-Do List — Add, Edit, Complete, Delete

**User Story:** As a user, I want to manage a list of tasks so that I can track what I need to do during the day.

#### Acceptance Criteria

1. WHEN the page loads, THE To-Do List card SHALL display a text input and an Add button.
2. WHEN the user types a task and clicks Add (or presses Enter), THEN a new todo item SHALL appear at the bottom of the list.
3. IF the input is empty or whitespace-only, THEN clicking Add SHALL have no effect.
4. THE task input SHALL accept a maximum of 120 characters.
5. WHEN the user clicks the checkbox on a todo item, THEN the item's `done` state SHALL toggle and the text SHALL gain a strikethrough style.
6. WHEN the user clicks the Edit (✏️) button on a todo item, THEN the text SHALL become an editable inline input.
7. WHEN the user finishes editing (blur or Enter), THEN the updated text SHALL be saved; pressing Escape SHALL revert the change.
8. WHEN the user clicks the Delete (🗑) button on a todo item, THEN the item SHALL be removed from the list immediately.
9. WHEN the list is empty, THE list area SHALL display a friendly placeholder message.
10. AFTER every add, toggle, edit, or delete operation, THE entire todo array SHALL be persisted to `localStorage` under the key `ld_todos`.
11. WHEN the page is reloaded, THE previously saved todos SHALL be restored from `localStorage` automatically.

---

### Requirement 7: Quick Links

**User Story:** As a user, I want to save shortcut buttons to my favourite websites so that I can open them with one click directly from the dashboard.

#### Acceptance Criteria

1. WHEN the page loads, THE Quick Links card SHALL display a label input, a URL input, and an Add button.
2. WHEN the user provides both a label and a URL and clicks Add (or presses Enter in either field), THEN a new link chip SHALL appear in the grid.
3. IF either the label or the URL field is empty, THEN clicking Add SHALL have no effect.
4. WHEN the entered URL does not start with `http://` or `https://`, THEN `https://` SHALL be prepended automatically.
5. WHEN the resulting URL is not a valid URL, THEN the URL input SHALL display a brief error highlight and focus shall return to the URL field.
6. EACH link chip SHALL open the saved URL in a new browser tab with `rel="noopener noreferrer"`.
7. EACH link chip SHALL attempt to display the website's favicon.
8. WHEN the user clicks the ✕ button on a chip, THEN that link SHALL be removed from the grid.
9. WHEN the page first loads with no saved links, THE list SHALL be pre-populated with default links: Google, YouTube, and GitHub.
10. AFTER every add or delete operation, THE full links array SHALL be persisted to `localStorage` under the key `ld_links`.
11. WHEN the page is reloaded, THE previously saved links SHALL be restored from `localStorage` automatically.

---

### Requirement 8: Light / Dark Mode Toggle

**User Story:** As a user, I want to switch between a light and a dark colour theme so that the dashboard is comfortable to use at any time of day.

#### Acceptance Criteria

1. WHEN the page loads, THE default theme SHALL be light mode.
2. WHEN the page loads with a previously saved theme, THE saved theme SHALL be applied before the first render to prevent a flash.
3. WHEN the user clicks the theme toggle button (🌙 / ☀️), THEN the theme SHALL switch between light and dark.
4. WHEN dark mode is active, THE toggle button SHALL display ☀️ and its `title` SHALL read `Switch to Light Mode`.
5. WHEN light mode is active, THE toggle button SHALL display 🌙 and its `title` SHALL read `Switch to Dark Mode`.
6. WHEN the theme changes, THE selected theme SHALL be saved to `localStorage` under the key `ld_theme`.
7. WHEN the page is reloaded, THE previously saved theme SHALL be restored automatically.
8. THE theme transition SHALL be visually smooth (CSS `transition` on background-color and color).

---

### Requirement 9: Responsive Layout

**User Story:** As a user, I want the dashboard to be usable on both desktop and smaller screens so that it works wherever I open my browser.

#### Acceptance Criteria

1. ON screens wider than 720 px, THE dashboard SHALL display a two-column grid with the Greeting Card spanning the full width, the Timer and Links stacked in the left column, and the To-Do List occupying the right column.
2. ON screens 720 px wide or narrower, THE dashboard SHALL switch to a single-column layout with all cards stacked vertically.
3. THE topbar SHALL remain sticky at the top of the viewport during scrolling.

---

### Requirement 10: Accessibility

**User Story:** As a user relying on assistive technologies, I want the dashboard to be keyboard-navigable and screen-reader friendly.

#### Acceptance Criteria

1. ALL interactive controls (buttons, inputs) SHALL have accessible labels via `aria-label` or visible `<label>` elements.
2. THE timer display SHALL have `aria-live="polite"` so screen readers announce countdown updates.
3. EACH section (Greeting, Focus Timer, To-Do List, Quick Links) SHALL be wrapped in a `<section>` element with a descriptive `aria-label`.
4. THE todo list SHALL be a `<ul>` element with `aria-label="Tasks"`.
5. ALL `Enter` key presses in text inputs SHALL trigger the primary action of that widget (Save name, Set timer, Add todo, Add link).

---

### Requirement 11: Data Persistence Architecture

**User Story:** As a developer, I want all user data to be stored and retrieved consistently using `localStorage` so that the application works reliably offline and across sessions.

#### Acceptance Criteria

1. THE application SHALL define a centralised `LS` constants object mapping human-readable keys to `localStorage` key strings.
2. ALL reads from `localStorage` SHALL use a `loadLS(key, fallback)` helper that handles missing keys and JSON parse errors gracefully.
3. ALL writes to `localStorage` SHALL use a `saveLS(key, value)` helper that serialises values with `JSON.stringify`.
4. NO module or widget SHALL access `localStorage` directly — all access SHALL go through `loadLS` / `saveLS`.

---

### Requirement 12: Code Structure and Constraints

**User Story:** As a developer reviewing the submission, I want the codebase to follow the project folder rules so that it is clean, readable, and easy to assess.

#### Acceptance Criteria

1. THE project SHALL contain exactly one CSS file located at `css/style.css`.
2. THE project SHALL contain exactly one JavaScript file located at `js/app.js`.
3. THE JavaScript file SHALL begin with `'use strict';`.
4. THE HTML entry point SHALL be `index.html` at the project root.
5. NO external JavaScript libraries or frameworks SHALL be imported or used.
6. NO build tools, bundlers, or transpilers SHALL be required to run the project.
