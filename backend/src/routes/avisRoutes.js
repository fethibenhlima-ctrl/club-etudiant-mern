const express = require('express');
const router = express.Router();
const { getAvis, createAvis, deleteAvis } = require('../controllers/avisController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', getAvis);
router.post('/', protect, createAvis);
router.delete('/:id', protect, deleteAvis);

module.exports = router;
