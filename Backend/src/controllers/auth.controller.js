const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin.model");
const config = require("../config/config");
const AppError = require("../utils/AppError");

const REFRESH_COOKIE_NAME = "refreshToken";

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function getRefreshCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: config.NODE_ENV === "production",
    path: "/api/admin",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

async function ensureSeedAdmin() {
  const count = await Admin.countDocuments();
  if (count > 0) return;
  if (!config.ADMIN_EMAIL || !config.ADMIN_PASSWORD) {
    throw new AppError(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env before first login.",
      500
    );
  }
  const email = config.ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(config.ADMIN_PASSWORD, 10);
  await Admin.create({
    name: config.ADMIN_NAME || email.split("@")[0],
    email,
    passwordHash,
  });
}

function signAccessToken(admin) {
  if (!config.JWT_SECRET) {
    throw new AppError("JWT_SECRET is not configured on the server.", 500);
  }
  return jwt.sign(
    { id: admin._id.toString(), email: admin.email, name: admin.name, type: "access" },
    config.JWT_SECRET,
    { expiresIn: config.ACCESS_TOKEN_TTL }
  );
}

function signRefreshToken(admin) {
  if (!config.JWT_REFRESH_SECRET) {
    throw new AppError("JWT_REFRESH_SECRET is not configured on the server.", 500);
  }
  return jwt.sign(
    { id: admin._id.toString(), type: "refresh" },
    config.JWT_REFRESH_SECRET,
    { expiresIn: config.REFRESH_TOKEN_TTL }
  );
}

async function issueTokenPair(admin, res) {
  const accessToken = signAccessToken(admin);
  const refreshToken = signRefreshToken(admin);

  admin.refreshTokenHash = hashToken(refreshToken);
  await admin.save();

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getRefreshCookieOptions());

  return {
    accessToken,
    token: accessToken,
    refreshToken,
    admin: { id: admin._id, name: admin.name, email: admin.email },
  };
}

async function login(req, res, next) {
  try {
    await ensureSeedAdmin();

    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
      return next(new AppError("Email and password are required.", 400));
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (!admin) {
      return next(new AppError("Invalid email or password.", 401));
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return next(new AppError("Invalid email or password.", 401));
    }

    const payload = await issueTokenPair(admin, res);
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const incoming = req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;
    if (!incoming || typeof incoming !== "string") {
      return next(new AppError("Refresh token is required.", 401));
    }

    let decoded;
    try {
      decoded = jwt.verify(incoming, config.JWT_REFRESH_SECRET);
    } catch {
      res.clearCookie(REFRESH_COOKIE_NAME, getRefreshCookieOptions());
      return next(new AppError("Invalid or expired refresh token.", 401));
    }

    if (decoded.type !== "refresh" || !decoded.id) {
      return next(new AppError("Invalid refresh token.", 401));
    }

    const admin = await Admin.findById(decoded.id);
    if (!admin || !admin.refreshTokenHash || admin.refreshTokenHash !== hashToken(incoming)) {
      if (admin) {
        admin.refreshTokenHash = null;
        await admin.save();
      }
      res.clearCookie(REFRESH_COOKIE_NAME, getRefreshCookieOptions());
      return next(new AppError("Refresh token has been revoked.", 401));
    }

    const payload = await issueTokenPair(admin, res);
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function logout(req, res, next) {
  try {
    const incoming = req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;
    if (incoming && typeof incoming === "string") {
      await Admin.updateOne(
        { refreshTokenHash: hashToken(incoming) },
        { $set: { refreshTokenHash: null } }
      );
    }
    res.clearCookie(REFRESH_COOKIE_NAME, getRefreshCookieOptions());
    res.json({ message: "Logged out successfully." });
  } catch (err) {
    next(err);
  }
}

async function profile(req, res, next) {
  try {
    const admin = await Admin.findById(req.admin.id).select("_id name email createdAt");
    if (!admin) {
      return next(new AppError("Admin account not found.", 404));
    }
    res.json({ admin });
  } catch (err) {
    next(err);
  }
}

async function updatePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      !currentPassword ||
      newPassword.length < 6
    ) {
      return next(
        new AppError("Current password and a new password (min 6 chars) are required.", 400)
      );
    }

    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return next(new AppError("Admin account not found.", 404));
    }

    const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!valid) {
      return next(new AppError("Current password is incorrect.", 401));
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    admin.refreshTokenHash = null;
    await admin.save();
    res.clearCookie(REFRESH_COOKIE_NAME, getRefreshCookieOptions());

    res.json({ message: "Password updated. Please sign in again." });
  } catch (err) {
    next(err);
  }
}

module.exports = { login, refresh, logout, profile, updatePassword };
