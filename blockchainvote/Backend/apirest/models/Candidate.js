// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const Candidate = sequelize.define('Candidate', {
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     description: {
//         type: DataTypes.STRING,
//     }
// }, {
//     tableName: 'candidates',
//     timestamps: false,
// });


// module.exports = Candidate;

// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const Candidate = sequelize.define('Candidate', {
//     id: {
//         type: DataTypes.INTEGER,
//         primaryKey: true,
//         autoIncrement: true,
//     },
//     name: { type: DataTypes.STRING, allowNull: false },
//     electionId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     }
// }, {
//     tableName: 'candidates',
//     timestamps: false,
// });

// Candidate.associate = (models) => {
//     Candidate.hasMany(models.Transaction, { as: 'votes', foreignKey: 'candidateId' });
// };

// module.exports = Candidate;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Candidate = sequelize.define('Candidate', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    electionId: { type: DataTypes.INTEGER, allowNull: false }
}, {
    tableName: 'candidates',
    timestamps: false
});

Candidate.associate = (models) => {
    Candidate.belongsTo(models.Election, { foreignKey: 'electionId' });
    Candidate.hasMany(models.Vote, { foreignKey: 'candidateId' });
    Candidate.hasMany(models.Transaction, { foreignKey: 'candidateId', as: 'transactions' });
};

module.exports = Candidate;