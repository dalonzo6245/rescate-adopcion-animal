const express = require('express');
const router = express.Router();
const rescateController = require('../controllers/rescateController');

router.get('/', rescateController.obtenerRescates);
router.get('/:id', rescateController.obtenerRescatePorId);
router.post('/', rescateController.crearRescate);
router.put('/:id', rescateController.actualizarRescate);
router.delete('/:id', rescateController.eliminarRescate);

module.exports = router;