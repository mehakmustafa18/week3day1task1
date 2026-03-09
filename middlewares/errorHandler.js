// GLOBAL ERROR HANDLER MIDDLEWARE
// This catches any unexpected errors in the app
// It must have 4 parameters: (err, req, res, next)
// Express identifies it as error handler by 4 params

const errorHandler = (err, req, res, next) => {
  console.error("Unexpected Error:", err.stack);

  res.status(err.status || 500).json({
    success: false,
    data: null,
    message: err.message || "Internal Server Error",
  });
};

module.exports = errorHandler;