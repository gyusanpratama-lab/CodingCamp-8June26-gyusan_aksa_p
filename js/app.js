/* =====================================================
   LIFE DASHBOARD — app.js
   Vanilla JS · LocalStorage · No frameworks
   ===================================================== */

'use strict';

/* ─── LocalStorage Keys ─────────────────────────────── */
const LS = {
  THEME:  'ld_theme',
  NAME:   'ld_name',
  TODOS:  'ld_todos',
  LINKS:  'ld_links',
  TIMER_MINUTES: 'ld_timer_minutes',
};

/* ─── Helpers ───────────────────────────────────────── */
function saveLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadLS(key, fallback) {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

/* ===================================================
   1. CLOCK & DATE
   =================================================== */
const clockEl       = document.getElementById('clock');
const dateDisplayEl = document.getElementById('date-display');
const greetingTextEl = document.getElementById('greeting-text');

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];

function updateClock() {
  const now = new Date();
  const h = pad2(now.getHours());
  const m = pad2(now.getMinutes());
  const s = pad2(now.getSeconds());
  clockEl.textContent = `${h}:${m}:${s}`;

  dateDisplayEl.textContent =
    `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  // Greeting phrase
  const hour = now.getHours();
  let phrase;
  if (hour < 12)      phrase = 'Good Morning';
  else if (hour < 17) phrase = 'Good Afternoon';
  else if (hour < 20) phrase = 'Good Evening';
  else                phrase = 'Good Night';
  greetingTextEl.textContent = phrase + '!';
}

updateClock();
setInterval(updateClock, 1000);

/* ===================================================
   2. LIGHT / DARK MODE
   =================================================== */
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl         = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  themeToggleBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggleBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

let currentTheme = loadLS(LS.THEME, 'light');
applyTheme(currentTheme);

themeToggleBtn.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(currentTheme);
  saveLS(LS.THEME, currentTheme);
});

/* ===================================================
   3. GREETING — CUSTOM NAME
   =================================================== */
const nameInputEl    = document.getElementById('name-input');
const saveNameBtn    = document.getElementById('save-name-btn');
const displayNameEl  = document.getElementById('display-name');

function applyName(name) {
  const trimmed = name.trim();
  displayNameEl.textContent = trimmed || 'Friend';
}

let savedName = loadLS(LS.NAME, '');
applyName(savedName);
nameInputEl.value = savedName;

saveNameBtn.addEventListener('click', () => {
  savedName = nameInputEl.value.trim();
  applyName(savedName);
  saveLS(LS.NAME, savedName);
});

nameInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') saveNameBtn.click();
});

/* ===================================================
   4. FOCUS TIMER (Pomodoro with adjustable time)
   =================================================== */
const timerDisplayEl = document.getElementById('timer-display');
const timerMinInput  = document.getElementById('timer-minutes');
const setTimerBtn    = document.getElementById('set-timer-btn');
const startBtn       = document.getElementById('timer-start');
const stopBtn        = document.getElementById('timer-stop');
const resetBtn       = document.getElementById('timer-reset');

let timerDurationMin = loadLS(LS.TIMER_MINUTES, 25);
let totalSeconds     = timerDurationMin * 60;
let remainingSeconds = totalSeconds;
let timerInterval    = null;
let timerRunning     = false;

timerMinInput.value = timerDurationMin;

function renderTimer() {
  const m = Math.floor(remainingSeconds / 60);
  const s = remainingSeconds % 60;
  timerDisplayEl.textContent = `${pad2(m)}:${pad2(s)}`;
}

renderTimer();

function setTimerDuration() {
  const val = parseInt(timerMinInput.value, 10);
  if (isNaN(val) || val < 1 || val > 120) {
    timerMinInput.value = timerDurationMin;
    return;
  }
  // Stop running timer if any
  if (timerRunning) stopTimer();
  timerDurationMin   = val;
  totalSeconds       = val * 60;
  remainingSeconds   = totalSeconds;
  saveLS(LS.TIMER_MINUTES, timerDurationMin);
  renderTimer();
}

function startTimer() {
  if (timerRunning) return;
  if (remainingSeconds <= 0) {
    remainingSeconds = totalSeconds;
    renderTimer();
  }
  timerRunning = true;
  startBtn.disabled = true;
  timerInterval = setInterval(() => {
    remainingSeconds--;
    renderTimer();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      startBtn.disabled = false;
      // Browser notification (if permission granted)
      if (Notification && Notification.permission === 'granted') {
        new Notification('⏰ Timer Done!', {
          body: `Your ${timerDurationMin}-minute focus session is over.`,
        });
      } else {
        alert(`⏰ ${timerDurationMin}-minute focus session complete!`);
      }
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  startBtn.disabled = false;
}

function resetTimer() {
  stopTimer();
  remainingSeconds = totalSeconds;
  renderTimer();
}

setTimerBtn.addEventListener('click', setTimerDuration);
timerMinInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') setTimerDuration();
});
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click',  stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Request notification permission once
if (Notification && Notification.permission === 'default') {
  Notification.requestPermission();
}

/* ===================================================
   5. TO-DO LIST
   =================================================== */
const todoInputEl  = document.getElementById('todo-input');
const todoAddBtn   = document.getElementById('todo-add-btn');
const todoListEl   = document.getElementById('todo-list');

/**
 * @typedef {{ id: string, text: string, done: boolean }} TodoItem
 */

/** @type {TodoItem[]} */
let todos = loadLS(LS.TODOS, []);

function saveTodos() {
  saveLS(LS.TODOS, todos);
}

function renderTodos() {
  todoListEl.innerHTML = '';
  if (todos.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No tasks yet. Add one above!';
    empty.style.color = 'var(--clr-text-muted)';
    empty.style.fontSize = '.88rem';
    empty.style.textAlign = 'center';
    empty.style.padding = '.75rem 0';
    todoListEl.appendChild(empty);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo__item';
    li.dataset.id = todo.id;

    // Checkbox
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = todo.done;
    cb.setAttribute('aria-label', `Mark "${todo.text}" as done`);
    cb.addEventListener('change', () => toggleTodo(todo.id));

    // Text span
    const span = document.createElement('span');
    span.className = 'todo__text' + (todo.done ? ' todo__text--done' : '');
    span.textContent = todo.text;

    // Action buttons
    const actions = document.createElement('div');
    actions.className = 'todo__actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn--secondary';
    editBtn.textContent = '✏️';
    editBtn.setAttribute('aria-label', `Edit task: ${todo.text}`);
    editBtn.addEventListener('click', () => editTodo(todo.id, li, span));

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn--danger';
    delBtn.textContent = '🗑';
    delBtn.setAttribute('aria-label', `Delete task: ${todo.text}`);
    delBtn.addEventListener('click', () => deleteTodo(todo.id));

    actions.append(editBtn, delBtn);
    li.append(cb, span, actions);
    todoListEl.appendChild(li);
  });
}

function addTodo() {
  const text = todoInputEl.value.trim();
  if (!text) return;
  todos.push({
    id:   crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36),
    text,
    done: false,
  });
  saveTodos();
  renderTodos();
  todoInputEl.value = '';
  todoInputEl.focus();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

function editTodo(id, li, span) {
  // Replace span with an input
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  const editInput = document.createElement('input');
  editInput.type  = 'text';
  editInput.value = todo.text;
  editInput.maxLength = 120;
  editInput.className = 'todo__edit-input';

  span.replaceWith(editInput);
  editInput.focus();
  editInput.select();

  function commitEdit() {
    const newText = editInput.value.trim();
    if (newText) todo.text = newText;
    saveTodos();
    renderTodos();
  }

  editInput.addEventListener('blur',  commitEdit);
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter')  { editInput.blur(); }
    if (e.key === 'Escape') {
      editInput.value = todo.text; // revert
      editInput.blur();
    }
  });
}

todoAddBtn.addEventListener('click', addTodo);
todoInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

renderTodos();

/* ===================================================
   6. QUICK LINKS
   =================================================== */
const linkLabelInput = document.getElementById('link-label-input');
const linkUrlInput   = document.getElementById('link-url-input');
const linkAddBtn     = document.getElementById('link-add-btn');
const linksContainer = document.getElementById('links-container');

/**
 * @typedef {{ id: string, label: string, url: string }} LinkItem
 */

/** @type {LinkItem[]} */
let links = loadLS(LS.LINKS, [
  { id: 'default-1', label: 'Google',    url: 'https://www.google.com'    },
  { id: 'default-2', label: 'YouTube',   url: 'https://www.youtube.com'   },
  { id: 'default-3', label: 'GitHub',    url: 'https://www.github.com'    },
]);

function saveLinks() {
  saveLS(LS.LINKS, links);
}

function renderLinks() {
  linksContainer.innerHTML = '';

  if (links.length === 0) {
    linksContainer.innerHTML =
      '<p style="color:var(--clr-text-muted);font-size:.88rem;">No links saved yet.</p>';
    return;
  }

  links.forEach((link) => {
    const chip = document.createElement('a');
    chip.className = 'link__chip';
    chip.href      = link.url;
    chip.target    = '_blank';
    chip.rel       = 'noopener noreferrer';
    chip.setAttribute('aria-label', `Open ${link.label}`);

    // Favicon
    const favicon = document.createElement('img');
    const domain  = (() => {
      try { return new URL(link.url).origin; } catch { return ''; }
    })();
    favicon.src    = domain ? `${domain}/favicon.ico` : '';
    favicon.alt    = '';
    favicon.width  = 16;
    favicon.height = 16;
    favicon.style.borderRadius = '3px';
    favicon.onerror = () => { favicon.style.display = 'none'; };

    const labelSpan = document.createElement('span');
    labelSpan.textContent = link.label;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'link__chip-remove';
    removeBtn.textContent = '✕';
    removeBtn.setAttribute('aria-label', `Remove ${link.label}`);
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteLink(link.id);
    });

    chip.append(favicon, labelSpan, removeBtn);
    linksContainer.appendChild(chip);
  });
}

function addLink() {
  const label = linkLabelInput.value.trim();
  let   url   = linkUrlInput.value.trim();

  if (!label || !url) return;

  // Auto-prepend https:// if missing
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }

  // Basic URL validation
  try { new URL(url); } catch {
    linkUrlInput.style.borderColor = '#ef4444';
    linkUrlInput.focus();
    setTimeout(() => { linkUrlInput.style.borderColor = ''; }, 2000);
    return;
  }

  links.push({
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36),
    label,
    url,
  });
  saveLinks();
  renderLinks();
  linkLabelInput.value = '';
  linkUrlInput.value   = '';
  linkLabelInput.focus();
}

function deleteLink(id) {
  links = links.filter((l) => l.id !== id);
  saveLinks();
  renderLinks();
}

linkAddBtn.addEventListener('click', addLink);
[linkLabelInput, linkUrlInput].forEach((el) => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addLink();
  });
});

renderLinks();
