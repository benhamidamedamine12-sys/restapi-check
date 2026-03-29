const mongoose = require("mongoose");
require("dotenv").config();

//Etablir une connexion a MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connecté");
  } catch (error) {
    console.error("⛔ Erruer de connexion", error);
    process.exit(1);
  }
};

module.exports = connectDB;
