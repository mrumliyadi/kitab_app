const express = require('express');
const router = express.Router();
const {
  getAllPembagianKitab,
  getPembagianKitabById,
  createPembagianKitab,
  updatePembagianKitab,
  deletePembagianKitab,
  getPembagianByRecipient
} = require('../controllers/pembagianKitabController');

router.get('/', getAllPembagianKitab);
router.get('/:id', getPembagianKitabById);
router.get('/recipient/:penerima_id', getPembagianByRecipient);
router.post('/', createPembagianKitab);
router.put('/:id', updatePembagianKitab);
router.delete('/:id', deletePembagianKitab);

module.exports = router;