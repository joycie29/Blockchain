// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken')

// const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
// // Register route
// router.post('/register', async(req, res) => {
//     const { username, password, role } = req.body;
//     const hashedPassword = await bcrypt.hash(password, 10);
//     try {
//         const newUser = await User.create({ username, password: hashedPassword, role });
//         res.status(201).json({ message: 'User registered successfully', user: newUser });
//     } catch (error) {
//         res.status(500).json({ message: 'Error registering user', error });
//     }
// });
// // Login route
// router.post('/login', async(req, res) => {
//     const { username, password } = req.body;
//     const user = await User.findOne({ where: { username } });
//     if (!user) {
//         return res.status(400).json({ message: 'Invalid username or password' });
//     }
//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//         return res.status(400).json({ message: 'Invalid username or password' });
//     }
//     const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
//     res.json({ message: 'Login successful', token });
// });
// module.exports = router;


const express = require('express');
const { register, login } = require('../controllers/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

module.exports = router; 