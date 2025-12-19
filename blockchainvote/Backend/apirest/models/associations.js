// const User = require('./User');
// const Candidate = require('./Candidate');
// const Block = require('./Block');
// const Transaction = require('./Transaction');

// function applyAssociations() {
//     // Transaction -> User, Candidate, Block
//     Transaction.belongsTo(User, { foreignKey: 'voterId', as: 'voter' });
//     Transaction.belongsTo(Candidate, { foreignKey: 'candidateId', as: 'candidate' });
//     Transaction.belongsTo(Block, { foreignKey: 'blockId', as: 'block' });

//     // Block, User, Candidate -> Transaction
//     Block.hasMany(Transaction, { foreignKey: 'blockId', as: 'transactions' });
//     User.hasMany(Transaction, { foreignKey: 'voterId' });
//     Candidate.hasMany(Transaction, { foreignKey: 'candidateId' });
// }

// module.exports = applyAssociations;
const User = require('./User');
const Candidate = require('./Candidate');
const Election = require('./Election');
const Vote = require('./vote');
const Block = require('./Block');
const Transaction = require('./Transaction');

function applyAssociations() {
    User.associate({ Vote, Transaction });
    Candidate.associate({ Vote, Transaction, Election });
    Election.associate({ Candidate, Vote });
    Vote.associate({ User, Candidate, Election });
    Block.associate({ Transaction });
    Transaction.associate({ User, Candidate, Block });
}

module.exports = applyAssociations;