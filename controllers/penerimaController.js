const Penerima = require('../models/penerima');

const getAllPenerima = async (req, res) => {
  try {
    const penerima = await Penerima.getAll();
    res.json(penerima);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPenerimaById = async (req, res) => {
  try {
    const penerima = await Penerima.getById(req.params.id);
    if (!penerima) {
      return res.status(404).json({ message: 'Penerima not found' });
    }
    res.json(penerima);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPenerima = async (req, res) => {
  try {
    const id = await Penerima.create(req.body);
    res.status(201).json({ id, message: 'Penerima created successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePenerima = async (req, res) => {
  try {
    const affectedRows = await Penerima.update(req.params.id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Penerima not found' });
    }
    res.json({ message: 'Penerima updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePenerima = async (req, res) => {
  try {
    const affectedRows = await Penerima.delete(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Penerima not found' });
    }
    res.json({ message: 'Penerima deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPenerimaByType = async (req, res) => {
  try {
    const penerima = await Penerima.getByType(req.params.tipe);
    res.json(penerima);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPenerima,
  getPenerimaById,
  createPenerima,
  updatePenerima,
  deletePenerima,
  getPenerimaByType
};