const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "tasks.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readTasks() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    console.error("Could not read tasks:", error);
    return [];
  }
}

function saveTasks(tasks) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.get("/api/tasks", (req, res) => {
  res.json(readTasks());
});

app.post("/api/tasks", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  const description = typeof req.body.description === "string" ? req.body.description.trim() : "";
  if (!title) return res.status(400).json({ message: "Task title is required." });

  const tasks = readTasks();
  const task = {
    id: Date.now().toString(),
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString()
  };
  tasks.unshift(task);
  saveTasks(tasks);
  res.status(201).json(task);
});

app.put("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(task => task.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Task not found." });

  const title = typeof req.body.title === "string" ? req.body.title.trim() : tasks[index].title;
  const description = typeof req.body.description === "string" ? req.body.description.trim() : tasks[index].description;
  if (!title) return res.status(400).json({ message: "Task title cannot be empty." });

  tasks[index] = { ...tasks[index], title, description };
  saveTasks(tasks);
  res.json(tasks[index]);
});

app.patch("/api/tasks/:id/toggle", (req, res) => {
  const tasks = readTasks();
  const task = tasks.find(item => item.id === req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found." });
  task.completed = !task.completed;
  saveTasks(tasks);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const filtered = tasks.filter(task => task.id !== req.params.id);
  if (filtered.length === tasks.length) return res.status(404).json({ message: "Task not found." });
  saveTasks(filtered);
  res.json({ message: "Task deleted successfully." });
});

app.listen(PORT, () => {
  console.log(`Student Task Manager is running at http://localhost:${PORT}`);
});