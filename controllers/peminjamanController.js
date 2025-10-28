const Peminjaman = require("../models/peminjamanModel");
const Buku = require("../models/bukuModel");

const peminjamanController = {
  peminjamanBuku: async (req, res) => {
    try {
      const buku_id = req.params.id;
      const nama_buku = await Buku.findById(buku_id).select('judul');
      const peminjaman = new Peminjaman({
        user_id: req.session.user.id,
        buku_id: buku_id,
        nama_buku: nama_buku.judul,
        tgl_pinjam: new Date(),
        status: 'dipinjam',
      });

      await peminjaman.save();

      const buku = await Buku.findById(buku_id);
      buku.stok -= 1;
      await buku.save();

      res.redirect('/buku/pengguna');
    } catch (error) {
      console.error("Error adding peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  },

getDaftarPeminjaman: async (req, res) => {
    try {
        const peminjaman = await Peminjaman.find()
            .populate('user_id', 'nama')

        const formatDate = (date) => {
            return new Date(date).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
        };

        const formattedPeminjaman = peminjaman.map(p => ({
            ...p.toObject(),
            tgl_pinjam: formatDate(p.tgl_pinjam),
            tgl_kembali: p.tgl_kembali ? formatDate(p.tgl_kembali) : 'Belum dikembalikan'
        }));

        res.render('daftarPeminjaman', { peminjaman: formattedPeminjaman });
    } catch (error) {
        console.error("Error fetching peminjaman:", error);
        res.status(500).send("Internal Server Error");
    }
},

getDaftarPeminjamanPribadi: async (req, res) => {
    try {
        const userId = req.session.user.id;

        if (!userId) {
            return res.status(401).send("Unauthorized");
        }

        const peminjaman = await Peminjaman.find({ user_id: userId })
            .populate('user_id', 'nama');

        const formatDate = (date) => {
            return new Date(date).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        };

        const formattedPeminjaman = peminjaman.map((p) => ({
            ...p.toObject(),
            tgl_pinjam: formatDate(p.tgl_pinjam),
            tgl_kembali: p.tgl_kembali ? formatDate(p.tgl_kembali) : 'Belum dikembalikan'
        }));

        console.log(formattedPeminjaman);

        res.render('daftarPeminjamanPribadi', { peminjaman: formattedPeminjaman });
    } catch (error) {
        console.error("Error fetching peminjaman:", error);
        res.status(500).send("Internal Server Error");
    }
},

kembalikanBuku: async (req, res) => {
    try {
        const peminjamanId = req.params.id;
        const peminjaman = await Peminjaman.findById(peminjamanId);
        peminjaman.tgl_kembali = new Date();
        peminjaman.status = 'dikembalikan';
        await peminjaman.save();

        const buku = await Buku.findById(peminjaman.buku_id);
        if (buku) {
            buku.stok += 1;
            await buku.save();
        }

        res.redirect('/peminjaman/pribadi');
    } catch (error) {
        console.error("Error updating peminjaman:", error);
        res.status(500).send("Internal Server Error");
    }
},

};

module.exports = peminjamanController;