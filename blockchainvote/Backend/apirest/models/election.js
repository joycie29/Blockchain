// import { DataTypes } from "sequelize";
// import { db } from "../config/db.js";

// const Election = db.define("Election", {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     title: { type: DataTypes.STRING, allowNull: false },
//     status: { type: DataTypes.ENUM("open", "closed"), defaultValue: "open" }
// });

// export default Election;

// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const Election = sequelize.define('Election', {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     title: { type: DataTypes.STRING, allowNull: false },
//     description: { type: DataTypes.TEXT, allowNull: true },
//     startDate: { type: DataTypes.DATE, allowNull: false },
//     endDate: { type: DataTypes.DATE, allowNull: false },
//     status: { type: DataTypes.ENUM('pending', 'ongoing', 'finished'), defaultValue: 'pending' },
// }, {
//     tableName: 'elections',
//     timestamps: false,
// });

// Election.associate = (models) => {
//     Election.hasMany(models.Candidate, { as: 'candidates', foreignKey: 'electionId' });
// };

// module.exports = Election;
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Election = sequelize.define('Election', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    startDate: { type: DataTypes.DATE, allowNull: false },
    endDate: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM('pending', 'ongoing', 'finished'), defaultValue: 'pending' },
}, {
    tableName: 'elections',
    timestamps: false
});

Election.associate = (models) => {
    Election.hasMany(models.Candidate, { foreignKey: 'electionId', as: 'candidates' });
    Election.hasMany(models.Vote, { foreignKey: 'electionId' });
};

module.exports = Election;