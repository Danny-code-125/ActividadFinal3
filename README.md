# Slayer Codex - Aplicación Web Angular

## 📖 Descripción

Aplicación web interactiva sobre Demon Slayer (Kimetsu no Yaiba) desarrollada con Angular 17 y Bootstrap 5. Incluye secciones de perfil, novedades, personajes (cazadores y demonios), minijuegos y tests/trivias.

## 🚀 Características

- ✅ **Pantalla de carga** animada con barra de progreso
- ✅ **Sistema de registro** con carga de foto de perfil
- ✅ **Página principal** con novedades y carrusel interactivo
- ✅ **Perfil personalizable** con selección de facción y tema
- ✅ **Galerías de personajes** (Cazadores y Demonios)
- ✅ **Sección de juegos** y tests/trivias
- ✅ **Menú lateral** responsive para móviles
- ✅ **Diseño totalmente responsive** adaptado a todos los dispositivos
- ✅ **Tema oscuro** con esquema de colores rojo/negro/turquesa

## 📋 Requisitos Previos

- Node.js (versión 18 o superior)
- npm (viene incluido con Node.js)

## 🔧 Instalación

### 1. Instalar Node.js

Si no tienes Node.js instalado, descárgalo desde: https://nodejs.org/

### 2. Instalar Angular CLI

```bash
npm install -g @angular/cli
```

### 3. Instalar dependencias del proyecto

Navega a la carpeta del proyecto y ejecuta:

```bash
cd slayer-codex-app
npm install
```

## ▶️ Ejecutar la Aplicación

### Modo desarrollo

```bash
npm start
# o
ng serve
```

La aplicación estará disponible en: `http://localhost:4200`

### Build para producción

```bash
ng build --configuration production
```

Los archivos compilados estarán en la carpeta `dist/`

## 📁 Estructura del Proyecto

```
slayer-codex-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── loading/          # Pantalla de carga
│   │   │   ├── register/         # Registro de usuario
│   │   │   ├── home/             # Página principal
│   │   │   ├── navbar/           # Barra de navegación
│   │   │   ├── sidebar/          # Menú lateral móvil
│   │   │   ├── perfil/           # Perfil de usuario
│   │   │   ├── juegos/           # Minijuegos
│   │   │   ├── tests-trivias/    # Tests y trivias
│   │   │   ├── demonios/         # Galería de demonios
│   │   │   └── cazadores/        # Galería de cazadores
│   │   ├── app.component.*       # Componente raíz
│   │   ├── app.module.ts         # Módulo principal
│   │   └── app-routing.module.ts # Rutas de la aplicación
│   ├── assets/                   # Recursos estáticos
│   ├── styles.css                # Estilos globales
│   └── index.html                # HTML principal
├── angular.json                  # Configuración de Angular
├── package.json                  # Dependencias
└── tsconfig.json                 # Configuración TypeScript
```

## 🎨 Personalización

### Agregar Imágenes Personalizadas

1. Coloca tus imágenes en la carpeta `src/assets/images/`
2. Actualiza las rutas en los componentes correspondientes

### Cambiar Colores

Los colores principales están definidos en `src/styles.css`:

```css
:root {
  --primary-red: #9B2C2C;
  --primary-dark: #1a1a1a;
  --accent-red: #c53030;
  /* ... más variables ... */
}
```

### Agregar Más Personajes

Edita los arrays en los componentes:
- `demonios.component.ts` para demonios
- `cazadores.component.ts` para cazadores

## 🌐 Navegación

### Rutas disponibles:

- `/` - Pantalla de carga (redirige automáticamente a /register)
- `/register` - Registro de usuario
- `/home` - Página principal
- `/perfil` - Perfil de usuario
- `/juegos` - Minijuegos
- `/tests-trivias` - Tests y trivias
- `/demonios` - Galería de demonios
- `/cazadores` - Galería de cazadores

## 📱 Características Responsive

- **Desktop**: Menú de navegación completo en la parte superior
- **Tablet/Mobile**: Menú hamburguesa que despliega sidebar lateral
- **Carrusel**: Adaptable según el tamaño de pantalla (3, 2 o 1 elementos visibles)

## 🎯 Funcionalidades Implementadas

### Registro
- Captura de nombre completo
- Validación de email
- Carga de foto de perfil
- Vista previa de imagen

### Perfil
- Visualización de datos del usuario
- Selección de facción (Cazadores/Demonios)
- Personalización de tema (Claro/Oscuro)
- Contador de insignias y marcos

### Home
- Sección de novedades con búsqueda
- Cards de acceso rápido a secciones
- Carrusel inferior interactivo
- Personaje animado

## 🔄 Próximas Mejoras (Sugeridas)

- [ ] Backend para persistencia de datos
- [ ] Sistema de autenticación
- [ ] Juegos interactivos funcionales
- [ ] Tests/trivias con preguntas reales
- [ ] Sistema de logros e insignias
- [ ] Chat entre usuarios
- [ ] Integración con API de Demon Slayer

## 🐛 Solución de Problemas

### Error: "ng: command not found"
```bash
npm install -g @angular/cli
```

### Error de dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

### Puerto 4200 en uso
```bash
ng serve --port 4300
```

## 👥 Créditos

Desarrollado siguiendo el diseño proporcionado en el wireframe "Pantallas Slayer Codex Web"

**©CMMD-App**

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 💡 Notas Adicionales

- La aplicación usa localStorage para guardar los datos del usuario temporalmente
- Los SVG son placeholders - puedes reemplazarlos con imágenes reales
- Todas las fuentes están cargadas desde Google Fonts
- Bootstrap está integrado para facilitar el diseño responsive

¡Disfruta desarrollando con Slayer Codex! 🎌⚔️
