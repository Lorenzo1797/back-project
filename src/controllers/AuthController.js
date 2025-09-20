const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const signup = async (req, res) => {
    let { email, current_password, fullname } = req.body;
    console.log("📦 Datos recibidos:", req.body);

    // Validar campos obligatorios
    if (!email || !current_password || !fullname) {
        return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    // Convertir email a minúsculas
    email = email.toLowerCase().trim();
    fullname = fullname.trim();
    current_password = current_password.trim();

    // Validar formato de email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "El formato del email es incorrecto" });
    }

    // Validar longitud mínima de la contraseña (6 caracteres)
    if (current_password.length < 6) {
        return res.status(400).json({ message: "La contraseña debe tener al menos 6 caracteres" });
    }

    // Validar que la contraseña tenga al menos una letra y un número
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).+$/;
    if (!passwordRegex.test(current_password)) {
        return res.status(400).json({
            message: "La contraseña debe contener al menos una letra y un número"
        });
    }

    try {
        console.log("🔍 Buscando usuario con email:", email);
        const existingUser = await prisma.users.findUnique({ // 👈 USAR "users" (plural en minúscula)
            where: { email: email }
        });

        if (existingUser) {
            console.log("❌ Email ya registrado:", email);
            return res.status(409).json({ message: "El correo electrónico ya está registrado" });
        }

        console.log("✅ Email disponible. Listo para registrar usuario.");

       
        return res.status(200).json({ message: "✅ Todas las validaciones pasaron. Usuario no existe. Listo para registro." });

    } catch (error) {
        console.error("💥 Error inesperado en signup:", error);
        return res.status(500).json({ message: "Error interno del servidor" });
    }
};

const signin = async (req, res) => {
    let { email, current_password } = req.body;
    console.log("🔐 Inicio de sesión solicitado con:", req.body);

    return res.status(501).json({ message: "Función no implementada aún" });
};

module.exports = { signup, signin };