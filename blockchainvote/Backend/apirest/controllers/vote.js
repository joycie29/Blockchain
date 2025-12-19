// const Transaction = require('../models/Transaction');
// const Vote = require('../models/vote');
// const User = require('../models/User');
// const Candidate = require('../models/Candidate');
// const Election = require('../models/Election');
// const Blockchain = require('../blockchain/blockchain');

// const blockchain = new Blockchain();

// exports.castVote = async(req, res) => {
//     const { candidateId, electionId } = req.body;
//     const userId = req.user.id;

//     try {
//         // Vérifie que l’élection existe
//         const election = await Election.findByPk(electionId);
//         if (!election) return res.status(404).json({ message: "Election not found" });

//         // Vérifie que le candidat appartient à l'élection
//         const candidate = await Candidate.findByPk(candidateId);
//         if (!candidate || candidate.electionId !== electionId)
//             return res.status(400).json({ message: "Candidate does not belong to this election" });

//         // Vérifie si l'utilisateur a déjà voté dans cette élection
//         const existingVote = await Vote.findOne({ where: { userId, electionId } });
//         if (existingVote)
//             return res.status(400).json({ message: "User already voted in this election" });

//         // Enregistre le vote en DB
//         const vote = await Vote.create({ userId, candidateId, electionId });

//         // Ajoute transaction blockchain au mempool
//         await Transaction.create({
//             voterId: userId,
//             candidateId,
//             blockId: null // non-miné pour l’instant
//         });

//         res.json({
//             message: "Vote submitted. Waiting for block mining.",
//             vote
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: err.message });
//     }
// };

const Transaction = require('../models/Transaction');
const Vote = require('../models/vote');
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const Election = require('../models/Election');

exports.castVote = async(req, res) => {
    const { candidateId, electionId } = req.body;
    const userId = req.user.id;

    if (!candidateId || !electionId) {
        return res.status(400).json({ success: false, message: 'candidateId and electionId are required' });
    }

    try {
        // Vérifie que l’élection existe
        const election = await Election.findByPk(electionId);
        if (!election)
            return res.status(404).json({ success: false, message: "Election not found" });

        // Vérifie que le candidat appartient à l'élection
        const candidate = await Candidate.findByPk(candidateId);
        if (!candidate || candidate.electionId !== electionId)
            return res.status(400).json({ success: false, message: "Candidate does not belong to this election" });

        // Vérifie si l'utilisateur a déjà voté dans cette élection
        const existingVote = await Vote.findOne({ where: { userId, electionId } });
        if (existingVote)
            return res.status(400).json({ success: false, message: "User already voted in this election" });

        // Enregistre le vote en DB
        const vote = await Vote.create({ userId, candidateId, electionId });

        // Ajoute transaction blockchain au mempool
        const transaction = await Transaction.create({
            voterId: userId,
            candidateId,
            blockId: null, // non-miné pour l’instant
            voteId: vote.id // lien explicite vote <-> transaction
        });

        res.status(201).json({
            success: true,
            message: "Vote submitted successfully. Waiting for block mining.",
            data: { vote, transaction }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};