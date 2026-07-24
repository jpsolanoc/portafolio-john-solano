# Portafolio Profesional - John Solano Cabrera

Este repositorio contiene el sitio web y portafolio profesional de **John Solano Cabrera** (Developer Full Stack & Software Architect), diseñado y construido según los requerimientos y datos extraídos directamente de su CV.

El proyecto está creado exclusivamente con **HTML5 semántico, CSS3 moderno y JavaScript Vanilla puro**, lo que permite publicarlo directamente en **GitHub Pages** sin necesidad de instalar dependencias, transpiladores ni procesos de compilación.

---

## 🚀 Características y Destacados

- **Diseño Moderno & Minimalista:** Estética espacial en modo oscuro con acabados en *Glassmorphic*, bordes brillantes, gradientes dinámicos e iconografía.
- **Sin Frameworks ni Dependencias Externas:** 100% código nativo para maximizar velocidad, compatibilidad e independencia.
- **Fondo Interactivo de Partículas:** Implementado mediante `HTML5 Canvas` puro y matemática de conexión entre nodos.
- **Cursor Personalizado Integrado:** Efectos reactivos de seguimiento al pasar sobre botones y elementos interactivos.
- **Efecto de Escritura (Typing Effect):** Rotación de roles profesionales en la portada del sitio.
- **Filtros por Categoría Tecnológica:** Clasificación interactiva del stack (Backend, Frontend, Bases de Datos, DevOps, Datos e IA).
- **Consumo de la API Pública de GitHub:** Carga dinámica de repositorios con estrellas y forks en tiempo real (con fallback en caso de exceder el rate limit).
- **Formulario de Contacto & Mailto Directo:** Validación en cliente y retroalimentación interactiva.
- **Totalmente Responsive & Accesible:** Optimizado para pantallas móviles, tablets y escritorios de gran tamaño.
- **SEO & Meta Etiquetas:** Incluye meta descripciones, Open Graph para redes sociales e IDs semánticos.

---

## 📂 Estructura del Proyecto

```text
portafolio-john-solano/
│── index.html              # Estructura principal en HTML5 semántico
│── css/
│   └── styles.css          # Sistema de diseño, variables CSS y responsive
│── js/
│   └── main.js             # Lógica modular Vanilla JS (Partículas, Typing, API, etc.)
│── assets/
│   ├── images/             # Imágenes y capturas de proyectos destacados
│   ├── icons/              # Favicons e iconos personalizados
│   └── cv.pdf              # Currículum Vitae descargable en PDF
└── README.md               # Documentación y guía de despliegue
```

---

## 💻 Cómo Ejecutarlo Localmente

No se requiere `npm`, `node` ni ningún servidor backend para visualizar el proyecto:

1. Clona o descarga este repositorio en tu equipo.
2. Haz doble clic en el archivo `index.html` para abrirlo en cualquier navegador web moderno (Chrome, Edge, Firefox, Safari).
3. Opcionalmente, puedes utilizar extensiones de servidor local como *Live Server* en VS Code si deseas recarga automática durante la edición.

---

## 🌐 Cómo Desplegarlo en GitHub Pages

Para publicar este portafolio en internet usando tu cuenta de GitHub:

1. Crea un nuevo repositorio público en GitHub (por ejemplo: `portafolio-john-solano` o `jpsolanoc.github.io`).
2. Sube todos los archivos del proyecto a la rama principal (`main` o `master`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - John Solano Portfolio"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/portafolio-john-solano.git
   git push -u origin main
   ```
3. En GitHub, ve a **Settings** > **Pages**.
4. En **Source**, selecciona `Deploy from a branch`.
5. Elige la rama `main` (o `master`) y la carpeta `/ (root)`.
6. Haz clic en **Save**. En unos minutos tu sitio estará en línea en `https://tu-usuario.github.io/portafolio-john-solano`.

---

## 📝 Cómo Personalizar la Información

- **Actualizar datos del CV:** Puedes reemplazar `assets/cv.pdf` por tu PDF actualizado conservando el mismo nombre o ajustando la ruta en `index.html`.
- **Editar Experiencia / Proyectos:** Modifica las tarjetas dentro de `index.html` en las secciones `#experience` y `#projects`. Los marcadores de posición están etiquetados como `[Marcador]`.
- **Integración de Repositorios:** En `js/main.js`, en la función `initGitHubFeed()`, cambia la constante `username` con tu usuario exacto de GitHub.

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Puedes usarlo y modificarlo libremente para tu propio portafolio personal.
