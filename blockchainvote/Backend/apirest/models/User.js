// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const User = sequelize.define('User', {
//     id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         primaryKey: true,
//         autoIncrement: true,
//     },
//     username: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         unique: true
//     },
//     password: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     role: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         defaultValue: 'user'
//     }
// }, {
//     tableName: 'users',
//     timestamps: true
// });
// module.exports = User;
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// const User = sequelize.define('User', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     username: { type: DataTypes.STRING, allowNull: false, unique: true },
//     password: { type: DataTypes.STRING, allowNull: false },
//     role: { type: DataTypes.ENUM('user', 'admin'), allowNull: false, defaultValue: 'user' }
// }, {
//     tableName: 'users',
//     timestamps: true
// });

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    fullName: { type: DataTypes.STRING, allowNull: false }, // Changez username à fullName
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('user', 'admin'), allowNull: false, defaultValue: 'user' }
}, {
    tableName: 'users',
    timestamps: true
});
User.associate = (models) => {
    User.hasMany(models.Vote, { foreignKey: 'userId' });
    User.hasMany(models.Transaction, { foreignKey: 'voterId' });
};

module.exports = User;