const express = require('express');
const router = express.Router();
const {
  getAllStokKitab,
  getStokKitabById,
  createStokKitab,
  updateStokKitab,
  deleteStokKitab
} = require('../controllers/stokKitabController');

router.get('/', getAllStokKitab);
router.get('/:id', getStokKitabById);
router.post('/', createStokKitab);
router.put('/:id', updateStokKitab);
router.delete('/:id', deleteStokKitab);

module.exports = router;