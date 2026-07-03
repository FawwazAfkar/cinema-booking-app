const db = require("../config/database");

const Order = {

    async findByUser(userId) {
        const sql = `
            SELECT
                orders.id,
                orders.watch_at,
                orders.seat,
                orders.ticket,
                orders.price,
                orders.created_at,
                movies.movie_name
            FROM orders
            JOIN movies ON movies.id = orders.movie_id
            WHERE orders.user_id = ? AND orders.deleted_at IS NULL
            ORDER BY orders.id DESC
        `;
        const [rows] = await db.query(sql, [userId]);
        return rows;
    },

    async create(data) {
        const sql = `
            INSERT INTO orders
            (user_id, movie_id, watch_at, seat, ticket, price)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(sql, [
            data.user_id,
            data.movie_id,
            data.watch_at,
            data.seat,
            data.ticket,
            data.price
        ]);
        return result;
    },

    async cancel(id) {
        const [result] = await db.query(
            "UPDATE orders SET deleted_at=NOW() WHERE id=?",
            [id]
        );
        return result;
    }

};

module.exports = Order;
