// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { authenticate, adminOnly } = require('../middleware/authMiddleware');
const adminController = require('../controllers/admin');

// Dashboard
router.get('/dashboard', authenticate, adminOnly, adminController.dashboard);

// Utilisateurs
router.get('/users', authenticate, adminOnly, adminController.getAllUsers);
router.put('/users/:id/role', authenticate, adminOnly, adminController.updateUserRole);
router.delete('/users/:id', authenticate, adminOnly, adminController.deleteUser);

// Elections
router.post('/elections', authenticate, adminOnly, adminController.createElection);
router.put('/elections/:id', authenticate, adminOnly, adminController.updateElection);
router.delete('/elections/:id', authenticate, adminOnly, adminController.deleteElection);

// Candidats
router.post('/candidates', authenticate, adminOnly, adminController.createCandidate);
router.put('/candidates/:id', authenticate, adminOnly, adminController.updateCandidate);
router.delete('/candidates/:id', authenticate, adminOnly, adminController.deleteCandidate);

// Gestion des votes — lecture seule
router.get('/votes', adminController.getVotes);

module.exports = router;