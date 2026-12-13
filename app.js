// A small to-do list: add, finish, delete, filter, and keep the list in localStorage.
// No libraries, no build step.

const STORAGE_KEY = "todo-app.tasks";

const form = document.getElementById("new-task-form");
const input = document.getElementById("new-task");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const counter = document.getElementById("counter");
const clearDone = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

let tasks = loadTasks();
let filter = "all";

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (task) => task && typeof task.text === "string" && typeof task.done === "boolean"
    );
  } catch (error) {
    console.warn("Could not read saved tasks:", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Could not save tasks:", error);
  }
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return String(Date.now()) + Math.random().toString(16).slice(2);
}

function addTask(text) {
  tasks.push({ id: makeId(), text: text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;
  task.done = !task.done;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((item) => item.id !== id);
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter((item) => !item.done);
  saveTasks();
  render();
}

function visibleTasks() {
  if (filter === "active") return tasks.filter((task) => !task.done);
  if (filter === "done") return tasks.filter((task) => task.done);
  return tasks;
}

function taskElement(task) {
  const item = document.createElement("li");
  item.className = "task" + (task.done ? " is-done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Mark as done: " + task.text);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "delete";
  remove.textContent = "\u00d7";
  remove.setAttribute("aria-label", "Delete: " + task.text);
  remove.addEventListener("click", () => deleteTask(task.id));

  item.append(checkbox, text, remove);
  return item;
}

function render() {
  const shown = visibleTasks();
  list.replaceChildren(...shown.map(taskElement));

  emptyState.hidden = shown.length > 0;
  emptyState.textContent =
    tasks.length === 0
      ? "Nothing here yet. Add your first task above."
      : "No " + (filter === "done" ? "finished" : "open") + " tasks.";

  const doneCount = tasks.filter((task) => task.done).length;
  counter.textContent = doneCount + " of " + tasks.length + " done";

  clearDone.hidden = doneCount === 0;

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
  input.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    render();
  });
});

clearDone.addEventListener("click", clearCompleted);

render();
