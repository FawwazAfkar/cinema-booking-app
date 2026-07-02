const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Pastikan folder tujuan upload tersedia (dibuat otomatis bila belum ada)
const UPLOAD_DIR = "uploads";
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Konfigurasi penyimpanan: tentukan folder & nama file hasil upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        // Nama unik: field-timestamp-random.ext agar tidak saling menimpa
        const ext = path.extname(file.originalname);
        const uniqueName =
            file.fieldname +
            "-" +
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            ext;
        cb(null, uniqueName);
    }
});

// Filter: hanya izinkan file gambar
const fileFilter = (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/;
    const isValid =
        allowed.test(file.mimetype) &&
        allowed.test(path.extname(file.originalname).toLowerCase());

    if (isValid) {
        cb(null, true);
    } else {
        cb(new Error("Hanya file gambar (jpg, jpeg, png, webp, gif) yang diizinkan"));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024 // maksimal 2 MB
    }
});

module.exports = upload;
