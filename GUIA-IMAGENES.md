# Guía para Agregar Imágenes Personalizadas

## 📸 Ubicación de Imágenes

Coloca todas tus imágenes en la carpeta: `src/assets/images/`

### Estructura Recomendada

```
src/assets/images/
├── logo/
│   ├── logo-principal.png
│   └── logo-icon.png
├── personajes/
│   ├── cazadores/
│   │   ├── cazador-01.png
│   │   ├── cazador-02.png
│   │   └── ...
│   └── demonios/
│       ├── demonio-01.png
│       ├── demonio-02.png
│       └── ...
├── backgrounds/
│   ├── hero-bg.jpg
│   └── pattern-bg.png
└── icons/
    ├── espada.png
    ├── juego.png
    └── test.png
```

## 🔄 Cómo Reemplazar los SVG Placeholders

### 1. Logo Principal (Navbar y Loading)

**Archivos a editar:**
- `src/app/components/loading/loading.component.html`
- `src/app/components/navbar/navbar.component.html`

**Reemplaza:**
```html
<svg width="120" height="120" viewBox="0 0 120 120">
  <!-- SVG code -->
</svg>
```

**Por:**
```html
<img src="assets/images/logo/logo-principal.png" alt="Slayer Codex Logo">
```

### 2. Personajes - Cazadores

**Archivo:** `src/app/components/cazadores/cazadores.component.html`

**Actualiza el array en** `src/app/components/cazadores/cazadores.component.ts`:

```typescript
cazadores = [
  { id: 1, nombre: 'TANJIRO', imagen: 'assets/images/personajes/cazadores/tanjiro.png' },
  { id: 2, nombre: 'ZENITSU', imagen: 'assets/images/personajes/cazadores/zenitsu.png' },
  { id: 3, nombre: 'INOSUKE', imagen: 'assets/images/personajes/cazadores/inosuke.png' },
  // ... más personajes
];
```

**Actualiza el HTML:**
```html
<div class="character-image">
  <img [src]="cazador.imagen" [alt]="cazador.nombre">
</div>
```

### 3. Personajes - Demonios

**Archivo:** `src/app/components/demonios/demonios.component.ts`

Sigue el mismo proceso que con Cazadores:

```typescript
demonios = [
  { id: 1, nombre: 'MUZAN', imagen: 'assets/images/personajes/demonios/muzan.png' },
  { id: 2, nombre: 'AKAZA', imagen: 'assets/images/personajes/demonios/akaza.png' },
  // ... más demonios
];
```

### 4. Hero Background (Sección Principal)

**Archivos CSS a editar:**
- `home.component.css`
- `perfil.component.css`
- `juegos.component.css`

**Reemplaza:**
```css
.hero-section {
  background: linear-gradient(135deg, #4FD1C5 0%, #38B2AC 50%, #2C7A7B 100%);
}
```

**Por:**
```css
.hero-section {
  background: url('/assets/images/backgrounds/hero-bg.jpg') center/cover no-repeat;
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5); /* Overlay oscuro */
}
```

### 5. Iconos de Secciones

**En Home (cards principales):**

Edita `home.component.html` - reemplaza los SVG en `.card-icon`:

```html
<div class="card-icon">
  <img src="assets/images/icons/juego.png" alt="Juegos">
</div>
```

### 6. Personaje Principal (Home y Perfil)

**Archivos:**
- `home.component.html` (sección de novedades)
- `perfil.component.html`

**Reemplaza el SVG completo por:**
```html
<div class="character-display-large">
  <img src="assets/images/personajes/tanjiro-principal.png" alt="Tanjiro">
</div>
```

## 🎨 Formato de Imágenes Recomendado

### Tamaños Sugeridos:

| Tipo | Tamaño | Formato |
|------|--------|---------|
| Logo principal | 500x500px | PNG (fondo transparente) |
| Personajes (cards) | 400x400px | PNG (fondo transparente) |
| Personaje principal | 800x1000px | PNG (fondo transparente) |
| Backgrounds | 1920x1080px | JPG (optimizado) |
| Iconos | 200x200px | PNG (fondo transparente) |

## 🔧 Estilos CSS para Imágenes

Agrega estos estilos en los archivos CSS correspondientes:

```css
/* Para imágenes de personajes en cards */
.character-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.character-card:hover .character-image img {
  transform: scale(1.1);
}

/* Para logo en navbar */
.navbar-brand img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

/* Para personaje principal */
.character-display-large img {
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 0 30px rgba(79, 209, 197, 0.4));
}
```

## 🎮 Imágenes para Juegos

**Archivo:** `juegos.component.ts`

```typescript
games: Game[] = [
  { 
    id: 1, 
    title: 'JUEGO 01',
    description: 'Desafío de Velocidad',
    imagen: 'assets/images/juegos/juego-01.png'
  },
  // ... más juegos
];
```

## ✅ Checklist de Imágenes Necesarias

- [ ] Logo principal (navbar, loading, registro)
- [ ] 6+ Imágenes de cazadores
- [ ] 6+ Imágenes de demonios
- [ ] 3+ Imágenes de juegos
- [ ] Personaje principal (Tanjiro para home/perfil)
- [ ] Background para hero sections (opcional)
- [ ] Iconos para secciones (opcional)

## 💡 Optimización

### Antes de agregar las imágenes:

1. **Comprime las imágenes** usando herramientas como:
   - TinyPNG (https://tinypng.com/)
   - Squoosh (https://squoosh.app/)

2. **Usa formatos modernos:**
   - WebP para mejor compresión
   - PNG para transparencias
   - JPG para fotos/backgrounds

3. **Considera lazy loading:**

En el HTML:
```html
<img src="..." alt="..." loading="lazy">
```

## 🚀 Después de Agregar las Imágenes

1. Reinicia el servidor de desarrollo:
```bash
ng serve
```

2. Verifica que todas las imágenes carguen correctamente

3. Comprueba el rendimiento en:
   - Chrome DevTools > Network
   - Chrome DevTools > Lighthouse

---

¿Necesitas las imágenes originales del wireframe? Puedes extraerlas del PDF o buscar imágenes oficiales de Demon Slayer con fondo transparente en sitios como:
- DeviantArt
- PNG Tree
- FreePNGImg

**Nota:** Asegúrate de tener los derechos de uso de las imágenes que utilices.
