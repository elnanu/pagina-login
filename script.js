// Variables globales
const API_BASE_URL = 'http://localhost:3000';
const loginPage = document.getElementById('login-page');
const registerPage = document.getElementById('register-page');
const forgotPage = document.getElementById('forgot-page');

// ============== MODAL DE TÉRMINOS Y CONDICIONES ==============

function openTermsModal(event) {
    event.preventDefault();
    const modal = document.getElementById('terms-modal');
    modal.style.display = 'flex';
}

function closeTermsModal() {
    const modal = document.getElementById('terms-modal');
    modal.style.display = 'none';
}

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener('click', function(event) {
    const modal = document.getElementById('terms-modal');
    if (event.target === modal) {
        closeTermsModal();
    }
});

// ============== NAVEGACIÓN ==============

function goToLogin(event) {
    event.preventDefault();
    showPage('login-page');
    clearAllForms();
}

function goToRegister(event) {
    event.preventDefault();
    showPage('register-page');
    clearAllForms();
}

function goToForgotPassword(event) {
    event.preventDefault();
    showPage('forgot-page');
    clearAllForms();
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// ============== UTILIDADES ==============

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

function clearAllForms() {
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
    document.getElementById('forgot-form').reset();
    clearAllErrors();
    document.getElementById('login-success').style.display = 'none';
    document.getElementById('register-success').style.display = 'none';
    document.getElementById('forgot-success').style.display = 'none';
}

function clearAllErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.textContent = '');
}

function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
    }
}

// ============== VALIDACIONES ==============

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateName(name) {
    return name.trim().length >= 3;
}

// ============== LOGIN ==============

document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearAllErrors();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    let isValid = true;

    // Validar email
    if (!email) {
        showError('email-error', 'El email es requerido');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email-error', 'Ingresa un email válido');
        isValid = false;
    }

    // Validar contraseña
    if (!password) {
        showError('password-error', 'La contraseña es requerida');
        isValid = false;
    }

    if (!isValid) return;

    try {
        // Realizar petición al servidor
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            // Login exitoso
            const successMsg = document.getElementById('login-success');
            successMsg.style.display = 'block';

            // Guardar datos si "Recordarme" está marcado
            if (rememberMe) {
                localStorage.setItem('remembered-email', email);
            } else {
                localStorage.removeItem('remembered-email');
            }

            // Guardar usuario en sesión
            sessionStorage.setItem('currentUser', JSON.stringify({
                email: data.user.email,
                name: data.user.name,
                createdAt: new Date().toISOString()
            }));

            // Redirigir después de 1.5 segundos
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showError('password-error', data.message || 'Email o contraseña incorrectos');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('password-error', '❌ Error de conexión. ¿El servidor está activo en http://localhost:3000?');
    }
});

// Cargar email recordado al abrir la página
window.addEventListener('load', function() {
    const rememberedEmail = localStorage.getItem('remembered-email');
    if (rememberedEmail) {
        document.getElementById('login-email').value = rememberedEmail;
        document.getElementById('remember-me').checked = true;
    }

    // Verificar si hay sesión activa
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'dashboard.html';
    }
});

// ============== REGISTRO ==============

