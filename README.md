# 🎵 NoteGuessr

Una aplicación React para aprender y practicar el reconocimiento de notas musicales en el pentagrama.

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Ejecutar en desarrollo

```bash
npm run dev
```

### Construir para producción

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
noteguessr/
├── src/
│   ├── components/
│   │   ├── NoteGame.jsx      # Componente principal del juego
│   │   └── NoteGame.css      # Estilos del juego
│   ├── App.jsx               # Componente principal de la app
│   ├── App.css               # Estilos de la app
│   ├── main.jsx              # Punto de entrada
│   └── index.css             # Estilos globales
├── public/
│   └── notes/                # Carpeta para las imágenes de notas
│       ├── do.png
│       ├── re.png
│       ├── mi.png
│       ├── fa.png
│       ├── sol.png
│       ├── la.png
│       └── si.png
├── index.html
├── package.json
└── vite.config.js
```

## 🎮 Cómo Funciona

1. La aplicación muestra una nota musical aleatoria del pentagrama (en clave de sol o clave de fa)
2. Se indica qué clave se está usando (Sol o Fa)
3. El usuario debe seleccionar el nombre correcto de la nota con su octava (ej: Do4, Re5, Mi3, etc.)
4. Si la respuesta es correcta, se muestra un mensaje de éxito y se carga una nueva nota automáticamente
5. Si es incorrecta, se muestra un mensaje de error indicando la respuesta correcta y se permite reintentar

## 🖼️ Imágenes de Notas

Para que la aplicación funcione completamente, necesitas colocar las imágenes de las notas musicales en la carpeta `public/notes/` con los siguientes nombres:

### Clave de Sol:
- `do4.png`, `re4.png`, `mi4.png`, `fa4.png`, `sol4.png`, `la4.png`, `si4.png`
- `do5.png`, `re5.png`, `mi5.png`, `fa5.png`, `sol5.png`, `la5.png`

### Clave de Fa:
- `mi2.png`, `fa2.png`, `sol2.png`, `la2.png`, `si2.png`
- `do3.png`, `re3.png`, `mi3.png`, `fa3.png`, `sol3.png`, `la3.png`, `si3.png`

**Total: 25 notas** (13 en clave de sol + 12 en clave de fa)

Cada imagen debe mostrar la nota correspondiente en un pentagrama con su clave correspondiente.

## 🎨 Características

- ✅ Selección aleatoria de 25 notas diferentes
- ✅ Soporte para clave de sol y clave de fa
- ✅ Indicador visual de la clave actual
- ✅ Interfaz intuitiva y moderna
- ✅ Sistema de puntuación y contador de intentos
- ✅ Mensajes de retroalimentación visual (correcto/incorrecto)
- ✅ Animaciones suaves
- ✅ Diseño responsive
- ✅ Botones con scroll para todas las opciones de notas

## 🛠️ Tecnologías

- React 18
- Vite
- CSS3

## 📝 Notas

Si las imágenes no están disponibles, la aplicación mostrará un placeholder indicando qué imagen se espera. Esto permite desarrollar y probar la aplicación incluso sin las imágenes finales.

