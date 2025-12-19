// const crypto = require('crypto');
// const Block = require('../models/Block');
// const Transaction = require('../models/Transaction');

// const { Op } = require('sequelize');

// function sha256(data) {
//     return crypto.createHash('sha256').update(data).digest('hex');
// }

// class Blockchain {
//     constructor() {
//         this.mempool = [];
//     }

//     async loadMempool() {
//         this.mempool = await Transaction.findAll({
//             where: {
//                 blockId: null
//             }
//         });
//     }
//     async getChain() {
//         return await Block.findAll({
//             include: [{ model: Transaction, as: 'transactions' }],
//             order: [
//                 ['index', 'ASC']
//             ]
//         });
//     }
//     async getLastBlock() {
//         return await Block.findOne({
//             order: [
//                 ['index', 'DESC']
//             ]
//         });
//     }
//     async addBlock(validatorId) {
//         await this.loadMempool();
//         if (this.mempool.length === 0) { return null; }
//         const lastBlock = await this.getLastBlock();
//         const newIndex = lastBlock ? lastBlock.index + 1 : 0;
//         const prevHash = lastBlock ? lastBlock.hash : '0';
//         const timestamp = new Date();
//         const blockData = {
//             index: newIndex,
//             previousHash: prevHash,
//             timestamp: timestamp,
//             validator: validatorId

//         };

//         const blockHash = sha256(JSON.stringify(blockData));
//         const newBlock = await Block.create({
//             ...blockData,
//             hash: blockHash
//         });

//         for (let tx of this.mempool) {
//             tx.blockId = newBlock.id;
//             await tx.save();
//         }
//         this.mempool = [];
//         return newBlock;
//     }


//     async isValid() {
//         const chain = await this.getChain();

//         for (let i = 1; i < chain.length; i++) {
//             const currentBlock = chain[i];
//             const previousBlock = chain[i - 1];

//             // On convertit le timestamp en string ISO pour correspondre au hash stocké
//             const blockData = {
//                 index: currentBlock.index,
//                 previousHash: currentBlock.previousHash,
//                 timestamp: new Date(currentBlock.timestamp).toISOString(),
//                 validator: currentBlock.validator
//             };

//             const recalculatedHash = sha256(JSON.stringify(blockData));

//             if (currentBlock.hash !== recalculatedHash) {
//                 return false; // Hash incorrect
//             }

//             if (currentBlock.previousHash !== previousBlock.hash) {
//                 return false; // Chaîne brisée
//             }
//         }

//         return true;
//     }



// }

// module.exports = Blockchain;

// CODE PLUS ROBUSTE AVEC GESTION DU TIMESTAMP
const crypto = require('crypto');
const Block = require('../models/Block');
const Transaction = require('../models/Transaction');

class Blockchain {
    constructor() {
        this.mempool = [];
    }

    // Fonction de hash SHA256
    static sha256(data) {
        return crypto.createHash('sha256').update(data).digest('hex');
    }

    // Charger les transactions en attente
    async loadMempool() {
        this.mempool = await Transaction.findAll({
            where: { blockId: null }
        });
    }

    // Obtenir la chaîne complète
    async getChain() {
        return await Block.findAll({
            include: [{ model: Transaction, as: 'transactions' }],
            order: [
                ['index', 'ASC']
            ]
        });
    }

    // Récupérer le dernier bloc
    async getLastBlock() {
        return await Block.findOne({
            order: [
                ['index', 'DESC']
            ]
        });
    }

    // Ajouter un nouveau bloc
    async addBlock(validatorId) {
        await this.loadMempool();

        if (this.mempool.length === 0) return null;

        const lastBlock = await this.getLastBlock();
        const newIndex = lastBlock ? lastBlock.index + 1 : 0;
        const previousHash = lastBlock ? lastBlock.hash : '0';
        const timestamp = new Date();

        const blockData = {
            index: newIndex,
            previousHash,
            timestamp: timestamp.toISOString(), // ISO string pour cohérence du hash
            validator: validatorId
        };

        // Calcul du hash
        const hash = Blockchain.sha256(JSON.stringify(blockData));

        // Création du bloc dans la DB
        const newBlock = await Block.create({...blockData, hash });

        // Associer les transactions à ce bloc
        for (const tx of this.mempool) {
            tx.blockId = newBlock.id;
            await tx.save();
        }

        // Réinitialiser le mempool
        this.mempool = [];

        return newBlock;
    }

    // Compatibilité : alias pour l'ancienne méthode minePendingTransactions
    async minePendingTransactions(validatorId) {
        return this.addBlock(validatorId);
    }

    // Valider la chaîne entière
    async isValid() {
        const chain = await this.getChain();

        for (let i = 0; i < chain.length; i++) {
            const currentBlock = chain[i];

            const blockData = {
                index: currentBlock.index,
                previousHash: currentBlock.previousHash,
                timestamp: new Date(currentBlock.timestamp).toISOString(),
                validator: currentBlock.validator
            };

            const recalculatedHash = Blockchain.sha256(JSON.stringify(blockData));

            if (currentBlock.hash !== recalculatedHash) return false;

            if (i > 0 && currentBlock.previousHash !== chain[i - 1].hash) return false;
        }

        return true;
    }

    // Ajouter une transaction manuellement au mempool
    async addTransaction(transaction) {
        this.mempool.push(transaction);
    }

    // Obtenir toutes les transactions en attente
    async getMempool() {
        await this.loadMempool();
        return this.mempool;
    }
}

module.exports = Blockchain;