// IN-MEMORY DATA STORE (acts as our database)

// This array is our "database" — resets when server restarts
let tasks = [
  { id: 1, title: "Learn Node.js", completed: true },
  { id: 2, title: "Learn Express", completed: false },
  { id: 3, title: "Build an API", completed: false },
];

let nextId = 4; // Counter for auto-incrementing IDs

// GET ALL TASKS — GET /api/tasks
// Supports optional ?title=xxx filter

const getAllTasks = (req, res) => {
  const { title } = req.query;

  let result = tasks;

  // If ?title= query param exists, filter by title (case-insensitive)
  if (title) {
    result = tasks.filter((t) =>
      t.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  res.status(200).json({
    success: true,
    data: result,
    message: "Tasks fetched successfully",
  });
};


// GET ONE TASK — GET /api/tasks/:id
const getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `Task with id ${id} not found`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
    message: "Task fetched successfully",
  });
};


// CREATE TASK — POST /api/tasks

const createTask = (req, res) => {
  const { title, completed } = req.body;

  // Validation: title is required and must be a string
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      data: null,
      message: "title is required and must be a non-empty string",
    });
  }

  // Validation: if completed is provided, it must be boolean
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      success: false,
      data: null,
      message: "completed must be a boolean (true or false)",
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: completed !== undefined ? completed : false,
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask,
    message: "Task created successfully",
  });
};


// UPDATE TASK — PUT /api/tasks/:id

const updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `Task with id ${id} not found`,
    });
  }

  const { title, completed } = req.body;

  // Validation
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return res.status(400).json({
      success: false,
      data: null,
      message: "title must be a non-empty string",
    });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      success: false,
      data: null,
      message: "completed must be a boolean (true or false)",
    });
  }

  // Update only the fields that were provided
  if (title !== undefined) tasks[taskIndex].title = title.trim();
  if (completed !== undefined) tasks[taskIndex].completed = completed;

  res.status(200).json({
    success: true,
    data: tasks[taskIndex],
    message: "Task updated successfully",
  });
};


// DELETE TASK — DELETE /api/tasks/:id

const deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      data: null,
      message: `Task with id ${id} not found`,
    });
  }

  const deleted = tasks.splice(taskIndex, 1)[0];

  res.status(200).json({
    success: true,
    data: deleted,
    message: "Task deleted successfully",
  });
};


// STATS — GET /api/stats

const getStats = (req, res) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  res.status(200).json({
    success: true,
    data: { total, completed, pending },
    message: "Stats fetched successfully",
  });
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask, getStats };