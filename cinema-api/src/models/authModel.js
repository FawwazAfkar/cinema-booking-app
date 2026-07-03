const db = require("../config/database");

class Auth {
    static async login(username, email, password) {
        // Pastikan username diisi dan bukan cuma spasi
        if (!username || username.trim() === "") {
            throw new Error("Username wajib diisi");
        }

        // Pastikan email diisi
        if (!email || email.trim() === "") {
            throw new Error("Email wajib diisi");
        }

        // Pastikan password diisi
        if (!password || password.trim() === "") {
            throw new Error("Password wajib diisi");
        }

        // validasi user
        const sql = `SELECT id, username, email, password FROM users WHERE username = ? AND email = ? AND deleted_at IS NULL`;
        const [rows] = await db.query(sql, [
            username,
            email
        ]);
        const user = rows[0];

        // User tidak ditemukan
        if (!user) {
            return null;
        }
        if (password !== user.password) {
            return null;
        }
        delete user.password;

        return user;
    }

}

module.exports = Auth;