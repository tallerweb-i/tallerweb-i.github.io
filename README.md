# TWI - Blog

Blog para **TWI** diseñado para ser desplegado en **GitHub Pages**. Utiliza **Jekyll** como generador de sitios estáticos y **Bulma CSS** para un diseño moderno y responsive.

## ✨ Características principales

- **Inicio**: Te damos la bienvenida.
- **Contenidos**: Listado dinámico de todas las publicaciones del blog.
- **FAQ**: Sección de preguntas frecuentes.
- **Diseño Responsive**: Optimizado para dispositivos móviles y escritorio gracias a Bulma.
- **Optimizado para GitHub Pages**: Configuración lista para desplegar sin complicaciones.

## 🛠️ Tecnologías utilizadas

- [Jekyll](https://jekyllrb.com/) - Generador de sitios estáticos.
- [Bulma CSS](https://bulma.io/) - Framework CSS basado en Flexbox (v1.0.0).
- [Liquid](https://shopify.github.io/liquid/) - Motor de plantillas para Jekyll.
- [GitHub Pages](https://pages.github.com/) - Alojamiento gratuito y sencillo.

## 💻 Instalación y ejecución local

### Requisitos previos

#### Instalación de Ruby

Dependiendo de tu sistema operativo, ejecuta los siguientes comandos:

- **Ubuntu / Debian / WSL (Linux):**

```bash
sudo apt update
sudo apt install ruby-full build-essential zlib1g-dev
```

- **macOS (usando [Homebrew](https://brew.sh/)):**

```bash
brew install ruby
```

- **Windows:**
  Descarga e instala [RubyInstaller for Windows](https://rubyinstaller.org/) (se recomienda la versión con DEVKIT).

#### Instalación de Bundler y Node.js

1. Instala **Bundler** para gestionar las gemas de Ruby:

```bash
gem install bundler
```

1. Asegúrate de tener instalado **Node.js** (v18+) y **npm** para los linters.

### Pasos para ejecutar

1. **Clonar el repositorio**:

```bash
git clone https://github.com/tallerweb-i/tallerweb-i.github.io
cd tallerweb-i.github.io
```

1. **Instalar dependencias**:

```bash
bundle install
npm install
```

1. **Ejecutar el servidor local**:

```bash
bundle exec jekyll serve
```

1. **Ver el sitio**:
   Abre tu navegador y visita: `http://localhost:4000`

## 🔍 Calidad del Código (Linters)

Este proyecto utiliza varias herramientas para asegurar la calidad del código:

- **Markdownlint**: Valida el formato de los archivos Markdown.
- **Stylelint**: Valida el código CSS.
- **HTML-Proofer**: Verifica enlaces rotos y HTML válido (se ejecuta tras el build).

### Comandos de validación

- **Validar todo (Markdown y CSS)**:

```bash
npm run lint
```

- **Validar solo Markdown**:

```bash
npm run lint:md
```

- **Validar solo CSS**:

```bash
npm run lint:css
```

- **Validar enlaces y HTML (requiere build previo)**:

```bash
bundle exec jekyll build
bundle exec htmlproofer ./_site --allow-hash-href --check-html --disable-external
```

### Automatización Local (Git Hooks)

Este proyecto incluye un **pre-commit hook**. Cada vez que ejecutes `git commit`, los linters se ejecutarán automáticamente. Si se detectan errores, el commit será rechazado hasta que se corrijan, asegurando que solo subas código de calidad.

## 📝 Estructura del Proyecto

- `_includes/`: Fragmentos reutilizables de HTML (header, footer).
- `_layouts/`: Plantillas maestras del sitio.
- `_posts/`: Directorio donde se deben crear los archivos Markdown para los artículos.
- `_config.yml`: Configuración principal del sitio y navegación.
- `index.md`, `contenidos.md`, `faq.md`: Páginas principales del blog.

---
Creado con ❤️ para TWI.
