// Variables globales
const API_BASE_URL = 'http://localhost:3000';
let currentUser = null;

// ============== INICIALIZACIÓN ==============

window.addEventListener('load', function() {
    // Verificar si el usuario está autenticado
    currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser) {
        console.log('No hay usuario autenticado. Redirigiendo a login...');
        window.location.href = 'index.html';
        return;
    }

    // Cargar datos del usuario
    loadUserData();
    setupEventListeners();
});

// ============== CARGAR DATOS ==============

function loadUserData() {
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-email').textContent = currentUser.email;
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    
    // Calcular días activo (desde la creación de la cuenta)
    const accountAge = Math.floor((new Date() - new Date(currentUser.createdAt)) / (1000 * 60 * 60 * 24));
    document.getElementById('stat-account-age').textContent = accountAge;
}

function setupEventListeners() {
    const changePasswordForm = document.getElementById('change-password-form');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', handleChangePassword);
    }
}

// ============== NAVEGACIÓN ==============

function goToPage(page) {
    // Ocultar todas las secciones
    document.getElementById('profile-section').style.display = 'none';
    document.getElementById('change-password-section').style.display = 'none';
    document.getElementById('settings-section').style.display = 'none';
    document.getElementById('stats-section').style.display = 'none';
    document.querySelector('.features-grid').style.display = 'grid';

    // Mostrar la sección solicitada
    switch(page) {
        case 'profile':
            document.getElementById('profile-section').style.display = 'block';
            document.querySelector('.features-grid').style.display = 'none';
            break;
        case 'change-password':
            document.getElementById('change-password-section').style.display = 'block';
            document.querySelector('.features-grid').style.display = 'none';
            break;
        case 'settings':
            document.getElementById('settings-section').style.display = 'block';
            document.querySelector('.features-grid').style.display = 'none';
            break;
        case 'stats':
            document.getElementById('stats-section').style.display = 'block';
            document.querySelector('.features-grid').style.display = 'none';
            break;
    }

    // Scroll hacia arriba
    window.scrollTo(0, 0);
}

function backToDashboard() {
    // Ocultar todas las secciones
    document.getElementById('profile-section').style.display = 'none';
    document.getElementById('change-password-section').style.display = 'none';
    document.getElementById('settings-section').style.display = 'none';
    document.getElementById('stats-section').style.display = 'none';
    document.querySelector('.features-grid').style.display = 'grid';

    // Limpiar formularios
    const changePasswordForm = document.getElementById('change-password-form');
    if (changePasswordForm) {
        changePasswordForm.reset();
        document.getElementById('password-success').style.display = 'none';
        clearErrors();
    }

    // Scroll hacia arriba
    window.scrollTo(0, 0);
}

// ============== CAMBIAR CONTRASEÑA ==============

async function handleChangePassword(e) {
    e.preventDefault();
    clearErrors();

    const oldPassword = document.getElementById('old-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmNewPassword = document.getElementById('confirm-new-password').value;

    // Validaciones
    if (!oldPassword || !newPassword || !confirmNewPassword) {
        showError('old-password-error', '⚠️ Completa todos los campos');
        return;
    }

    if (newPassword.length < 6) {
        showError('new-password-error', 'La contraseña debe tener al menos 6 caracteres');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showError('confirm-new-password-error', 'Las contraseñas no coinciden');
        return;
    }

    if (oldPassword === newPassword) {
        showError('new-password-error', 'La nueva contraseña debe ser diferente de la actual');
        return;
    }

    // Aquí primero verificaríamos la contraseña actual
    // Por ahora procedemos directamente
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/forgot-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: currentUser.email,
                newPassword: newPassword
            })
        });

        const data = await response.json();

        if (data.success) {
            const successMsg = document.getElementById('password-success');
            successMsg.style.display = 'block';
            successMsg.textContent = '✓ Contraseña actualizada exitosamente';

            document.getElementById('change-password-form').reset();

            setTimeout(() => {
                backToDashboard();
            }, 2000);
        } else {
            showError('old-password-error', data.message || 'Error al cambiar la contraseña');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('old-password-error', '❌ Error de conexión. ¿El servidor está activo?');
    }
}

// ============== UTILIDADES ==============

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.textContent = '');
}

function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        sessionStorage.removeItem('currentUser');
        localStorage.removeItem('remembered-email');
        window.location.href = 'index.html';
    }
}
