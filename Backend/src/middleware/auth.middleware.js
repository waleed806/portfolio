const jwt = require("jsonwebtoken");
const config = require("../config/config");
const AppError = require("../utils/AppError");

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

  if (!token) {
    return next(new AppError("Authentication required.", 401));
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    if (decoded.type && decoded.type !== "access") {
      return next(new AppError("Invalid token type.", 401));
    }
    req.admin = decoded;
    next();
  } catch {
    return next(new AppError("Invalid or expired access token.", 401));
  }
}

module.exports = requireAuth;
