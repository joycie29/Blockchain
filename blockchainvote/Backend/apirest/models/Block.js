// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// Block.associate = (models) => {
//     Block.hasMany(models.Transaction, { as: 'transactions', foreignKey: 'blockId' });
// };
// const Block = sequelize.define('Block', {
//     index: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },

//     previousHash: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },

//     timestamp: {
//         type: DataTypes.DATE,
//         defaultValue: DataTypes.NOW,
//     },
//     hash: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     validator: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     }
// }, {
//     tableName: 'blocks',
//     timestamps: false,
// });




// module.exports = Block;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Block = sequelize.define('Block', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    index: { type: DataTypes.INTEGER, allowNull: false },
    previousHash: { type: DataTypes.STRING, allowNull: false },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    hash: { type: DataTypes.STRING, allowNull: false },
    validator: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'blocks',
    timestamps: false
});

Block.associate = (models) => {
    Block.hasMany(models.Transaction, { foreignKey: 'blockId', as: 'transactions' });
};

module.exports = Block;