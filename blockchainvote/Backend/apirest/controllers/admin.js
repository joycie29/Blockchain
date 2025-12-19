const User = require('../models/User');
const Vote = require('../models/vote'); // vérifie la casse exacte
const Election = require('../models/Election');
const Candidate = require('../models/Candidate');
const bcrypt = require('bcrypt');

// ========================
// Tableau de bord
// ========================
exports.dashboard = async(req, res) => {
    try {
        const [userCount, voteCount, electionCount, candidateCount] = await Promise.all([
            User.count(),
            Vote.count(),
            Election.count(),
            Candidate.count()
        ]);

        res.json({
            success: true,
            message: 'Admin dashboard statistics',
            data: {
                users: userCount,
                votes: voteCount,
                elections: electionCount,
                candidates: candidateCount
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ========================
// Gérer les utilisateurs
// ========================
exports.getAllUsers = async(req, res) => {
    try {
        const users = await User.findAll({ attributes: ['id', 'username', 'role'] });
        res.json({ success: true, data: users });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.updateUserRole = async(req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.role = role;
        await user.save();

        res.json({ success: true, message: 'User role updated', data: user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.deleteUser = async(req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        await user.destroy();
        res.json({ success: true, message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ========================
// Gérer les élections
// ========================
exports.createElection = async(req, res) => {
    try {
        const election = await Election.create(req.body);
        res.status(201).json({ success: true, data: election });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.updateElection = async(req, res) => {
    try {
        const election = await Election.findByPk(req.params.id);
        if (!election) return res.status(404).json({ message: 'Election not found' });

        await election.update(req.body);
        res.json({ success: true, message: 'Election updated', data: election });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.deleteElection = async(req, res) => {
    try {
        const election = await Election.findByPk(req.params.id);
        if (!election) return res.status(404).json({ message: 'Election not found' });

        await election.destroy();
        res.json({ success: true, message: 'Election deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ========================
// Gérer les candidats
// ========================
exports.createCandidate = async(req, res) => {
    try {
        const { electionId, name } = req.body;

        const election = await Election.findByPk(electionId);
        if (!election) return res.status(404).json({ message: 'Election not found' });

        const candidate = await Candidate.create({ name, electionId });
        res.status(201).json({ success: true, data: candidate });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.updateCandidate = async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

        await candidate.update(req.body);
        res.json({ success: true, message: 'Candidate updated', data: candidate });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.deleteCandidate = async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

        await candidate.destroy();
        res.json({ success: true, message: 'Candidate deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
// 🟢 Gestion des votes — uniquement lecture
exports.getVotes = async(req, res) => {
    try {
        const votes = await Vote.findAll({ include: [{ model: User }, { model: Candidate }] });
        res.json({ success: true, data: votes });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};