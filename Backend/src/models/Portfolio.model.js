const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    site: { type: mongoose.Schema.Types.Mixed, required: true },
    hero: { type: mongoose.Schema.Types.Mixed, required: true },
    about: { type: mongoose.Schema.Types.Mixed, required: true },
    skills: { type: mongoose.Schema.Types.Mixed, required: true },
    projects: { type: mongoose.Schema.Types.Mixed, required: true },
    contact: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
