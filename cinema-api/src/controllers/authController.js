const Auth = require("../models/authModel");

const login = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Username, email, dan password wajib diisi."
            });
        }
        const user = await Auth.login(username, email, password);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Username atau email tidak sesuai."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Login berhasil.",
            data: user
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }

};

module.exports = {
    login
};