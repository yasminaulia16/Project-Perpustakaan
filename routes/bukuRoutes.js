const bukuController = require("../controllers/bukuController");
const express = require("express");
const router = express.Router();
const checkSession = require("../middleware/checkSession");
const uploadImage = require("../middleware/uploadImage");
const checkRole = require("../middleware/checkRole");

router.get("/", checkSession, checkRole("admin"), bukuController.getDaftarBuku);

router.get("/pengguna", checkSession, checkRole("pengguna"), bukuController.getDaftarBukuPengguna);

router.get("/tambah", checkSession, checkRole("admin"), bukuController.getTambahBuku);

router.get("/edit/:id", checkSession, checkRole("admin"), bukuController.getEditBuku);

router.post("/tambah", checkSession, checkRole("admin"), uploadImage.single("foto"), bukuController.tambahBuku);

router.post("/edit/:id", checkSession, checkRole("admin"), uploadImage.single("foto"), bukuController.editBuku);

router.get("/delete/:id", checkSession, checkRole("admin"), bukuController.deleteBuku);

module.exports = router;