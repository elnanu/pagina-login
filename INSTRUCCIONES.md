# 🚀 Cómo Ejecutar la Aplicación

## ✅ Requisitos Previos

- **Node.js** instalado en tu computadora (descarga desde https://nodejs.org/)
- **npm** (viene incluido con Node.js)

## 📋 Pasos para Ejecutar

### 1️⃣ Abrir PowerShell o CMD

En Windows puedes:
- **Opción A:** Presiona `Windows + R`, escribe `cmd` y presiona Enter
- **Opción B:** En la carpeta `pagina login`, haz clic derecho → "Abrir terminal aquí" (Windows 11)

### 2️⃣ Instalar Dependencias

En la terminal, dentro de la carpeta del proyecto, ejecuta:

```
npm install
```

Esto descargará e instalará Express, CORS y Body-Parser.

### 3️⃣ Iniciar el Servidor

Ejecuta:

```
npm start
```

O también:

```
node server.js
```

Deberías ver:

```
==================================================
🚀 SERVIDOR ACTIVO
==================================================
📡 http://localhost:3000
📂 Base de datos: C:\Users\...\users.json
==================================================
```

### 4️⃣ Abrir la Aplicación

Con el servidor corriendo, abre tu navegador y ve a:

```
http://localhost:3000
```

O simplemente abre el archivo `index.html` en tu navegador (pero necesitas el servidor para que funcione).

---

## 🧪 Credenciales de Prueba

| Email | Contraseña |
|-------|-----------|
| usuario@ejemplo.com | 123456 |
| demo@demo.com | demo123 |

O **crea una nueva cuenta** desde el formulario de registro.

---

## 📊 Ver Usuarios Registrados

1. Abre el navegador en http://localhost:3000
2. Abre la Consola (F12 → Console)
3. Ejecuta en la consola:

```javascript
showRegisteredUsers()
```

También puedes acceder directamente a:
```
http://localhost:3000/api/users
```

---

## 🔄 Flujo de la Aplicación

1. **Login / Registro** → `index.html`
   - Puedes iniciar sesión con una cuenta existente
   - O crear una nueva cuenta

2. **Dashboard** → `dashboard.html`
   - Solo aparece después de iniciar sesión
   - Opciones: Mi Perfil, Cambiar Contraseña, Configuración, Estadísticas

3. **Base de Datos** → `users.json`
   - Se actualiza automáticamente cuando creas cuentas o cambias contraseñas
   - Puedes verlo en la carpeta del proyecto

---

## 🐛 Solución de Problemas

### ❌ "npm: El término 'npm' no se reconoce"
- **Solución:** Node.js no está instalado correctamente
- Descarga desde: https://nodejs.org/
- Instala y reinicia la terminal

### ❌ "Error de conexión / localhost:3000 no responde"
- **Solución:** El servidor no está corriendo
- Ejecuta `npm start` en una terminal
- Deja la terminal abierta mientras usas la app

### ❌ "CORS error"
- **Solución:** Es normal, está configurado para funcionar localmente
- Si ves el error, asegúrate de que el servidor esté activo

### ❌ "Port 3000 already in use"
- **Solución:** Otro proceso está usando el puerto 3000
- Puedes cambiar el puerto en `server.js` (línea: `const PORT = 3000;`)

---

## 📁 Estructura de Carpetas

```
pagina login/
├── index.html           # Página de login/registro
├── dashboard.html       # Página principal (después de login)
├── styles.css           # Estilos de login
├── dashboard.css        # Estilos del dashboard
├── script.js            # Lógica de login/registro
├── dashboard.js         # Lógica del dashboard
├── server.js            # Servidor Node.js/Express
├── package.json         # Dependencias del proyecto
├── users.json           # Base de datos de usuarios
├── INSTRUCCIONES.md     # Este archivo
└── README.md            # Información general
```

---

## 🎯 Funcionalidades Disponibles

✅ **Página de Login**
- Iniciar sesión con email y contraseña
- Opción "Recordarme" (guarda el email)
- Validación de formulario

✅ **Página de Registro**
- Crear nuevas cuentas
- Validación de email, contraseña y nombre
- Aceptar términos y condiciones

✅ **Dashboard**
- Ver información de perfil
- Cambiar contraseña
- Cambios se guardan en `users.json`
- Navegación entre diferentes secciones

✅ **API REST** (Localhost:3000)
- POST `/api/login` - Iniciar sesión
- POST `/api/register` - Registrar usuario
- POST `/api/forgot-password` - Cambiar contraseña
- GET `/api/users` - Ver todos los usuarios
- GET `/api/users/:email` - Ver un usuario específico

---

## 💾 Archivos de Base de Datos

El archivo `users.json` guarda todos los usuarios registrados:

```json
{
  "usuario@ejemplo.com": {
    "name": "Usuario Ejemplo",
    "password": "123456",
    "createdAt": "2026-03-25T10:00:00.000Z"
  }
}
```

**Nota:** Este archivo se actualiza automáticamente cuando:
- Creas una nueva cuenta
- Cambias tu contraseña

---

## ⚠️ Notas de Seguridad

⚠️ **ESTO ES UNA APLICACIÓN DE DEMOSTRACIÓN**

Para producción necesitarías:
- Hashear contraseñas (bcrypt)
- Usar HTTPS (SSL/TLS)
- Implementar JWT tokens
- Validar en el servidor
- Base de datos real (MongoDB, PostgreSQL, etc.)
- Autenticación segura

**NUNCA publiques esto a internet sin implementar seguridad adecuada.**

---

## 🆘 Necesitas Ayuda?

Si algo no funciona:

1. **Verifica que Node.js está instalado:**
   ```
   node --version
   npm --version
   ```

2. **Reinicia el servidor**

3. **Limpia el cache del navegador (Ctrl + Shift + Delete)**

4. **Revisa la consola del navegador (F12 → Console) para errores**

5. **Verifica los logs del servidor en la terminal**

---

¡Espero que disfrutes la aplicación! 🎉
