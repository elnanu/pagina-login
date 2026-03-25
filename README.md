# 🔐 Página de Login Funcional con Base de Datos Local

Una aplicación de login completa con **Base de Datos Local**, **Backend con Node.js**, y **Dashboard** creada con HTML, CSS, JavaScript y Express.

## 📋 Características Implementadas

✅ **Backend con Node.js + Express** - API REST funcional  
✅ **Base de Datos Local (JSON)** - `users.json` con persistencia  
✅ **Inicio de Sesión** - Validación con servidor  
✅ **Registro de Usuarios** - Guardan en base de datos  
✅ **Cambio de Contraseña** - En el dashboard  
✅ **Dashboard Personalizado** - Después de login exitoso  
✅ **Navegación Entre Páginas** - Fluido y seguro  
✅ **Almacenamiento Persistente** - Datos guardados en `users.json`  
✅ **Validación Completa** - En cliente y servidor  
✅ **Diseño Responsivo** - Funciona en móvil y desktop  

## 🚀 Inicio Rápido

### Requisitos
- Node.js (descarga desde https://nodejs.org/)

### Pasos

1. **Abre una terminal en la carpeta del proyecto**

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor:**
   ```bash
   npm start
   ```

4. **Abre en tu navegador:**
   ```
   http://localhost:3000
   ```

🎉 **¡Listo!** La aplicación está corriendo.

---

## 🧪 Credenciales de Prueba

| Email | Contraseña |
|-------|-----------|
| usuario@ejemplo.com | 123456 |
| demo@demo.com | demo123 |

**O** crea una cuenta nueva usando el formulario de registro.

---

## 📁 Estructura de Archivos

```
pagina login/
├── index.html           # Página de login y registro
├── dashboard.html       # Panel de control (después de login)
├── styles.css           # Estilos de login
├── dashboard.css        # Estilos del dashboard
├── script.js            # Lógica de login/registro (conecta con API)
├── dashboard.js         # Lógica del dashboard
├── server.js            # 🔥 Servidor Backend (Express)
├── package.json         # Dependencias del proyecto
├── users.json           # 📊 BASE DE DATOS LOCAL
├── README.md            # Este archivo
├── INSTRUCCIONES.md     # Instrucciones detalladas
└── node_modules/        # Librerías instaladas
```

---

## 🎯 Flujo de la Aplicación

```
┌─────────────────┐
│   index.html    │ ← Inicio: Login/Registro
└────────┬────────┘
         │ (credenciales correctas)
         ↓
┌─────────────────┐
│  dashboard.html │ ← Área privada
└────────┬────────┘
         │
    ┌────┴────┬────────┬──────────┐
    ↓         ↓        ↓          ↓
 Perfil   Contraseña Config.  Estadísticas
```

---

## 🔧 Funcionalidades

### Página de Login (`index.html`)
- ✅ Validación de email y contraseña
- ✅ Opción "Recordarme"
- ✅ Link para registro
- ✅ Link para recuperación de contraseña
- ✅ Conexión con API

### Página de Registro
- ✅ Crear nuevas cuentas
- ✅ Validar email, nombre y contraseña
- ✅ Aceptar términos
- ✅ Guardar en `users.json`

### Dashboard (`dashboard.html`)
- ✅ **Mi Perfil** - Ver datos de la cuenta
- ✅ **Cambiar Contraseña** - Actualizar contraseña
- ✅ **Configuración** - Opciones de cuenta
- ✅ **Estadísticas** - Información de actividad
- ✅ **Cerrar Sesión** - Salir de la cuenta

---

## 🔌 API REST (Backend)

El servidor Node.js expone estas rutas:

### Autenticación
- **POST** `/api/login` - Iniciar sesión
  ```json
  { "email": "user@ejemplo.com", "password": "123456" }
  ```

- **POST** `/api/register` - Registrar usuario
  ```json
  { "name": "Usuario", "email": "user@ejemplo.com", "password": "123456" }
  ```

- **POST** `/api/forgot-password` - Cambiar contraseña
  ```json
  { "email": "user@ejemplo.com", "newPassword": "newpass123" }
  ```

### Consultas
- **GET** `/api/users` - Ver todos los usuarios (testing)
- **GET** `/api/users/:email` - Ver usuario específico

---

## 💾 Base de Datos (`users.json`)

Se actualiza automáticamente:

```json
{
  "usuario@ejemplo.com": {
    "name": "Usuario Ejemplo",
    "password": "123456",
    "createdAt": "2026-03-25T10:00:00.000Z"
  },
  "nuevo@usuario.com": {
    "name": "Nuevo Usuario",
    "password": "mi_password",
    "createdAt": "2026-03-25T15:30:00.000Z",
    "lastPasswordChange": "2026-03-25T15:45:00.000Z"
  }
}
```

---

## 🎨 Personalización

### Cambiar Puerto del Servidor
Edita `server.js` línea 9:
```javascript
const PORT = 3000;  // Cambiar a otro puerto
```

### Cambiar Colores
Edita variables CSS en `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
}
```

### Agregar Más Usuarios de Prueba
Edita `users.json`:
```json
{
  "test@test.com": {
    "name": "Test User",
    "password": "test123",
    "createdAt": "2026-03-25T10:00:00.000Z"
  }
}
```

---

## 🐛 Troubleshooting

| Problema | Solución |
|----------|----------|
| npm no se reconoce | Instala Node.js desde nodejs.org |
| Puerto 3000 en uso | Cambia el puerto en `server.js` |
| No puedo conectarme | Asegúrate que `npm start` esté activo |
| CORS error | Es normal, está configurado para localhost |
| Datos no se guardan | Verifica permisos de lectura/escritura |

---

## ⚠️ Notas de Seguridad

⚠️ **IMPORTANTE**: Esta es una **aplicación de demostración y aprendizaje**.

**NO publicar a producción sin:**
- Hashear contraseñas (usar `bcrypt`)
- Implementar JWT tokens
- Usar HTTPS (SSL/TLS)
- Base de datos segura (MongoDB, PostgreSQL)
- Validación robusta en servidor
- Implementar rate limiting

---

## 📚 Para Aprender Más

- Node.js Docs: https://nodejs.org/docs
- Express: https://expressjs.com
- REST API: https://restfulapi.net
- Autenticación Segura: https://owasp.org

---

## 🤝 Contribuciones

¿Encontraste un bug? ¿Ideas para mejorar?  
¡Las contribuciones son bienvenidas!

---

## 📞 Soporte

Si algo no funciona:

1. Revisa `INSTRUCCIONES.md`
2. Abre la consola en F12 y busca errores
3. Verifica que el servidor esté activo (`npm start`)
4. Asegúrate de que `users.json` existe

---

**¡Disfruta construyendo con esta aplicación!** 🎉

Made with ❤️ para aprender desarrollo web moderno.

