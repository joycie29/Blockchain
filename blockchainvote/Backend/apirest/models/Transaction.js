// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db')


// const Transaction = sequelize.define('Transaction', {
//     voterId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     candidateId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     blockId: {
//         type: DataTypes.INTEGER,
//         allowNull: true,
//     },
//     timestamp: {
//         type: DataTypes.DATE,
//         defaultValue: DataTypes.NOW,
//     }
// }, {
//     tableName: 'transactions',
//     timestamps: false,
// });



// module.exports = Transaction;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Transaction = sequelize.define('Transaction', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    voterId: { type: DataTypes.INTEGER, allowNull: false },
    candidateId: { type: DataTypes.INTEGER, allowNull: false },
    blockId: { type: DataTypes.INTEGER, allowNull: true },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
    tableName: 'transactions',
    timestamps: false
});

Transaction.associate = (models) => {
    Transaction.belongsTo(models.User, { foreignKey: 'voterId', as: 'voter' });
    Transaction.belongsTo(models.Candidate, { foreignKey: 'candidateId', as: 'candidate' });
    Transaction.belongsTo(models.Block, { foreignKey: 'blockId', as: 'block' });
};

module.exports = Transaction;