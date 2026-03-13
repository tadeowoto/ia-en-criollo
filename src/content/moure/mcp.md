---
title: "MCP (Model Context Protocol)"
description: "Estándar abierto para conectar herramientas externas a la IA"
technicalDefinition: "Cliente MCP: Interfaz estándar para conectar cualquier herramienta. Ventajas: Estándar abierto, Seguridad por diseño, Reutilizable entre IDEs, Ecosistema creciente."
criolloDefinition: "MCP es como un enchufe universal para conectar la IA con otras herramientas. Antes cada cosa era un乱麻 (lío): si querías que la IA use tu base de datos, tu API, tu file system, tenías que hacer un desastre de integraciones medio croatas. Ahora con MCP hay un estándar, un mismo enchufe para todo. Es como el USB-C: una sola entrada para cargar el celu, los earbuds, la notebook."
category: "Agentes"
mermaidChart: |
  graph TD
    A[IA/Agente] --> B[MCP Client]
    B --> C[MCP Server]
    C --> D[Herramientas]
    D --> E[DB]
    D --> F[API]
    D --> G[File System]
    style B fill:#9ff,stroke:#333
    style C fill:#9ff,stroke:#333
---
