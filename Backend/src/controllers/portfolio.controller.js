const Portfolio = require("../models/Portfolio.model");
const DEFAULT_PORTFOLIO = require("../data/defaultPortfolio");
const AppError = require("../utils/AppError");

const SECTIONS = ["site", "hero", "about", "skills", "projects", "contact"];

function pickSections(doc) {
  const out = {};
  for (const key of SECTIONS) {
    out[key] = doc[key] ?? DEFAULT_PORTFOLIO[key];
  }
  return out;
}

async function getPortfolio(req, res, next) {
  try {
    let doc = await Portfolio.findOne({ key: "main" }).lean();
    if (!doc) {
      doc = await Portfolio.create({ key: "main", ...DEFAULT_PORTFOLIO });
    }
    res.json(pickSections(doc));
  } catch (err) {
    next(err);
  }
}

async function updatePortfolio(req, res, next) {
  try {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return next(new AppError("Invalid portfolio payload.", 400));
    }

    const existing = await Portfolio.findOne({ key: "main" }).lean();
    const base = existing ? pickSections(existing) : structuredClone(DEFAULT_PORTFOLIO);

    const nextData = { ...base };
    for (const key of SECTIONS) {
      if (body[key] && typeof body[key] === "object") {
        nextData[key] = body[key];
      }
    }

    const updated = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...nextData } },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    res.json(pickSections(updated));
  } catch (err) {
    next(err);
  }
}

async function resetPortfolio(req, res, next) {
  try {
    const resetDoc = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...DEFAULT_PORTFOLIO } },
      { new: true, upsert: true }
    ).lean();

    res.json(pickSections(resetDoc));
  } catch (err) {
    next(err);
  }
}

module.exports = { getPortfolio, updatePortfolio, resetPortfolio };
