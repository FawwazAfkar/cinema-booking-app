const express = require("express");
const cors = require("cors");
const errorHandler = require("./utils/errorHandler");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const routes = require("./routes");

const app = express();

// ===== Middleware global (dijalankan SEBELUM routes) =====
app.use(cors());

// Parser body: JSON dan form-urlencoded harus ada sebelum routes
// agar req.body terisi saat controller membacanya.
app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

// Menyajikan file statis hasil upload di http://localhost:3000/uploads/<file>
app.use("/uploads", express.static("uploads"));

// ===== Routes =====
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Cinema API Running 🚀"
    });
});

app.use("/api", routes);

app.use(
    "/api/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// ===== Error handler (harus PALING AKHIR, setelah semua routes) =====
// Middleware ber-parameter 4 (err, req, res, next) hanya tereksekusi
// jika ada error yang dilempar dari middleware/route di atasnya.
app.use(errorHandler);

module.exports = app;
