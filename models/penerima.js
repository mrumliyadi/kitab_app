const pool = require('../config/database');

const Penerima = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM penerima');
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM penerima WHERE id = ?', [id]);
    return rows[0];
  },
  create: async (penerima) => {
    const { nama_santri, tipe_penerima, kelas, jurusan } = penerima;
    const [result] = await pool.query(
      'INSERT INTO penerima (nama_santri, tipe_penerima, kelas, jurusan) VALUES (?, ?, ?, ?)',
      [nama_santri, tipe_penerima, kelas, jurusan]
    );
    return result.insertId;
  },
  update: async (id, penerima) => {
    const { nama_santri, tipe_penerima, kelas, jurusan } = penerima;
    const [result] = await pool.query(
      'UPDATE penerima SET nama_santri = ?, tipe_penerima = ?, kelas = ?, jurusan = ? WHERE id = ?',
      [nama_santri, tipe_penerima, kelas, jurusan, id]
    );
    return result.affectedRows;
  },
  delete: async (id) => {
    const [result] = await pool.query('DELETE FROM penerima WHERE id = ?', [id]);
    return result.affectedRows;
  },
  getByType: async (tipe) => {
    const [rows] = await pool.query('SELECT * FROM penerima WHERE tipe_penerima = ?', [tipe]);
    return rows;
  }
};

module.exports = Penerima;