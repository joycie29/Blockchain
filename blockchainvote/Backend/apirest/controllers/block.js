const Blockchain = require('../blockchain/blockchain');
const Transaction = require('../models/Transaction');
const Block = require('../models/Block');

const blockchain = new Blockchain();

exports.mineBlock = async(req, res) => {
    try {
        const newBlock = await blockchain.minePendingTransactions(req.user.id);

        if (!newBlock) {
            return res.status(400).json({ message: 'No pending transactions to mine' });
        }

        res.json({ message: 'Block mined', block: newBlock });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getChain = async(req, res) => {
    const chain = await Block.findAll({
        include: [{ model: Transaction, as: 'transactions' }]
    });

    res.json(chain);
};

exports.validateChain = async(req, res) => {
    const valid = await blockchain.isValid();
    res.json({ valid });
};

exports.getMempool = async(req, res) => {
    const pending = await Transaction.findAll({ where: { blockId: null } });
    res.json(pending);
};

exports.getBlockById = async(req, res) => {
    const block = await Block.findOne({
        where: { id: req.params.id },
        include: [{ model: Transaction, as: 'transactions' }]
    });

    if (!block) return res.status(404).json({ message: "Block not found" });

    res.json(block);
};