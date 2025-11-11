// server/models/Resource.js
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String, // Thumbnail or cover
    required: true,
  },
  link: {
    type: String, // PDF, YouTube, or external resource link
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    required: true,
    enum: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  },
  subject: {
    type: String,
    required: true,
    enum: ["maths", "physics", "chemistry", "biology", "history", "geography", "english", "computer", "social", "accounting", "economics", "business", "politics", "health"],
  },
  category: {
    type: String,
    required: true,
    enum: ["Document", "Video", "Image", "Audio", "Text"],
  },
  level: {
    type: String,
    required: true,
    enum: [
      "1", "2", "3", "4", "5", "6", "7",
      "8", "9", "10", "11", "12",
    ],
  },
  subject: {
    type: String,
    required: true,
    enum: [
      "maths", "physics", "chemistry", "biology", "history",
      "geography", "english", "computer", "social",
      "accounting", "economics", "business", "politics", "health",
    ],
  },

}, { timestamps: true });

module.exports = mongoose.model("Resource", resourceSchema);
