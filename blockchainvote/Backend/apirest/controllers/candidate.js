const Candidate = require('../models/Candidate');
const Election = require('../models/Election');

// Créer un candidat
exports.createCandidate = async(req, res) => {
    try {
        const { name, electionId } = req.body;

        if (!electionId) return res.status(400).json({ message: 'electionId is required' });
        if (isNaN(Number(electionId))) return res.status(400).json({ message: 'electionId must be a number' });

        // Vérifier que l'élection existe
        const election = await Election.findByPk(electionId);
        if (!election) return res.status(404).json({ message: 'Election not found' });

        const candidate = await Candidate.create({ name, electionId });
        res.status(201).json({ message: 'Candidate created successfully', candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Récupérer tous les candidats
exports.getAllCandidates = async(req, res) => {
    try {
        const candidates = await Candidate.findAll({ include: [{ model: Election }] });
        res.json({ message: 'All candidates', candidates });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Récupérer un candidat par ID
exports.getCandidateById = async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id, { include: [{ model: Election }] });
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

        res.json({ message: 'Candidate found', candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Mettre à jour un candidat
exports.updateCandidate = async(req, res) => {
    try {
        const { name, electionId } = req.body;

        // Vérifier que le candidat existe
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

        // Vérifier que l'élection existe si electionId est fourni
        if (electionId) {
            const election = await Election.findByPk(electionId);
            if (!election) return res.status(404).json({ message: 'Election not found' });
            candidate.electionId = electionId;
        }

        if (name) candidate.name = name;

        await candidate.save();
        res.json({ message: 'Candidate updated successfully', candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Supprimer un candidat
exports.deleteCandidate = async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

        await candidate.destroy();
        res.json({ message: 'Candidate deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};