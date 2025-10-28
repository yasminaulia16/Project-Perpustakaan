const pdf = require("pdf-creator-node");
const fs = require("fs");
const path = require("path");
const Peminjaman = require("../models/peminjamanModel");

const generateLaporanController = {
  getDaftarPeminjamanPDF: async (req, res) => {
    try {
      const peminjaman = await Peminjaman.find()
        .populate("user_id", "nama");

      const formatDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      };

      const formattedPeminjaman = peminjaman.map((p, index) => ({
        ...p.toObject(),
        index: index + 1,
        tgl_pinjam: formatDate(p.tgl_pinjam),
        tgl_kembali: p.tgl_kembali ? formatDate(p.tgl_kembali) : "Belum dikembalikan",
      }));

      const html = fs.readFileSync(path.join(__dirname, "../template/templatePeminjamanPDF.html"), "utf8");

      const document = {
        html: html,
        data: {
          peminjaman: formattedPeminjaman,
        },
        path: "./output/daftar_peminjaman.pdf",
      };

      await pdf.create(document, {});

      res.download("./output/daftar_peminjaman.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).send("Gagal membuat PDF");
    }
  },
};

module.exports = generateLaporanController;