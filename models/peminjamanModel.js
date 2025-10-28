const mongoose = require("mongoose");

const peminjamanSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  buku_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Buku",
    required: true
  },
  nama_buku: {
    type: String,
    required: true
  },
  tgl_pinjam: {
    type: Date,
    required: true
  },
  tgl_kembali: {
    type: Date
  },
  status: {
    type: String,
    enum: ['dipinjam', 'dikembalikan'],
    required: true,
    default: 'dikembalikan'
  }
});

module.exports = mongoose.model("Peminjaman", peminjamanSchema);
