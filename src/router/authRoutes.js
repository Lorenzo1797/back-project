const authController = require('../controllers/AuthController');
const express = require('express');
const router = express.Router();

//Crear rutas para el registro y el inicio de sesion

//htpp://localhost:3000/api/auth/signup

router.post('/signup', authController.signup);
router.post('/signin', authController.signin);

module.exports = router;