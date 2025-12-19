// import User from "../models/user.model.js";
// import bcrypt from "bcryptjs";
// import { generateToken } from "../utils/generateToken.js";

// export const register = async(req, res) => {
//     const { name, email, password, role } = req.body;

//     const hash = await bcrypt.hash(password, 10);

//     const user = await User.create({
//         name,
//         email,
//         password: hash,
//         role
//     });

//     res.json({ message: "Compte créé", user });
// };

// export const login = async(req, res) => {
//     const { email, password } = req.body;

//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "Utilisateur inconnu" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });

//     const token = generateToken(user);

//     res.json({ message: "Connexion réussie", token, user });
// };

const bcrypt = require('bcrypt');
const User = require('../models/User');
const { generateToken } = require('../utils/generateToken');

const register = async(req, res) => {
    try {
        const { fullName, email, password, role } = req.body;

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        // Hash du mot de passe
        const hashed = await bcrypt.hash(password, 10);

        // Création de l'utilisateur
        const user = await User.create({ fullName, email, password: hashed, role: role || 'user' });

        // Génération du token
        const token = generateToken(user);

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role }
        });
    } catch (err) {
        console.error('Erreur lors de l’inscription:', err); // Log l'erreur en détail
        res.status(500).json({ message: 'Erreur interne du serveur', error: err.message });
    }
};

const login = async(req, res) => {
    try {
        // Log du corps de la requête pour débogage
        console.log('Corps de la requête:', req.body);

        const { email, password } = req.body;

        console.log('Requête de connexion reçue avec:', { email, password });

        // Vérifiez si l'email et le mot de passe sont fournis
        if (!email || !password) {
            return res.status(400).json({ message: 'Email et mot de passe sont requis.' });
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            console.log('Utilisateur non trouvé pour l\'email:', email);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            console.log('Mot de passe incorrect pour l\'utilisateur:', email);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = generateToken(user);

        res.json({ message: 'Login successful', token, user: { id: user.id, email: user.email, role: user.role } });
    } catch (err) {
        console.error('Erreur lors de la connexion:', err); // Log de l'erreur
        res.status(500).json({ message: 'Erreur interne du serveur', error: err.message });
    }
};

module.exports = { register, login };