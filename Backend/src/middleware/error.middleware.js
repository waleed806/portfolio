const config = require("../config/config");

function ErrorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";
  let status = error.status || (statusCode >= 400 && statusCode < 500 ? "fail" : "error");

  if (error.name === "CastError") {
    statusCode = 400;
    status = "fail";
    message = "Invalid resource ID.";
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    status = "fail";
    message = "Validation failed.";
  } else if (error.code === 11000) {
    statusCode = 409;
    status = "fail";
    message = "Duplicate resource.";
  } else if (statusCode === 500 && config.NODE_ENV === "production") {
    message = "Internal Server Error";
  }

  res.status(statusCode).json({ status, message });
}

module.exports = ErrorHandler;
