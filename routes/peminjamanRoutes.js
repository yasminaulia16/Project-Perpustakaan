const peminjamanController = require("../controllers/peminjamanController");
const express = require("express");
const router = express.Router();
const checkSession = require("../middleware/checkSession");
const checkRole = require("../middleware/checkRole");

router.get("/pinjam/:id", checkSession, checkRole("pengguna"), peminjamanController.peminjamanBuku);

router.get("/", checkSession, checkRole("admin"), peminjamanController.getDaftarPeminjaman);

router.get("/pribadi", checkSession, checkRole("pengguna"), peminjamanController.getDaftarPeminjamanPribadi);

router.get("/kembalikan/:id", checkSession, checkRole("pengguna"), peminjamanController.kembalikanBuku);

module.exports = router;