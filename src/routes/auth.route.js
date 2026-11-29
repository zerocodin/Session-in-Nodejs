const express = require("express");

const authController = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", authMiddleware.isGuest, authController.register);
router.post("/login", authMiddleware.isGuest, authController.login);
router.post("/logout", authMiddleware.isAuthencticated, authController.logout);

module.exports = router;
