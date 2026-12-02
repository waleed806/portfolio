const Portfolio = require("../models/Portfolio.model");
const DEFAULT_PORTFOLIO = require("../data/defaultPortfolio");
const AppError = require("../utils/AppError");

const SECTIONS = ["site", "hero", "about", "skills", "projects", "contact"];
let cachedPortfolio = null;

function pickSections(doc) {
  const out = {};
  for (const key of SECTIONS) {
    out[key] = doc[key] ?? DEFAULT_PORTFOLIO[key];
  }
  return out;
}

async function getPortfolio(req, res, next) {
  try {
    if (cachedPortfolio) {
      return res.json(cachedPortfolio);
    }
    let doc = await Portfolio.findOne({ key: "main" }).lean();
    if (!doc) {
      doc = await Portfolio.create({ key: "main", ...DEFAULT_PORTFOLIO });
    }
    cachedPortfolio = pickSections(doc);
    res.json(cachedPortfolio);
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

    cachedPortfolio = pickSections(updated);
    res.json(cachedPortfolio);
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

    cachedPortfolio = pickSections(resetDoc);
    res.json(cachedPortfolio);
  } catch (err) {
    next(err);
  }
}

module.exports = { getPortfolio, updatePortfolio, resetPortfolio };
