const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/evenementController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', ctrl.getAllEvenements);
router.get('/mes-evenements', protect, ctrl.getMesEvenements);
router.get('/:id', ctrl.getEvenementById);

router.post('/', protect, adminOnly, ctrl.createEvenement);
router.put('/:id', protect, adminOnly, ctrl.updateEvenement);
router.delete('/:id', protect, adminOnly, ctrl.deleteEvenement);

router.post('/:id/inscription', protect, ctrl.inscrire);
router.delete('/:id/inscription', protect, ctrl.desinscrire);

module.exports = router;
