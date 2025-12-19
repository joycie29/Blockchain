// const express = require("express");
// const router = express.Router();
// const Candidate = require("../models/Candidate");
// const Election = require("../models/Election");
// const { authenticate, adminOnly } = require("../middleware/authMiddleware");

// // Ajouter un candidat (admin uniquement)
// router.post("/", authenticate, adminOnly, async(req, res) => {
//     try {
//         const { name, electionId } = req.body;

//         // Vérifier que l'élection existe
//         const election = await Election.findByPk(electionId);
//         if (!election) {
//             return res.status(404).json({ message: "Election not found" });
//         }

//         const candidate = await Candidate.create({ name, electionId });
//         res.status(201).json({ message: "Candidate added", candidate });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

// // Récupérer les candidats d'une élection
// router.get("/election/:id", authenticate, async(req, res) => {
//     try {
//         const candidates = await Candidate.findAll({
//             where: { electionId: req.params.id }
//         });
//         res.json({ success: true, candidates });
//     } catch (err) {
//         res.status(500).json({ success: false, message: err.message });
//     }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");
const Election = require("../models/Election");
const { authenticate, adminOnly } = require("../middleware/authMiddleware");

// Ajouter un candidat (admin uniquement)
router.post("/", authenticate, adminOnly, async(req, res) => {
    try {
        const { name, electionId } = req.body;

        // Vérifier que l'élection existe
        const election = await Election.findByPk(electionId);
        if (!election) {
            return res.status(404).json({ message: "Election not found" });
        }

        const candidate = await Candidate.create({ name, electionId });
        res.status(201).json({ message: "Candidate added", candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Récupérer tous les candidats
router.get("/", authenticate, async(req, res) => {
    try {
        const candidates = await Candidate.findAll();
        res.json({ success: true, candidates });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Récupérer les candidats d'une élection
router.get("/election/:id", authenticate, async(req, res) => {
    try {
        const candidates = await Candidate.findAll({
            where: { electionId: req.params.id }
        });
        res.json({ success: true, candidates });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Récupérer un candidat par ID
router.get("/:id", authenticate, async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) {
            return res.status(404).json({ message: "Candidate not found" });
        }
        res.json({ success: true, candidate });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Mettre à jour un candidat (admin uniquement)
router.put("/:id", authenticate, adminOnly, async(req, res) => {
    try {
        const { name, electionId } = req.body;

        // Vérifier que le candidat existe
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: "Candidate not found" });

        // Vérifier que l'élection existe si electionId est fourni
        if (electionId) {
            const election = await Election.findByPk(electionId);
            if (!election) return res.status(404).json({ message: "Election not found" });
            candidate.electionId = electionId;
        }

        if (name) candidate.name = name;

        await candidate.save();
        res.json({ message: "Candidate updated successfully", candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Supprimer un candidat (admin uniquement)
router.delete("/:id", authenticate, adminOnly, async(req, res) => {
    try {
        const candidate = await Candidate.findByPk(req.params.id);
        if (!candidate) return res.status(404).json({ message: "Candidate not found" });

        await candidate.destroy();
        res.json({ message: "Candidate deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;