const express = require('express');
const router = express.Router();


const clientesController = require('../controllers/clientesController');

router.get('/', clientesController.obtenerClientes);
router.get('/', clientesController.obtenerClientePorId);
router.post('/', clientesController.crearCliente);

module.exports = router;