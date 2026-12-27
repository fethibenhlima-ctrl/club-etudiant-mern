const express = require('express');
const router = express.Router();
const {
  getAteliers,
  createAtelier,
  updateAtelier,
  deleteAtelier
} = require('../controllers/atelierController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', getAteliers);
router.post('/', protect, adminOnly, createAtelier);
router.put('/:id', protect, adminOnly, updateAtelier);
router.delete('/:id', protect, adminOnly, deleteAtelier);

module.exports = router;
