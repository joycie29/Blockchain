// const express = require('express');
// const router = express.Router();
// const jwt = require('jsonwebtoken');
// const Transaction = require('../models/Transaction');
// const Blockchain = require('../blockchain/blockchain');

// const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
// const blockchain = new Blockchain();

// // Middleware d'authentification
// function auth(req, res, next) {
//     try {
//         const token = req.headers.authorization.split(' ')[1];
//         if (!token) return res.status(401).json({ message: 'No token provided' });
//         req.user = jwt.verify(token, JWT_SECRET);
//         next();
//     } catch {
//         return res.status(403).json({ message: 'Invalid token' });
//     }
// }

// // Ajouter un vote
// router.post('/', auth, async(req, res) => {
//     const { candidateId } = req.body;
//     if (!candidateId) return res.status(400).json({ message: 'Candidate ID required' });

//     try {
//         const transaction = await Transaction.create({
//             voterId: req.user.id,
//             candidateId,
//             blockId: null
//         });
//         await blockchain.loadMempool();
//         res.status(201).json({ message: 'Vote added', transaction });
//     } catch (error) {
//         res.status(500).json({ message: 'Error adding vote', error });
//     }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const VoteController = require('../controllers/vote');

// Ajouter un vote (auth)
router.post('/', authenticate, VoteController.castVote);

module.exports = router;