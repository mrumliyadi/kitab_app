const pool = require('../config/database');

const PembagianKitab = {
  getAll: async () => {
    const [rows] = await pool.query(`
      SELECT pk.*, p.nama_santri, p.tipe_penerima 
      FROM pembagian_kitab pk 
      JOIN penerima p ON pk.penerima_id = p.id
    `);
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query(`
      SELECT pk.*, p.nama_santri, p.tipe_penerima 
      FROM pembagian_kitab pk 
      JOIN penerima p ON pk.penerima_id = p.id
      WHERE pk.id = ?
    `, [id]);
    return rows[0];
  },
  create: async (pembagian) => {
    const { penerima_id, nama_kitab, jumlah } = pembagian;
    const [result] = await pool.query(
      'INSERT INTO pembagian_kitab (penerima_id, nama_kitab, jumlah) VALUES (?, ?, ?)',
      [penerima_id, nama_kitab, jumlah]
    );
    return result.insertId;
  },
  update: async (id, pembagian) => {
    const { penerima_id, nama_kitab, jumlah } = pembagian;
    const [result] = await pool.query(
      'UPDATE pembagian_kitab SET penerima_id = ?, nama_kitab = ?, jumlah = ? WHERE id = ?',
      [penerima_id, nama_kitab, jumlah, id]
    );
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM pembagian_kitab WHERE id = ?', [id]);
    return result.affectedRows;
  },
  getByRecipient: async (penerima_id) => {
    const [rows] = await pool.query(`
      SELECT pk.*, p.nama_santri, p.tipe_penerima 
      FROM pembagian_kitab pk 
      JOIN penerima p ON pk.penerima_id = p.id
      WHERE pk.penerima_id = ?
    `, [penerima_id]);
    return rows;
  }
};

module.exports = PembagianKitab;