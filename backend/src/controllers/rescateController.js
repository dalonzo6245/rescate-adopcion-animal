const Rescate = require('../models/Rescate');

// GET /rescates -> Listar todos
exports.obtenerRescates = async (req, res) => {
  try {
    const rescates = await Rescate.find().sort({ createdAt: -1 });
    return res.status(200).json(rescates);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener rescates', error: error.message });
  }
};

// GET /rescates/:id -> Buscar uno por ID
exports.obtenerRescatePorId = async (req, res) => {
  try {
    const rescate = await Rescate.findById(req.params.id);
    if (!rescate) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    return res.status(200).json(rescate);
  } catch (error) {
    return res.status(400).json({ mensaje: 'ID inválido', error: error.message });
  }
};

// POST /rescates -> Crear nuevo registro
exports.crearRescate = async (req, res) => {
  try {
    const nuevoRescate = new Rescate(req.body);
    const guardado = await nuevoRescate.save();
    return res.status(201).json(guardado);
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al crear rescate', error: error.message });
  }
};

// PUT /rescates/:id -> Actualizar por ID
exports.actualizarRescate = async (req, res) => {
  try {
    const actualizado = await Rescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: devuelve el dato ya actualizado
    );
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    return res.status(200).json(actualizado);
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al actualizar rescate', error: error.message });
  }
};

// DELETE /rescates/:id -> Eliminar por ID
exports.eliminarRescate = async (req, res) => {
  try {
    const eliminado = await Rescate.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    return res.status(200).json({ mensaje: 'Rescate eliminado correctamente', id: req.params.id });
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al eliminar rescate', error: error.message });
  }
};