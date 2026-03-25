const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'users.json');

// ============== CONFIGURACIÓN DE EMAIL Y SMS ==============

// Configurar transporte de email (Gmail)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_PASSWORD
    }
});

// Función para generar código aleatorio de 6 dígitos
function generateVerificationCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Función para enviar email
async function sendEmail(to, subject, htmlContent) {
    try {
        const mailOptions = {
            from: process.env.GMAIL_EMAIL,
            to: to,
            subject: subject,
            html: htmlContent
        };

        await transporter.sendMail(mailOptions);
        console.log(`✓ Email enviado a: ${to}`);
        return true;
    } catch (error) {
        console.error('Error enviando email:', error);
        return false;
    }
}

// Almacenar códigos temporales (en producción usar Redis)
const verificationCodes = {};
const twoFactorCodes = {};

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Función para leer la base de datos
function readDatabase() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const data = fs.readFileSync(DB_FILE, 'utf-8');
            return JSON.parse(data);
        }
        return {};
    } catch (error) {
        console.error('Error leyendo base de datos:', error);
        return {};
    }
}

// Función para guardar la base de datos
function saveDatabase(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error guardando base de datos:', error);
        return false;
    }
}

// ============== RUTAS ==============

// POST /api/register - Registrar nuevo usuario
app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;

    // Validaciones
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Faltan datos requeridos' });
    }

    if (password.length < 6) {
        return res.status(400).json({ success: false, message: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const users = readDatabase();

    if (users[email]) {
        return res.status(400).json({ success: false, message: 'Este email ya está registrado' });
    }

    // Crear nuevo usuario
    users[email] = {
        name,
        password, // En producción, aquí deberías hashear la contraseña con bcrypt
        createdAt: new Date().toISOString()
    };

    if (saveDatabase(users)) {
        console.log(`✓ Nuevo usuario registrado: ${email}`);
        res.json({ success: true, message: 'Usuario registrado exitosamente' });
    } else {
        res.status(500).json({ success: false, message: 'Error al guardar el usuario' });
    }
});

// POST /api/login - Iniciar sesión
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email y contraseña requeridos' });
    }

    const users = readDatabase();

    if (users[email] && users[email].password === password) {
        console.log(`✓ Login exitoso: ${email}`);
        res.json({
            success: true,
            user: {
                email,
                name: users[email].name
            }
        });
    } else {
        res.status(401).json({ success: false, message: 'Email o contraseña incorrectos' });
    }
});

// POST /api/forgot-password - Cambiar contraseña
app.post('/api/forgot-password', (req, res) => {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({ success: false, message: 'Email y nueva contraseña requeridos' });
    }

    if (newPassword.length < 6) {
        return res.status(400).json({ success: false, message: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const users = readDatabase();

    if (!users[email]) {
        return res.status(400).json({ success: false, message: 'Este email no está registrado' });
    }

    // Actualizar contraseña
    users[email].password = newPassword;
    users[email].lastPasswordChange = new Date().toISOString();

    if (saveDatabase(users)) {
        console.log(`✓ Contraseña actualizada: ${email}`);
        res.json({ success: true, message: 'Contraseña actualizada exitosamente' });
    } else {
        res.status(500).json({ success: false, message: 'Error al actualizar la contraseña' });
    }
});

// ============== RECUPERACIÓN CON CÓDIGO ==============

// POST /api/send-recovery-code - Enviar código de recuperación por email
app.post('/api/send-recovery-code', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ success: false, message: 'Email requerido' });
    }

    const users = readDatabase();

    if (!users[email]) {
        return res.status(400).json({ success: false, message: 'Este email no está registrado' });
    }

    // Generar código
    const code = generateVerificationCode();
    verificationCodes[email] = {
        code,
        expiresAt: Date.now() + 15 * 60 * 1000 // Expira en 15 minutos
    };

    // Enviar email
    const htmlContent = `
        <h2>Recuperación de Contraseña</h2>
        <p>Hola ${users[email].name},</p>
        <p>Tu código de verificación es:</p>
        <h3 style="color: #6366f1;">${code}</h3>
        <p>Este código expira en 15 minutos.</p>
        <p>Si no solicitaste este código, ignora este email.</p>
        <hr>
        <p style="font-size: 12px; color: #666;">© 2026 Desarrollado por Nahuel Fernández</p>
    `;

    const emailSent = await sendEmail(email, '🔐 Código de Recuperación de Contraseña', htmlContent);

    if (emailSent) {
        console.log(`✓ Código enviado a: ${email}`);
        res.json({ success: true, message: 'Código enviado al email' });
    } else {
        res.status(500).json({ success: false, message: 'Error al enviar el email' });
    }
});

