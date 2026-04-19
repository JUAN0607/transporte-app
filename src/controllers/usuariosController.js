const db = require('../db');

const getUsuarios = (req, res) => {
  db.query('SELECT * FROM usuario', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getUsuarioById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM usuario WHERE id_usuario = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json(results[0]);
  });
};

const createUsuario = (req, res) => {
  const { nombre, correo, telefono, contrasena } = req.body;
  db.query(
    'INSERT INTO usuario (nombre, correo, telefono, contrasena) VALUES (?, ?, ?, ?)',
    [nombre, correo, telefono, contrasena],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: 'Usuario creado', id: results.insertId });
    }
  );
};

const updateUsuario = (req, res) => {
  const { id } = req.params;
  const { nombre, correo, telefono } = req.body;
  db.query(
    'UPDATE usuario SET nombre = ?, correo = ?, telefono = ? WHERE id_usuario = ?',
    [nombre, correo, telefono, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: 'Usuario actualizado' });
    }
  );
};

const deleteUsuario = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM usuario WHERE id_usuario = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: 'Usuario eliminado' });
  });
};

module.exports = { getUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario };