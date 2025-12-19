const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const userController = require('../controllers/user');

// Toutes les routes user nécessitent authentification
router.use(authenticate);

// Lister toutes les élections
router.get('/elections', userController.getElections);

// Lister tous les candidats
router.get('/candidates', userController.getCandidates);

// Lister les candidats d'une élection spécifique
router.get('/candidates/election/:id', userController.getCandidatesByElection);

// Vérifier si l'utilisateur a voté dans une élection
router.get('/elections/:id/hasVoted', userController.hasVoted);

module.exports = router;