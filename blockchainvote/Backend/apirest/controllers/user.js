const Candidate = require('../models/Candidate');
const Election = require('../models/Election');
const Vote = require('../models/vote'); // Assure-toi de la casse exacte

// Récupérer toutes les élections
exports.getElections = async(req, res) => {
    try {
        const elections = await Election.findAll({
            attributes: ['id', 'title', 'status', 'startDate', 'endDate']
        });
        res.json({ success: true, message: 'List of elections', data: elections });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// Récupérer tous les candidats
exports.getCandidates = async(req, res) => {
    try {
        const candidates = await Candidate.findAll({
            include: [{
                model: Election,
                attributes: ['id', 'title', 'status']
            }]
        });
        res.json({ success: true, message: 'List of candidates', data: candidates });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// Récupérer les candidats d'une élection spécifique
exports.getCandidatesByElection = async(req, res) => {
    try {
        const candidates = await Candidate.findAll({
            where: { electionId: req.params.id },
            include: [{ model: Election, attributes: ['id', 'title', 'status'] }]
        });
        res.json({ success: true, message: 'Candidates of the election', data: candidates });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// Vérifier si l'utilisateur a déjà voté dans une élection
exports.hasVoted = async(req, res) => {
    try {
        const vote = await Vote.findOne({
            where: { userId: req.user.id, electionId: req.params.id }
        });
        res.json({ success: true, hasVoted: !!vote });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};