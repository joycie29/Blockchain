const jwt = require('jsonwebtoken');
const { SECRET_KEY } = require('../config/jwt');

const generateToken = (user) => {
    return jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
};

module.exports = { generateToken }; 