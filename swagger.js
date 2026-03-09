const swaggerJsdoc = require("swagger-jsdoc");

// Swagger definition — this is the "cover page" of your API docs
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager API",
      version: "1.0.0",
      description:
        "A simple RESTful Task Manager API built with Node.js and Express. Supports full CRUD operations with in-memory storage.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server",
      },
    ],
  },
  // Tell swagger-jsdoc where to find the @swagger comments
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;