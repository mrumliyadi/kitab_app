const express = require('express');
const router = express.Router();
const {
  getAllPenerima,
  getPenerimaById,
  createPenerima,
  updatePenerima,
  deletePenerima,
  getPenerimaByType
} = require('../controllers/penerimaController');

router.get('/', getAllPenerima);
router.get('/:id', getPenerimaById);
router.get('/type/:tipe', getPenerimaByType);
router.post('/', createPenerima);
router.put('/:id', updatePenerima);
router.delete('/:id', deletePenerima);

module.exports = router;