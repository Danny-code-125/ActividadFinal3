# 🚀 Inicio Rápido - Slayer Codex App

## ⚡ Pasos para Ejecutar la Aplicación (5 minutos)

### 1️⃣ Descomprimir el archivo

**En Windows:**
- Haz clic derecho en `slayer-codex-app.zip`
- Selecciona "Extraer aquí" o "Extract here"

**En Mac/Linux:**
```bash
unzip slayer-codex-app.zip
# o
tar -xzf slayer-codex-app.tar.gz
```

### 2️⃣ Abrir la terminal en la carpeta del proyecto

**En Windows:**
1. Abre la carpeta `slayer-codex-app`
2. Haz clic en la barra de dirección
3. Escribe `cmd` y presiona Enter

**En Mac:**
1. Abre Terminal
2. Escribe: `cd ` (con espacio al final)
3. Arrastra la carpeta `slayer-codex-app` a la terminal
4. Presiona Enter

**En Linux:**
```bash
cd ruta/a/slayer-codex-app
```

### 3️⃣ Verificar que tienes Node.js instalado

```bash
node --version
```

Si ves un número de versión (ej: v18.17.0), ¡perfecto! 

Si no, descarga Node.js desde: **https://nodejs.org/**
- Instala la versión LTS (recomendada)
- Reinicia la terminal después de instalar

### 4️⃣ Instalar dependencias

```bash
npm install
```

Este paso tomará 1-2 minutos. Verás muchas líneas de texto, ¡es normal!

### 5️⃣ Iniciar la aplicación

```bash
npm start
```

Espera unos segundos y verás:
```
** Angular Live Development Server is listening on localhost:4200 **
```

### 6️⃣ Abrir en el navegador

Abre tu navegador y ve a: **http://localhost:4200**

¡Listo! 🎉 Tu aplicación Slayer Codex está funcionando.

---

## 🛑 Detener la Aplicación

En la terminal donde ejecutaste `npm start`, presiona:
- Windows/Linux: `Ctrl + C`
- Mac: `Cmd + C`

Confirma con `S` o `Y` si te pregunta.

---

## 🐛 Problemas Comunes

### "npm: command not found"
➡️ Necesitas instalar Node.js: https://nodejs.org/

### "Port 4200 is already in use"
➡️ Ya tienes algo ejecutándose en ese puerto. Usa:
```bash
npm start -- --port 4300
```
Luego abre: http://localhost:4300

### La página no carga o muestra error
➡️ Asegúrate de que el comando `npm install` terminó sin errores
➡️ Intenta borrar node_modules y reinstalar:
```bash
rm -rf node_modules
npm install
```

### En Windows: "execution of scripts is disabled"
➡️ Abre PowerShell como administrador y ejecuta:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 📝 Comandos Útiles

```bash
# Iniciar aplicación
npm start

# Crear versión de producción
npm run build

# Ver todos los scripts disponibles
npm run
```

---

## 📂 Archivos Importantes

- `README.md` - Documentación completa
- `GUIA-IMAGENES.md` - Cómo agregar tus propias imágenes
- `src/app/` - Código de la aplicación
- `src/assets/` - Coloca aquí tus imágenes

---

## 🎨 Próximos Pasos

1. ✅ Ejecuta la aplicación y explora todas las páginas
2. 📸 Lee `GUIA-IMAGENES.md` para agregar tus propias imágenes
3. 🎨 Personaliza los colores en `src/styles.css`
4. 📝 Agrega más personajes editando los archivos .ts en `src/app/components/`

---

## 💡 Consejos

- **Guarda cambios frecuentemente** - La aplicación se recarga automáticamente
- **Usa Chrome DevTools** (F12) para ver la consola si algo no funciona
- **Lee el README.md** para información detallada de todas las funciones

---

## 🆘 Necesitas Ayuda?

1. Revisa el archivo `README.md` completo
2. Busca el error en Google: "Angular [tu error aquí]"
3. Verifica que todos los archivos se hayan descomprimido correctamente

---

**¡Disfruta construyendo tu app de Demon Slayer! ⚔️🎌**
