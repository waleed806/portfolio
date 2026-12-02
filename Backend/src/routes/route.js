const express = require("express");
const {
  login,
  refresh,
  logout,
  profile,
  updatePassword,
} = require("../controllers/auth.controller");
const {
  getPortfolio,
  updatePortfolio,
  resetPortfolio,
} = require("../controllers/portfolio.controller");
const {
  submitMessage,
  getMessages,
  markMessageRead,
  deleteMessage,
} = require("../controllers/message.controller");
const requireAuth = require("../middleware/auth.middleware");
const { authLimiter, contactLimiter } = require("../middleware/security.middleware");

const router = express.Router();

// Public routes
router.get("/health", (req, res) => res.json({ status: "ok" }));
router.get("/portfolio", getPortfolio);
router.post("/contact", contactLimiter, submitMessage);

// Admin auth (access + refresh tokens)
router.post("/admin/login", authLimiter, login);
router.post("/admin/refresh", authLimiter, refresh);
router.post("/admin/logout", logout);
router.get("/admin/profile", requireAuth, profile);
router.put("/admin/password", requireAuth, updatePassword);

// Admin portfolio CMS
router.put("/admin/portfolio", requireAuth, updatePortfolio);
router.post("/admin/portfolio/reset", requireAuth, resetPortfolio);

// Admin contact messages
router.get("/admin/messages", requireAuth, getMessages);
router.patch("/admin/messages/:id/read", requireAuth, markMessageRead);
router.delete("/admin/messages/:id", requireAuth, deleteMessage);

module.exports = router;
