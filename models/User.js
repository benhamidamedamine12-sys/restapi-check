// models/User.js
const mongoose = require("mongoose");

/**
 * Schéma User
 * name : obligatoire (String)
 * email : obligatoire, unique
 * age : Number (optionnel)
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true, // ajoute createdAt et updatedAt automatiquement
  },
);

const User = mongoose.model("User", userSchema);
module.exports = User;
