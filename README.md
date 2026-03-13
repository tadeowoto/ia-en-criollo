# IA en Criollo

Enciclopedia interactiva de Inteligencia Artificial explicada de forma simple y directa, con definiciones técnicas y explicaciones en criollo argentino.

## Origen del Proyecto

Este proyecto está basado en los conceptos del curso de [mouredev](https://moure.dev) sobre Inteligencia Artificial. Cada concepto incluye:
- **Definición técnica**: Explicación formal del concepto
- **Explicación en criollo**: Definición con modismos argentinos para facilitar la comprensión

## Contenido

El sitio cuenta con **25 conceptos** organizados en tres categorías:

### Fundamentos
- LLM (Large Language Model)
- RAG (Retrieval Augmented Generation)
- Tokens
- Ventana de contexto
- Fine-tuning
- Parámetros
- y más...

### Agentes
- Agentes de IA
- Agent.md
- MCP (Model Context Protocol)
- Skills
- Plan Mode
- Engram
- HITL (Human in the Loop)
- y más...

### Producción
- CI/CD
- GitHub Actions
- Testing
- Code Review
- Security Review
- Release Please
- y más...

## Stack Tecnológico

- **Astro 6** - Framework web moderno
- **React** - Componentes interactivos
- **Tailwind CSS 4** - Estilos
- **Mermaid** - Diagramas interactivos
- **ClientRouter** - View transitions para animaciones fluidas

## Características del Sitio

- Diseño estilo mouredev: fondo negro con grid sutil
- Tipografía Montserrat
- Fondos sólidos vibrantes por categoría:
  - Verde para Producción
  - Naranja para Fundamentos
  - Azul para Agentes
- Bordes blancos de 2px
- View transitions para navegación fluida
- Explicaciones en criollo argentino

## Estructura del Proyecto

```
/
├── src/
│   ├── components/
│   │   ├── mindmaps/
│   │   │   └── MindMapViewer.tsx    # Visualizador de diagramas Mermaid
│   │   └── ui/
│   │       ├── BentoCard.astro     # Tarjeta de concepto
│   │       └── BentoGrid.astro      # Grid de tarjetas
│   ├── content/
│   │   └── moure/                   # Contenido markdown (25 conceptos)
│   ├── layouts/
│   │   └── Layout.astro             # Layout principal
│   ├── pages/
│   │   ├── conceptos/
│   │   │   └── [slug].astro         # Página de detalle de concepto
│   │   └── index.astro              # Página principal
│   └── styles/
│       └── global.css               # Estilos globales
├── astro.config.mjs                 # Configuración de Astro
└── package.json
```

## Comandos

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Construir para producción
pnpm build

# Previsualizar build
pnpm preview
```

## Licencia

MIT
