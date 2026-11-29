const express = require("express");

const getHome = require("../controller/home.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", authMiddleware.isAuthencticated, getHome);

module.exports = router;
