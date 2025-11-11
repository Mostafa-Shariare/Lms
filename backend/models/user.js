// server/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email:{
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLk_pj2Eee_Y8rJhgGrfusEV5owncPIKNEqg&s",
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin"],
  },
  level: {
    type: String,
    required: false,
    enum: [
      "1", "2", "3", "4", "5", "6", "7",
      "8", "9", "10", "11", "12",
    ],
  },
  subject: {
    type: String,
    required: false,
    enum: [
      "maths", "physics", "chemistry", "biology", "history",
      "geography", "english", "computer", "social",
      "accounting", "economics", "business", "politics", "health",
    ],
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
