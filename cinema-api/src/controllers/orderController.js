const Order = require("../models/orderModel");
const Movie = require("../models/movieModel");
const { TAX_RATE } = require("../utils/constants");

const getOrders = async (req, res) => {
    try {
        const userId = req.query.user_id;
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "user_id wajib diisi."
            });
        }
        const orders = await Order.findByUser(userId);
        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const createOrder = async (req, res) => {
    try {
        const { user_id, movie_id, watch_at, seat, ticket } = req.body;
        if (!user_id || !movie_id || !watch_at || !seat) {
            return res.status(400).json({
                success: false,
                message: "user_id, movie_id, watch_at, dan seat wajib diisi."
            });
        }

        const movie = await Movie.findById(movie_id);
        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found"
            });
        }

        // Harga akhir = harga film + pajak 10%
        const price = Number(movie.price) * (1 + TAX_RATE);

        const result = await Order.create({
            user_id,
            movie_id,
            watch_at,
            seat,
            ticket: ticket || 1,
            price
        });

        res.status(201).json({
            success: true,
            message: "Pesanan berhasil dibuat",
            insertId: result.insertId
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const cancelOrder = async (req, res) => {
    try {
        const result = await Order.cancel(req.params.id);
        res.status(200).json({
            success: true,
            message: "Pesanan dibatalkan",
            affectedRows: result.affectedRows
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = {
    getOrders,
    createOrder,
    cancelOrder
};
