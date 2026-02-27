// جيب express
const express = require("express");

// router = express Router - كيدير les routes séparées
const router = express.Router();

// جيب les fonctions من userController
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const { handleInputError } = require("../middleware/errorHandler");

// ============================================
// ROUTES USERS
// ============================================

// GET /users - رجع tous les users
router.get("/", getAllUsers);

// GET /users/:id - رجع user واحد
// :id = paramètre dynamic لي كيتبدل f kul requête
router.get("/:id", getUserById);

// POST /users - créer user جديد
router.post("/", handleInputError, createUser);

// PUT /users/:id - modifier user
router.put("/:id", updateUser);

// DELETE /users/:id - حيد user
router.delete("/:id", deleteUser);

// export باش server.js يقدر يستعملو
module.exports = router;
