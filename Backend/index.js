const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const config = require("./src/config/config");
const connectToDatabase = require("./src/config/database.connection");
const router = require("./src/routes/route");
const ErrorHandler = require("./src/middleware/error.middleware");
const { apiLimiter, sanitizeBody } = require("./src/middleware/security.middleware");
const AppError = require("./src/utils/AppError");

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(helmet());
app.use(
  cors({
    origin: config.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: "5mb" }));
app.use(sanitizeBody);

app.use("/api", apiLimiter, router);

app.use((req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
});

app.use(ErrorHandler);

const PORT = config.PORT;

async function startServer() {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);

      const keepAliveBase = process.env.RENDER_EXTERNAL_URL || process.env.KEEP_ALIVE_URL;
      if (config.NODE_ENV === "production" && keepAliveBase) {
        const healthUrl = `${keepAliveBase.replace(/\/+$/, "")}/api/health`;
        setInterval(() => {
          fetch(healthUrl).catch(() => {});
        }, 14 * 60 * 1000);
      }
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
