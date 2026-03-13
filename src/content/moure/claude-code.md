---
title: "Claude Code"
description: "Herramienta de codificación agéntica de Anthropic en la terminal"
technicalDefinition: "Herramienta de codificación agéntica de Anthropic que vive en tu terminal. Modelos disponibles: Claude Opus (más avanzado), Sonnet y Haiku. Capacidades: Modo Plan, Asincronía, Agent Teams, Integración con Skills y MCP."
criolloDefinition: "Claude Code es como tener un developer virtual en tu terminal que hace el laburo pesado por vos. Le decís 'arreglá los tests que fallan' y él se pone a laburar solo, sin molestarte. Tiene distintos niveles de potencia (Opus es el más capo, Haiku el más económico), un modo plan para cuando necesitás aprobar lo que hace antes de que lo ejecute, y puede delegar tareas a sub-agentes. Es pago, pero hay alternativas open source como OpenCode que hacen cosas similares."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Usuario] --> B[Claude Code]
    B --> C[Modelo]
    C --> D[Herramientas]
    D --> E[Archivos]
    D --> F[Terminal]
    D --> G[MCPs]
    style B fill:#f9f,stroke:#333
    style C fill:#9ff,stroke:#333
---
