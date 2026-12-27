const express = require('express');
const router = express.Router();
const {
  getMyCarte,
  createCarte,
  updateMyCarte,
  getAllCartes
} = require('../controllers/carteController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/me', protect, getMyCarte);
router.put('/me', protect, updateMyCarte);
router.post('/', protect, createCarte);
router.get('/', protect, adminOnly, getAllCartes);

module.exports = router;
