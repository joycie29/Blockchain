const { Sequelize } = require('sequelize');

const dbName = process.env.DB_NAME || 'votedb';
const dbUser = process.env.DB_USER || 'root';
// Treat empty string or undefined as "no password" to let MySQL show 'using password: NO'
const dbPassword = (typeof process.env.DB_PASSWORD === 'undefined' || process.env.DB_PASSWORD === '') ? undefined : process.env.DB_PASSWORD;

if (typeof dbPassword === 'undefined') {
    console.warn("DB_PASSWORD est vide ou non définie — la connexion se fera sans mot de passe (MySQL affichera 'using password: NO').");
} else {
    console.log('DB_PASSWORD est définie (masquée).');
}

const sequelize = new Sequelize(
    dbName,
    dbUser,
    dbPassword, {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        logging: false, // désactive les logs SQL
    }
);

async function connectDB() {
    try {
        await sequelize.authenticate();
        console.log('MySQL connected via Sequelize ✔️');
    } catch (error) {
        console.error('Unable to connect to the database:', error);

        // Diagnostic hints for common issues
        if (error && error.parent && error.parent.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error(`Authentication failed for user '${process.env.DB_USER || 'unknown'}'@'${process.env.DB_HOST || 'unknown'}'.`);
            console.error("Vérifiez que les variables d'environnement DB_USER/DB_PASSWORD sont correctes et que l'utilisateur existe dans MySQL.");
            console.error("Si vous utilisez Docker, essayez: 'docker-compose down -v && docker-compose up -d' pour réinitialiser l'initialisation ou créez manuellement l'utilisateur via le client MySQL (root).\nExemple SQL: CREATE USER 'appuser'@'%' IDENTIFIED BY 'apppass'; GRANT ALL PRIVILEGES ON votedb.* TO 'appuser'@'%'; FLUSH PRIVILEGES;");
        }

        // Stop startup to avoid running without DB
        process.exit(1);
    }
}

connectDB();

module.exports = sequelize;