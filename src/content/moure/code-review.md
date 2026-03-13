---
title: "Code Review Automático"
description: "Agentes IA que revisan cada PR automáticamente"
technicalDefinition: "Cada PR recibe una revisión automática de un agente. El agente revisa: ¿Sigue las convenciones del proyecto? ¿Hay problemas de rendimiento? ¿La lógica tiene sentido? ¿Faltan tests? ¿Hay problemas de seguridad?"
criolloDefinition: "El Code Review Automático es como tener un supervisor virtual que revisa cada cambio antes de que un humano lo mire. El agente te dice 'esto no sigue el estilo', 'aquí falta un test', 'esto puede fallar en este caso'. No reemplaz al reviewer humano, pero te ayuda a pillar los errores antes. Herramientas: CodeRabbit, GitHub Copilot, Cursor Rules."
category: "Producción"
mermaidChart: |
  graph TD
    A[PR Creado] --> B[Agente revisa]
    B --> C[Convenciones]
    B --> D[Rendimiento]
    B --> E[Tests]
    B --> F[Seguridad]
    C & D & E & F --> G[Reporte]
    style B fill:#9ff,stroke:#333
---
