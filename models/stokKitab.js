const pool = require('../config/database');

const StokKitab = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM stok_kitab');
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM stok_kitab WHERE id = ?', [id]);
    return rows[0];
  },
  create: async (stokKitab) => {
    const { nama_kitab, stok_awal } = stokKitab;
    const [result] = await pool.query(
      'INSERT INTO stok_kitab (nama_kitab, stok_awal) VALUES (?, ?)',
      [nama_kitab, stok_awal]
    );
    return result.insertId;
  },
  update: async (id, stokKitab) => {
    const { nama_kitab, stok_awal } = stokKitab;
    const [result] = await pool.query(
      'UPDATE stok_kitab SET nama_kitab = ?, stok_awal = ? WHERE id = ?',
      [nama_kitab, stok_awal, id]
    );
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM stok_kitab WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = StokKitab;