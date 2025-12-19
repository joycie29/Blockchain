// const express = require('express');
// const router = express.Router();
// const Block = require('../models/Block');
// const Transaction = require('../models/Transaction');
// const Blockchain = require('../blockchain/blockchain');
// const jwt = require('jsonwebtoken');

// const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
// const blockchain = new Blockchain();

// // Middleware d'authentification
// function auth(req, res, next) {
//     try {
//         const authHeader = req.headers.authorization;
//         if (!authHeader || !authHeader.startsWith('Bearer ')) {
//             return res.status(401).json({ message: 'No token provided' });
//         }
//         const token = authHeader.split(' ')[1];
//         req.user = jwt.verify(token, JWT_SECRET);
//         next();
//     } catch (err) {
//         return res.status(403).json({ message: 'Invalid token' });
//     }
// }

// // Routes

// // Miner un bloc
// router.post('/mine', auth, async(req, res) => {
//     try {
//         const newBlock = await blockchain.addBlock(req.user.id);
//         res.json(newBlock);
//     } catch (error) {
//         res.status(500).json({ message: 'Error mining block', error });
//     }
// });

// // Obtenir la blockchain complète
// router.get('/chain', async(req, res) => {
//     try {
//         const chain = await blockchain.getChain();
//         res.json(chain);
//     } catch (error) {
//         res.status(500).json({ message: 'Error retrieving blockchain', error });
//     }
// });

// // Valider la blockchain
// router.get('/validate', async(req, res) => {
//     try {
//         const valid = await blockchain.isValid();
//         res.json({
//             valid,
//             msg: valid ? 'Blockchain is valid' : 'Blockchain is invalid'
//         });
//     } catch (error) {
//         res.status(500).json({ message: 'Error validating blockchain', error });
//     }
// });

// // Mempool
// router.get('/mempool', async(req, res) => {
//     try {
//         const pending = await Transaction.findAll({ where: { blockId: null } });
//         res.json(pending);
//     } catch (error) {
//         res.status(500).json({ message: 'Error retrieving mempool', error });
//     }
// });

// // Obtenir un bloc par ID
// router.get('/:id', async(req, res) => {
//     try {
//         const block = await Block.findOne({
//             where: { id: req.params.id },
//             include: [{ model: Transaction, as: 'transactions' }]
//         });
//         if (!block) return res.status(404).json({ message: 'Block not found' });
//         res.json(block);
//     } catch (error) {
//         res.status(500).json({ message: 'Error retrieving block', error });
//     }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const blockchainController = require('../controllers/block');
const { authenticate } = require('../middleware/authMiddleware');

// Miner un bloc
router.post('/mine', authenticate, blockchainController.mineBlock);
router.get('/chain', blockchainController.getChain);
router.get('/validate', blockchainController.validateChain);
router.get('/mempool', blockchainController.getMempool);
router.get('/:id', blockchainController.getBlockById);

module.exports = router;