const express = require("express");
const cors = require("cors");
const errorHandler = require("./utils/errorHandler");


const routes = require("./routes");

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use("/uploads", express.static("uploads"));

// Routes
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Cinema API Running 🚀"
    });
});

app.use("/api", routes);

app.use(errorHandler);

module.exports = app;
