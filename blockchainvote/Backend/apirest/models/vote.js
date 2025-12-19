// import { DataTypes } from "sequelize";
// import { db } from "../config/db.js";
// import User from "./user.model.js";
// import Candidate from "./candidate.model.js";

// const Vote = db.define("Vote", {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
// });

// User.hasOne(Vote);
// Vote.belongsTo(User);

// Candidate.hasMany(Vote);
// Vote.belongsTo(Candidate);

// export default Vote;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Vote = sequelize.define('Vote', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    candidateId: { type: DataTypes.INTEGER, allowNull: false },
    electionId: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
    tableName: 'votes',
    timestamps: false
});

Vote.associate = (models) => {
    Vote.belongsTo(models.User, { foreignKey: 'userId' });
    Vote.belongsTo(models.Candidate, { foreignKey: 'candidateId' });
    Vote.belongsTo(models.Election, { foreignKey: 'electionId' });
};

module.exports = Vote;