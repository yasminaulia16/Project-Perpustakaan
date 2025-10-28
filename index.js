const express = require("express");
const app = express();
const connectDB = require("./config/db");
const path = require("path");
const session = require("express-session");

require("dotenv").config();
const port = process.env.PORT;

const authRoutes = require("./routes/authRoutes");
const bukuRoutes = require("./routes/bukuRoutes"); // New line for bukuRoutes
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const generateLaporanRoutes = require("./routes/generateLaporanRoutes");

connectDB();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret: "secret-key", // Ubah menjadi secret key yang aman
        resave: false, // Hindari menyimpan ulang session jika tidak berubah
        saveUninitialized: false, // Tidak menyimpan session kosong
        cookie: {
            secure: false, // Ubah ke true jika menggunakan HTTPS
            maxAge: 1000 * 60 * 60 // 1 jam
        }
    })
);
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});
app.use("/auth", authRoutes);
app.use("/buku", bukuRoutes); // New line for bukuRoutes usage
app.use("/peminjaman", peminjamanRoutes);
app.use("/generate", generateLaporanRoutes);

app.get("/", (req, res) => {
    res.redirect("/auth/login");
});
app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});