// const express = require("express");
// const router = express.Router();
// const Election = require("../models/Election");
// const { authenticate, adminOnly } = require("../middleware/authMiddleware");

// // CREATE election - ADMIN
// router.post("/", authenticate, adminOnly, async(req, res) => {
//     try {
//         const election = await Election.create(req.body);
//         res.status(201).json(election);
//     } catch (err) {
//         res.status(500).json({ message: "Error creating election" });
//     }
// });

// // GET all elections
// router.get("/", authenticate, async(req, res) => {
//     const elections = await Election.findAll();
//     res.json(elections);
// });

// // GET election by id
// router.get("/:id", authenticate, async(req, res) => {
//     const election = await Election.findByPk(req.params.id);
//     res.json(election);
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const electionController = require('../controllers/election');
const { authenticate, adminOnly } = require('../middleware/authMiddleware');

// Créer une élection (admin)
router.post('/', authenticate, adminOnly, electionController.createElection);

// Récupérer toutes les élections
router.get('/', authenticate, electionController.getAllElections);

// Récupérer une élection par ID
router.get('/:id', authenticate, electionController.getElection);

// Mettre à jour une élection (admin)
router.put('/:id', authenticate, adminOnly, electionController.updateElection);

// Supprimer une élection (admin)
router.delete('/:id', authenticate, adminOnly, electionController.deleteElection);

module.exports = router;