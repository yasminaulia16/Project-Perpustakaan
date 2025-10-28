const generateLaporanController = require("../controllers/generateLaporanController");
const express = require("express");
const router = express.Router();
const checkSession = require("../middleware/checkSession");
const checkRole = require("../middleware/checkRole");

router.get("/pdf", checkSession, checkRole("admin"), generateLaporanController.getDaftarPeminjamanPDF);

module.exports = router;