// POST /api/verify-recovery-code - Verificar código y cambiar contraseña
app.post('/api/verify-recovery-code', (req, res) => {
    const { email, code, newPassword } = req.body;

    if (!email || !code || !newPassword) {
        return res.status(400).json({ success: false, message: 'Datos incompletos' });
    }

    const storedCode = verificationCodes[email];

    if (!storedCode) {
        return res.status(400).json({ success: false, message: 'No hay código válido para este email' });
    }

    if (storedCode.expiresAt < Date.now()) {
        delete verificationCodes[email];
        return res.status(400).json({ success: false, message: 'El código ha expirado' });
    }

    if (storedCode.code !== code) {
        return res.status(400).json({ success: false, message: 'Código incorrecto' });
    }

    // Código válido, cambiar contraseña
    const users = readDatabase();
    users[email].password = newPassword;
    users[email].lastPasswordChange = new Date().toISOString();

    if (saveDatabase(users)) {
        delete verificationCodes[email];
        console.log(`✓ Contraseña recuperada: ${email}`);
        res.json({ success: true, message: 'Contraseña actualizada exitosamente' });
    } else {
        res.status(500).json({ success: false, message: 'Error al actualizar la contraseña' });
    }
});

// ============== AUTENTICACIÓN DE DOS FACTORES (2FA) ==============

// POST /api/add-phone - Agregar número de teléfono para 2FA
app.post('/api/add-phone', async (req, res) => {
    const { email, phone } = req.body;

    if (!email || !phone) {
        return res.status(400).json({ success: false, message: 'Email y teléfono requeridos' });
    }

    const users = readDatabase();

    if (!users[email]) {
        return res.status(400).json({ success: false, message: 'Usuario no encontrado' });
    }

    // Generar código 2FA
    const code = generateVerificationCode();
    twoFactorCodes[email] = {
        code,
        phone,
        expiresAt: Date.now() + 10 * 60 * 1000 // Expira en 10 minutos
    };

    // Simular envío de SMS (en producción usar Twilio)
    console.log(`📱 SMS enviado a ${phone}: Tu código 2FA es ${code}`);

    res.json({ 
        success: true, 
        message: 'Código enviado al teléfono',
        // En desarrollo, mostrar el código (SOLO PARA TESTING, REMOVER EN PRODUCCIÓN)
        code: process.env.NODE_ENV === 'development' ? code : undefined
    });
});

// POST /api/verify-2fa - Verificar código 2FA
app.post('/api/verify-2fa', (req, res) => {
    const { email, code } = req.body;

    if (!email || !code) {
        return res.status(400).json({ success: false, message: 'Email y código requeridos' });
    }

    const storedCode = twoFactorCodes[email];

    if (!storedCode) {
        return res.status(400).json({ success: false, message: 'No hay código 2FA activo' });
    }

    if (storedCode.expiresAt < Date.now()) {
        delete twoFactorCodes[email];
        return res.status(400).json({ success: false, message: 'El código ha expirado' });
    }

    if (storedCode.code !== code) {
        return res.status(400).json({ success: false, message: 'Código incorrecto' });
    }

    // 2FA válido
    const users = readDatabase();
    users[email].twoFactorEnabled = true;
    users[email].phone = storedCode.phone;
    users[email].twoFactorVerifiedAt = new Date().toISOString();

    if (saveDatabase(users)) {
        delete twoFactorCodes[email];
        console.log(`✓ 2FA activado para: ${email}`);
        res.json({ success: true, message: '✓ Autenticación de dos factores activada' });
    } else {
        res.status(500).json({ success: false, message: 'Error al activar 2FA' });
    }
});

// GET /api/users - Ver todos los usuarios registrados (para testing)
app.get('/api/users', (req, res) => {
    const users = readDatabase();
    const userList = Object.entries(users).map(([email, data]) => ({
        email,
        name: data.name,
        createdAt: data.createdAt,
        lastPasswordChange: data.lastPasswordChange || 'Nunca'
    }));
    
    console.log(`✓ Solicitud de lista de usuarios. Total: ${userList.length}`);
    res.json({ success: true, users: userList });
});

// GET /api/users/:email - Ver datos de un usuario específico
app.get('/api/users/:email', (req, res) => {
    const { email } = req.params;
    const users = readDatabase();

    if (!users[email]) {
        return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    res.json({
        success: true,
        user: {
            email,
            name: users[email].name,
            createdAt: users[email].createdAt
        }
    });
});

// ============== INICIAR SERVIDOR ==============

app.listen(PORT, '0.0.0.0', () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 SERVIDOR ACTIVO');
    console.log('='.repeat(50));
    console.log(`📡 http://localhost:${PORT}`);
    console.log(`🌐 En la red: http://192.168.1.10:${PORT}`);
    console.log(`📂 Base de datos: ${DB_FILE}`);
    console.log('='.repeat(50) + '\n');
});
