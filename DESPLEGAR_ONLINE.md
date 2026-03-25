# 🚀 SUBIR TU APP ONLINE CON RENDER

## ✅ PASO 1: Registrarse en GitHub (GRATIS)

1. Ve a: https://github.com/signup
2. Crea tu cuenta con email personal
3. Verifica tu email
4. **Copia tu username (lo necesitarás)**

---

## ✅ PASO 2: Crear repositorio en GitHub

1. Abre: https://github.com/new
2. Nombre: `pagina-login` (o el que quieras)
3. Descripción: `App de login con autenticación`
4. Selecciona: **Public** (para que Render vea el código)
5. Haz clic en **"Create repository"**
6. **Copia la URL que appears** (algo como: `https://github.com/tunombre/pagina-login.git`)

---

## ✅ PASO 3: Subir tu código a GitHub

Abre **CMD** en tu carpeta del proyecto (`c:\Users\Nanu\Desktop\pagina login\`):

```cmd
git config --global user.name "Tu Nombre Real"
git config --global user.email "tuemail@gmail.com"

git init
git add .
git commit -m "Aplicación de login con autenticación"
git branch -M main
git remote add origin https://github.com/TU_USERNAME/pagina-login.git
git push -u origin main
```

**⚠️ Cuando pida contraseña:**
- Si es HTTPS, usa tu email y contraseña de GitHub
- O crea un **Personal Access Token**: https://github.com/settings/tokens
  - Name: `deploy-token`
  - Scope: `repo` 
  - Copia el token y úsalo como contraseña

---

## ✅ PASO 4: Registrarse en Render (GRATIS)

1. Ve a: https://render.com/
2. Haz clic en **"Sign up"**
3. Selecciona **"Continue with GitHub"**
4. Autoriza Render
5. ✅ Ya tienes cuenta

---

## ✅ PASO 5: Desplegar tu app

### En https://render.com/dashboard:

1. Haz clic en **"+ New"** → **"Web Service"**
2. Selecciona tu repositorio `pagina-login`
3. Llena los campos:
   - **Name:** `pagina-login` (o lo que quieras)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free` (gratuito) ✅

4. Haz clic en **"Create Web Service"**

### Configura Variables de Entorno:

5. En el dashboard de tu app, ve a **"Environment"**
6. Agrega estas variables:

```
GMAIL_EMAIL = tu_email@gmail.com
GMAIL_PASSWORD = contraseña_app_gmail (16 caracteres)
NODE_ENV = production
```

7. Haz clic en **"Save"**

---

## ✅ PASO 6: ¡YA ESTÁ ONLINE!

Render te dará una URL como: `https://pagina-login-xxx.onrender.com`

---

## 🧪 PRUEBA DESDE CUALQUIER LUGAR:

```
En tu PC:     https://pagina-login-xxx.onrender.com
En tu teléfono: Accede con el mismo link
```

**Login con:** `nanu@admin.com` / `frpfile`

---

## 📝 ACTUALIZAR LA APP DESPUÉS

Cualquier cambio que hagas localmente:

```cmd
git add .
git commit -m "Descripción del cambio"
git push
```

Render **redeploya automáticamente** en 2-3 minutos ✅

---

## ⚠️ IMPORTANTE - Variables de Entorno en Producción

**EN LOCAL (.env):**
```
GMAIL_EMAIL=nanu.fernandez@gmail.com
GMAIL_PASSWORD=contraseña_real_app
NODE_ENV=development
```

**EN RENDER (Environment Variables):**
- Mismos valores
- **NO se ve en GitHub** (está en .gitignore)
- Solo tú lo ves en Render

---

## 🔗 LINKS IMPORTANTES

- GitHub: https://github.com/
- Render: https://render.com/
- Mi App: https://pagina-login-xxx.onrender.com

---

## 🆘 TROUBLESHOOTING

### "No me deja hacer push"
- Verificar que Git esté instalado: `git --version`
- Usar Personal Access Token en lugar de contraseña

### "La app no inicia"
- Ver logs en Render dashboard
- Verificar variables de entorno (.env)
- Verificar que el puerto sea dinámico (ya lo arreglamos)

### "No llegan los emails"
- Verificar GMAIL_EMAIL y GMAIL_PASSWORD en Render
- Asegurar que tu email tiene "Contraseñas de aplicaciones" habilitado

---

**¿Preguntas? Avísame!** 👍

---

## 📊 RESUMEN DE COSTOS

- **GitHub:** Gratis ✅
- **Render (Free):** Gratis ✅
- **Gmail:** Gratis ✅
- **Total:** $0 💰

**Limitaciones del Free Plan:**
- App se pausa después de 15 min sin uso
- Tarda 30 seg en reactivarse (cold start)
- Para producción, considera plan pagado ($7/mes)
