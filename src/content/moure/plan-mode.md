---
title: "Plan Mode"
description: "El agente elabora un plan detallado antes de ejecutar cambios"
technicalDefinition: "El agente primero elabora un plan detallado de los cambios que va a hacer, te lo muestra para que lo revises, y sólo ejecuta cuando tú das el OK. Evita cambios destructivos y permite ajustar la estrategia antes de tocar el código."
criolloDefinition: "El Plan Mode es como cuando le decís a alguien 'antes de hacer cualquier cosa, мне escribe todo lo que vas a hacer y mostrámelo'. El agente te hace un plan de ataque, te lo muestra, y vos decidís si está bien o si hay que cambiar algo. Así no hace macanas porque ya le diste el OK antes. Es ideal para laburos grandes donde no querés que te rompa todo sin avisar."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Tarea Compleja] --> B[Agente hace Plan]
    B --> C[Mostrar a Humano]
    C --> D[Humano Aprueba?]
    D -->|Sí| E[Ejecutar]
    D -->|No| F[Modificar Plan]
    F --> B
    E --> G[Done]
    style B fill:#9ff,stroke:#333
    style C fill:#9ff,stroke:#333
---
