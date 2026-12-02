const Message = require("../models/Message.model");
const AppError = require("../utils/AppError");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function submitMessage(req, res, next) {
  try {
    const { name, email, message } = req.body || {};
    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
      return next(new AppError("Name, email, and message are required.", 400));
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      return next(new AppError("Name, email, and message are required.", 400));
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return next(new AppError("Please provide a valid email address.", 400));
    }
    if (cleanName.length > 120 || cleanEmail.length > 160 || cleanMsg.length > 4000) {
      return next(new AppError("Input exceeds maximum allowed length.", 400));
    }

    const created = await Message.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMsg,
    });

    res.status(201).json({
      message: "Message received.",
      data: created,
    });
  } catch (err) {
    next(err);
  }
}

async function getMessages(req, res, next) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    res.json({ messages });
  } catch (err) {
    next(err);
  }
}

async function markMessageRead(req, res, next) {
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { $set: { read: true } },
      { new: true }
    ).lean();

    if (!updated) {
      return next(new AppError("Message not found.", 404));
    }

    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return next(new AppError("Message not found.", 404));
    }
    res.json({ message: "Message deleted." });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitMessage, getMessages, markMessageRead, deleteMessage };
