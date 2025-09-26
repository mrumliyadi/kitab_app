const StokKitab = require('../models/stokKitab');

const getAllStokKitab = async (req, res) => {
  try {
    const stokKitab = await StokKitab.getAll();
    res.json(stokKitab);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStokKitabById = async (req, res) => {
  try {
    const stokKitab = await StokKitab.getById(req.params.id);
    if (!stokKitab) {
      return res.status(404).json({ message: 'Stok kitab not found' });
    }
    res.json(stokKitab);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createStokKitab = async (req, res) => {
  try {
    const id = await StokKitab.create(req.body);
    res.status(201).json({ id, message: 'Stok kitab created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateStokKitab = async (req, res) => {
  try {
    const affectedRows = await StokKitab.update(req.params.id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Stok kitab not found' });
    }
    res.json({ message: 'Stok kitab updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteStokKitab = async (req, res) => {
  try {
    const affectedRows = await StokKitab.delete(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Stok kitab not found' });
    }
    res.json({ message: 'Stok kitab deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllStokKitab,
  getStokKitabById,
  createStokKitab,
  updateStokKitab,
  deleteStokKitab
};