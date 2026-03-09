const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const taskRoutes = require("./routes/tasks");
const { getStats } = require("./controllers/taskController");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const PORT = 3000;

//  Middleware — JSON body parse karne ke liye
app.use(express.json());

// Swagger Docs — browser mein /api-docs par jayein
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// TASK ROUTES — all /api/tasks endpoints
app.use("/api/tasks", taskRoutes);

// STATS ROUTE
app.get("/api/stats", getStats);

// ROOT ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: null,
    message: "Task Manager API is running! Visit /api-docs for documentation.",
  });
});

// ERROR HANDLER — must be LAST, after all routes
app.use(errorHandler);

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
  console.log(`Swagger Docs at:   http://localhost:${PORT}/api-docs`);
});