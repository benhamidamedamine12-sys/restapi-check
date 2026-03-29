// server.js
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/connectDB");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Connexion à MongoDB
connectDB();

// GET : retourne tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST : ajoute un nouvel utilisateur
app.post("/users", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const newUser = new User({ name, email, age });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT : modifie un utilisateur par son _id
app.put("/users/:_id", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    // Utilisation explicite de _id depuis req.params
    const updatedUser = await User.findByIdAndUpdate(
      req.params._id,
      { name, email, age },
      { new: true, runValidators: true },
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE : supprime un utilisateur par son _id
app.delete("/users/:_id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params._id);
    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res
      .status(200)
      .json({ message: "Utilisateur supprimé", user: deletedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
