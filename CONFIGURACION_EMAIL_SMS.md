# 📧 Configuración de Gmail + SMS (2FA)

## ✅ Ya Instalado:
```bash
npm install nodemailer dotenv twilio
```

---

## 🎯 CÓMO FUNCIONA

**Tu email** = **Servidor que envía los códigos**
- Otros usuarios reciben los códigos en **sus Gmails**
- Tú configuras tu email para autorizar a la app

---

## 🔧 PASO 1: Crear Contraseña de Aplicación en Gmail

### ¿Por qué?
Gmail no permite que aplicaciones externas usen tu contraseña directa. Necesitas crear una "contraseña de aplicación" especial.

### Pasos:

1. **Abre tu Gmail:** https://myaccount.google.com/
2. **Haz clic en "Seguridad"** (lado izquierdo)
3. **Busca "Verificación en dos pasos"**
   - Si aparece **"Contraseñas de aplicaciones"**, vete al paso 5
   - Si **NO aparece**, activa primero "Verificación en dos pasos":
     - Haz clic en "Verificación en dos pasos"
     - Verifica tu identidad con tu teléfono
     - Confirma

4. **Ahora aparecerá "Contraseñas de aplicaciones"** - Haz clic
5. **Selecciona:**
   - Aplicación: **Correo**
   - Dispositivo: **Windows (u otra)**
6. **Copia la contraseña generada** (son 16 caracteres sin espacios)

---

## 🔧 PASO 2: Configurar el archivo `.env`

En tu carpeta `c:\Users\Nanu\Desktop\pagina login\`, edita `.env`:

```
GMAIL_EMAIL=tu_email_nanu@gmail.com
GMAIL_PASSWORD=xxxxxxxxxxxxxxxxxx
NODE_ENV=development
PORT=3000
APP_NAME=Mi Aplicación de Login
APP_AUTHOR=Nahuel Fernández
```

**Reemplaza:**
- `tu_email_nanu@gmail.com` → Tu email real
- `xxxxxxxxxxxxxxxxxx` → La contraseña de 16 caracteres

**Ejemplo:**
```
GMAIL_EMAIL=nanu.fernandez@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
NODE_ENV=development
PORT=3000
```

---

## 📋 PASO 3: Archivo `.env` está en `.gitignore`?

Sí, ya está protegido. **No se compartirá en git.**

---

## 🧪 PROBAR CON OTROS USUARIOS

### Test 1: Registra usuario nuevo
1. Abre: http://localhost:3000
2. **Registrarse** con cualquier email real
   - Email: `tunombre@gmail.com`
   - Contraseña: algo seguro
3. ✅ Cuenta creada

### Test 2: Recuperación de Contraseña
1. Haz clic en **"¿Olvidaste tu contraseña?"**
2. Ingresa el email `tunombre@gmail.com`
3. Haz clic en **"Enviar Instrucciones"**
4. **Tu servidor (basado en tu email) envía el código**
5. ✉️ **El usuario lo recibe en su Gmail** ← DONDE DEBERÍA LLEGAR
6. Copia código → Ingresa nueva contraseña
7. ✅ Contraseña actualizada

---

## 🚀 PARA PRODUCCIÓN / PUBLICAR

Cuando quieras que otros accedan desde internet:

1. **Hospeda en la nube:**
   - Heroku
   - Vercel  
   - AWS
   - Google Cloud

2. **Variables de entorno seguras:**
   - Nunca publiques `.env`
   - Usa variables de entorno del servidor

3. **Mejoras recomendadas:**
   ```bash
   npm install bcrypt  # Hashear contraseñas
   npm install redis   # Almacenar códigos (no en memoria)
   npm install helmet  # Seguridad HTTP
   npm install express-rate-limit  # Limit intentos
   ```

---

## 📱 PARA SMS REAL (OPCIONAL)

Si quieres que tus usuarios reciban SMS de verdad:

1. Regístrate en: https://www.twilio.com/
2. Obtén tu:
   - Account SID
   - Auth Token
   - Número Twilio (+1...)
3. Actualiza el `.env`:
   ```
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxx
   TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxx
   TWILIO_PHONE_NUMBER=+15551234567
   ```

---

## ⚠️ IMPORTANTE

- ✅ **Gmail está configurado correctamente** - ya instalado
- ✅ **Otros usuarios recibirán códigos reales** en sus emails
- ⚠️ **No compartas tu `.env`** - contiene credenciales
- ⚠️ **La contraseña de app es separada de tu contraseña común** - puedes revocarla cuando quieras

---

## 🐛 TROUBLESHOOTING

### El email no se envía
- Verifica que `.env` tenga los datos correctos
- Revisar consola del servidor: `npm start`
- Asegúrate que la contraseña de app tiene 16 caracteres exactos (sin espacios)

### Rechazo de Gmail
- Habilita "Acceso a aplicaciones menos seguras" NO (deprecado)
- Usa siempre "Contraseñas de aplicación"
- Verifica que tengas habilitada "Verificación en dos pasos"

---

**¿Listo? Configura tu `.env` y avísame si funciona!** 👍
