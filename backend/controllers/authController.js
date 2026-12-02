const pool = require('../config/database');

exports.login = async (req, res) => {
    const { name, pass } = req.body || {};
    if (typeof name !== 'string' || !name.trim() || typeof pass !== 'string' || !pass) {
        return res.status(400).json({ message: 'Name and password are required' });
    }

    try {
        const query = 'SELECT name, password, admin FROM users WHERE name = $1';
        const result = await pool.query(query, [name.trim()]);
        const user = result.rows[0];

        if (!user || user.password !== pass) {
            return res.status(401).json({ message: 'Invalid name or password' });
        }

        return res.status(200).json({
            message: 'Login successful',
            admin: user.admin === true
        });
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
