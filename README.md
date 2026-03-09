# Task Manager API

A simple RESTful API built with **Node.js** and **Express**. Uses in-memory storage (no database). Includes Swagger documentation and full CRUD operations.

---

## How to Run

```bash
# Step 1: Install dependencies
npm install

# Step 2: Start in development mode (auto-restarts on save)
npm run dev

# Step 3: Open in browser
# API Root:    http://localhost:3000
# Swagger UI:  http://localhost:3000/api-docs
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?title=learn` | Filter tasks by title |
| GET | `/api/tasks/:id` | Get one task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Get task statistics |

---

## Response Format

Every response follows this consistent structure:

```json
{
  "success": true,
  "data": {},
  "message": "Descriptive message here"
}
```

---

## Sample Requests & Responses

### GET /api/tasks
**Response:**
```json
{
  "success": true,
  "data": [
    { "id": 1, "title": "Learn Node.js", "completed": true },
    { "id": 2, "title": "Learn Express", "completed": false }
  ],
  "message": "Tasks fetched successfully"
}
```

### POST /api/tasks
**Request Body:**
```json
{
  "title": "Learn Swagger",
  "completed": false
}
```
**Response (201 Created):**
```json
{
  "success": true,
  "data": { "id": 4, "title": "Learn Swagger", "completed": false },
  "message": "Task created successfully"
}
```

### GET /api/tasks/99 (Not Found)
**Response (404):**
```json
{
  "success": false,
  "data": null,
  "message": "Task with id 99 not found"
}
```

---

## Validation Rules

- `title` — required, must be a non-empty string
- `completed` — optional on create, must be `true` or `false` (boolean)

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Folder Structure

```
task-manager-api/
├── index.js                  # Server entry point
├── swagger.js                # Swagger config
├── package.json
├── README.md
├── postman-collection.json   # Import this into Postman
├── routes/
│   └── tasks.js              # Route definitions + Swagger comments
├── controllers/
│   └── taskController.js     # Business logic
└── middlewares/
    └── errorHandler.js       # Global error handler
```