const PembagianKitab = require('../models/pembagianKitab');

const getAllPembagianKitab = async (req, res) => {
  try {
    const pembagianKitab = await PembagianKitab.getAll();
    res.json(pembagianKitab);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPembagianKitabById = async (req, res) => {
  try {
    const pembagianKitab = await PembagianKitab.getById(req.params.id);
    if (!pembagianKitab) {
      return res.status(404).json({ message: 'Pembagian kitab not found' });
    }
    res.json(pembagianKitab);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPembagianKitab = async (req, res) => {
  try {
    const id = await PembagianKitab.create(req.body);
    res.status(201).json({ id, message: 'Pembagian kitab created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePembagianKitab = async (req, res) => {
  try {
    const affectedRows = await PembagianKitab.update(req.params.id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Pembagian kitab not found' });
    }
    res.json({ message: 'Pembagian kitab updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePembagianKitab = async (req, res) => {
  try {
    const affectedRows = await PembagianKitab.delete(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Pembagian kitab not found' });
    }
    res.json({ message: 'Pembagian kitab deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPembagianByRecipient = async (req, res) => {
  try {
    const pembagian = await PembagianKitab.getByRecipient(req.params.penerima_id);
    res.json(pembagian);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPembagianKitab,
  getPembagianKitabById,
  createPembagianKitab,
  updatePembagianKitab,
  deletePembagianKitab,
  getPembagianByRecipient
};