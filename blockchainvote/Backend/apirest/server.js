require('dotenv').config();
const express = require('express');
const sequelize = require('./config/db');
const cors = require('cors'); // Importer CORS
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const voteRoutes = require('./routes/voteRoutes');
const blockchainRoutes = require('./routes/blockRoutes');
const candidateRoutes = require('./routes/candidateRoute');
const authRoutes = require('./routes/authRoutes');
const electionRoutes = require('./routes/electionRoute');
const adminRoutes = require('./routes/adminRoutes');

const applyAssociations = require('./models/associations');
applyAssociations();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurer CORS
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*', // Permettre toutes les origines si non défini
    credentials: true // Autoriser les cookies / informations d'authentification
}));

// Security & logging middleware
app.use(helmet());
app.use(morgan('dev'));
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

// Synchronisation DB
sequelize.sync().then(() => console.log('Database synchronized'))
    .catch(err => console.error('Error synchronizing database:', err));

// Routes
app.use('/api/votes', voteRoutes);
app.use('/api/block', blockchainRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/auth', authRoutes); // login/register
app.use('/api/elections', electionRoutes);
app.use('/api/admin', adminRoutes);

// 404
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    if (err && (err.type === 'entity.parse.failed' || err.status === 400 && err.type === 'entity.parse.failed')) {
        return res.status(400).json({ success: false, message: 'Invalid JSON body' });
    }
    res.status(err.status || 500).json({ success: false, message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));