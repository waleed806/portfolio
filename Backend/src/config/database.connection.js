const mongoose = require("mongoose");
const config = require('../config/config.js')

async function connectToDatabase() {
  const mongoUri = config.MONGO_URI
  if (!mongoUri) {
    throw new Error("MONGO_URI is missing. Add it to your .env file.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
}

module.exports = connectToDatabase;
