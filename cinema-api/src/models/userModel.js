const db = require("../config/database");
const bcrypt = require("bcryptjs");

// Jumlah putaran hashing bcrypt (semakin besar semakin aman tapi lebih lambat)
const SALT_ROUNDS = 10;

const User = {

    async findAll() {

        const [rows] = await db.query(
            "SELECT id, username, email, created_at, updated_at FROM users WHERE deleted_at IS NULL ORDER BY id DESC"
        );

        return rows;

    },

    async findById(id) {

        const [rows] = await db.query(
            "SELECT id, username, email, created_at, updated_at FROM users WHERE id=? AND deleted_at IS NULL",
            [id]
        );

        return rows[0];

    },

    async create(data) {

        // Hash password sebelum disimpan ke database (jangan simpan plaintext)
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

        const sql = `
            INSERT INTO users
            (username,email,password)
            VALUES(?,?,?)
        `;

        const [result] = await db.query(sql, [
            data.username,
            data.email,
            hashedPassword
        ]);

        return result;

    },

    async update(id,data){

        // Jika password ikut dikirim, hash dulu; jika tidak, biarkan hash lama
        // agar password tidak ter-reset menjadi kosong saat update biasa.
        const hashedPassword = data.password
            ? await bcrypt.hash(data.password, SALT_ROUNDS)
            : null;

        const sql=`
            UPDATE users
            SET
                username=?,
                email=?,
                password=COALESCE(?, password),
                updated_at=NOW()
            WHERE id=?
        `;

        const [result]=await db.query(sql,[
            data.username,
            data.email,
            hashedPassword,
            id
        ]);

        return result;

    },

    async delete(id){

        const [result]=await db.query(
            "UPDATE users SET deleted_at=NOW() WHERE id=?",
            [id]
        );

        return result;

    }

};

module.exports = User;