const API = "/api/tasks";
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("taskTitle");
const descriptionInput = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");
const formMessage = document.getElementById("formMessage");

let tasks = [];
let currentFilter = "all";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}

async function loadTasks() {
  try {
    tasks = await request(API);
    render();
  } catch (error) {
    taskList.innerHTML = `<div class="empty">Could not load tasks. Please refresh the page.</div>`;
    console.error(error);
  }
}

function updateStats() {
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("pendingCount").textContent = tasks.filter(t => !t.completed).length;
  document.getElementById("completedCount").textContent = tasks.filter(t => t.completed).length;
}

function render() {
  updateStats();
  const visible = tasks.filter(task => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  if (!visible.length) {
    const message = tasks.length ? "Nothing in this filter yet." : "No tasks yet. Add your first task above!";
    taskList.innerHTML = `<div class="empty">${message}</div>`;
    return;
  }

  taskList.innerHTML = visible.map(task => `
    <article class="task-card ${task.completed ? "done" : ""}">
      <button class="check-btn" data-action="toggle" data-id="${task.id}" aria-label="${task.completed ? "Mark pending" : "Mark completed"}">${task.completed ? "✓" : ""}</button>
      <div class="task-content">
        <div class="task-title">${escapeHTML(task.title)}</div>
        ${task.description ? `<p class="task-description">${escapeHTML(task.description)}</p>` : ""}
      </div>
      <div class="task-actions">
        <button class="small-btn" data-action="edit" data-id="${task.id}">Edit</button>
        <button class="small-btn delete" data-action="delete" data-id="${task.id}">Delete</button>
      </div>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

taskForm.addEventListener("submit", async event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  if (!title) return;
  try {
    const task = await request(API, {
      method: "POST",
      body: JSON.stringify({ title, description })
    });
    tasks.unshift(task);
    taskForm.reset();
    formMessage.textContent = "Task added successfully!";
    currentFilter = "all";
    updateFilterButtons();
    render();
    titleInput.focus();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

function updateFilterButtons() {
  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

document.querySelector(".filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  updateFilterButtons();
  render();
});

taskList.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const task = tasks.find(item => item.id === id);
  if (!task) return;

  try {
    if (action === "toggle") {
      const updated = await request(`${API}/${id}/toggle`, { method: "PATCH" });
      tasks = tasks.map(item => item.id === id ? updated : item);
    } else if (action === "delete") {
      if (!confirm(`Delete "${task.title}"?`)) return;
      await request(`${API}/${id}`, { method: "DELETE" });
      tasks = tasks.filter(item => item.id !== id);
    } else if (action === "edit") {
      const title = prompt("Edit task title:", task.title);
      if (title === null) return;
      const cleanTitle = title.trim();
      if (!cleanTitle) return alert("Task title cannot be empty.");
      const description = prompt("Edit description:", task.description || "");
      if (description === null) return;
      const updated = await request(`${API}/${id}`, {
        method: "PUT",
        body: JSON.stringify({ title: cleanTitle, description: description.trim() })
      });
      tasks = tasks.map(item => item.id === id ? updated : item);
    }
    render();
  } catch (error) {
    alert(error.message);
  }
});

loadTasks();