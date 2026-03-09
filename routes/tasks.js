const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task management endpoints
 */

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Get all tasks (optional ?title= filter)
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filter tasks by title keyword
 *     responses:
 *       200:
 *         description: List of all tasks
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data: [{ id: 1, title: "Learn Express", completed: false }]
 *               message: "Tasks fetched successfully"
 */
router.get("/", getAllTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     summary: Get a single task by ID
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Task found
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data: { id: 1, title: "Learn Express", completed: false }
 *               message: "Task fetched successfully"
 *       404:
 *         description: Task not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               data: null
 *               message: "Task with id 99 not found"
 */
router.get("/:id", getTaskById);

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Learn Swagger"
 *               completed:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Task created
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data: { id: 4, title: "Learn Swagger", completed: false }
 *               message: "Task created successfully"
 *       400:
 *         description: Validation error
 */
router.post("/", createTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Update an existing task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Updated Title"
 *               completed:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Task updated
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data: { id: 1, title: "Updated Title", completed: true }
 *               message: "Task updated successfully"
 *       404:
 *         description: Task not found
 */
router.put("/:id", updateTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Task deleted
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data: { id: 1, title: "Learn Express", completed: false }
 *               message: "Task deleted successfully"
 *       404:
 *         description: Task not found
 */
router.delete("/:id", deleteTask);

module.exports = router;