const User = require("../models/userModel");
const bcrypt = require("bcrypt");

const authController = {
  getRegister: (req, res) => {
    res.render("register");
  },

  getLogin: (req, res) => {
    res.render("login");
  },

  register: async (req, res) => {
    try {
      const { nama, alamat, telepon, username, password } = req.body;

      // Cek username sudah ada atau belum
      const existingUser = await User.findOne({ "akun.username": username });
      if (existingUser) {
        return res.status(400).send("Username sudah digunakan");
      }

      // Cek nomor telepon sudah ada atau belum
      const existingTelepon = await User.findOne({ telepon: telepon });
      if (existingTelepon) {
        return res.status(400).send("Nomor telepon sudah digunakan");
      }

      // Enkripsi password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Buat user baru
      const newUser = new User({
        nama,
        alamat,
        telepon,
        akun: {
          username,
          password: hashedPassword,
          role: "admin",
        },
      });

      await newUser.save();
      res.redirect("/auth/login");
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat registrasi");
    }
  },

  logout: (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Gagal logout");
        }
        res.redirect("/auth/login");
    });
},

  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      // Cek user
      const user = await User.findOne({ "akun.username": username });
      if (!user) {
        return res.status(400).send("Username atau password salah");
      }

      // Cek password
      const validPassword = await bcrypt.compare(password, user.akun.password);
      if (!validPassword) {
        return res.status(400).send("Username atau password salah");
      }

      // Simpan session user
      req.session.user = {
        id: user._id,
        username: user.akun.username,
        role: user.akun.role,
      };

      // Arahkan sesuai role
      if (user.akun.role === "admin") {
        res.redirect("/buku");
      } else {
        res.redirect("/buku/pengguna");
      }
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat login");
    }
  },
};



// penting! export biar bisa dipanggil di routes
module.exports = authController;
