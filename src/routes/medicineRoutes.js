const express = require('express');
const router = express.Router();
const { getMedicines, addMedicine, deleteMedicine } = require('../controllers/medicineController');
const authenticateToken = require('../middleware/authMiddleware');

// All these routes are protected by the middleware
router.get('/', authenticateToken, getMedicines);
router.post('/', authenticateToken, addMedicine);
router.delete('/:id', authenticateToken, deleteMedicine);

module.exports = router;