document.getElementById('register-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearAllErrors();
    
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    let isValid = true;

    // Validar nombre
    if (!validateName(name)) {
        showError('name-error', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    }

    // Validar email
    if (!email) {
        showError('register-email-error', 'El email es requerido');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('register-email-error', 'Ingresa un email válido');
        isValid = false;
    }

    // Validar contraseña
    if (!validatePassword(password)) {
        showError('register-password-error', 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
    }

    // Validar confirmación de contraseña
    if (password !== confirmPassword) {
        showError('confirm-error', 'Las contraseñas no coinciden');
        isValid = false;
    }

    // Validar términos
    if (!termsAccepted) {
        showError('confirm-error', 'Debes aceptar los términos y condiciones');
        isValid = false;
    }

    if (!isValid) return;

    try {
        // Realizar petición al servidor
        const response = await fetch(`${API_BASE_URL}/api/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            // Mostrar mensaje de éxito
            const successMsg = document.getElementById('register-success');
            successMsg.style.display = 'block';

            // Redirigir al login
            setTimeout(() => {
                goToLogin(new Event('click'));
            }, 1500);
        } else {
            showError('register-email-error', data.message || 'Error al registrar la cuenta');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('register-email-error', '❌ Error de conexión. ¿El servidor está activo?');
    }
});

// ============== RECUPERAR CONTRASEÑA ==============

document.getElementById('forgot-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearAllErrors();
    
    const email = document.getElementById('forgot-email').value.trim();
    
    let isValid = true;

    // Validar email
    if (!email) {
        showError('forgot-email-error', 'El email es requerido');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('forgot-email-error', 'Ingresa un email válido');
        isValid = false;
    }

    if (!isValid) return;

    try {
        // Enviar código de recuperación
        const response = await fetch(`${API_BASE_URL}/api/send-recovery-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (data.success) {
            // Guardar email temporal para verificación
            sessionStorage.setItem('recovery-email', email);
            
            // Mostrar mensaje de éxito
            const successMsg = document.getElementById('forgot-success');
            successMsg.style.display = 'block';
            successMsg.textContent = `✓ Código enviado a ${email}. Revisa tu correo.`;
            
            // Mostrar formulario de verificación después de 2 segundos
            setTimeout(() => {
                showRecoveryCodeForm(email);
            }, 2000);
        } else {
            showError('forgot-email-error', data.message || 'Error al enviar el código');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('forgot-email-error', '❌ Error de conexión. ¿El servidor está activo?');
    }
});

// Función para mostrar formulario de verificación de código
function showRecoveryCodeForm(email) {
    const recoveryForm = `
        <div id="recovery-code-section" style="margin-top: 20px;">
            <h3 style="margin-bottom: 15px; color: #6366f1;">Verificar Código</h3>
            <div class="form-group">
                <label>Código de 6 dígitos</label>
                <input type="text" id="recovery-code" placeholder="000000" maxlength="6" required>
                <span class="error-message" id="code-error"></span>
            </div>
            <div class="form-group">
                <label>Nueva Contraseña</label>
                <input type="password" id="new-password" placeholder="••••••••" required>
                <span class="error-message" id="new-password-error"></span>
            </div>
            <button type="button" class="btn btn-primary" onclick="verifyRecoveryCode('${email}')">
                Cambiar Contraseña
            </button>
        </div>
    `;
    
    const form = document.getElementById('forgot-form');
    form.insertAdjacentHTML('afterend', recoveryForm);
}

async function verifyRecoveryCode(email) {
    const code = document.getElementById('recovery-code')?.value.trim();
    const newPassword = document.getElementById('new-password')?.value;
    
    if (!code || code.length !== 6) {
        document.getElementById('code-error').textContent = 'Ingresa un código de 6 dígitos';
        return;
    }
    
    if (!newPassword || newPassword.length < 6) {
        document.getElementById('new-password-error').textContent = 'La contraseña debe tener al menos 6 caracteres';
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/verify-recovery-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, code, newPassword })
        });

        const data = await response.json();

        if (data.success) {
            document.getElementById('forgot-success').textContent = '✓ Contraseña actualizada. Redirigiendo...';
            setTimeout(() => {
                goToLogin(new Event('click'));
            }, 1500);
        } else {
            document.getElementById('code-error').textContent = data.message || 'Código inválido';
        }
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('code-error').textContent = 'Error de conexión';
    }
}

// ============== UTILITIES ADICIONALES ==============

// Función para visualizar usuarios registrados desde la API
async function showRegisteredUsers() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/users`);
        const data = await response.json();
        if (data.success) {
            console.log('Usuarios registrados:');
            console.table(data.users);
        }
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        console.log('❌ No se puede conectar al servidor. ¿Está activo en http://localhost:3000?');
    }
}

// Función para limpiar datos de sesión
function logout() {
    sessionStorage.removeItem('currentUser');
    localStorage.removeItem('remembered-email');
    clearAllForms();
    showPage('login-page');
}

// Mensaje de bienvenida
console.log('=== CREDENCIALES DE PRUEBA ===');
console.log('Email: usuario@ejemplo.com | Contraseña: 123456');
console.log('Email: demo@demo.com | Contraseña: demo123');
console.log('================================');
console.log('Use: showRegisteredUsers() para ver todos los usuarios');
