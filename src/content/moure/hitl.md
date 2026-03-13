---
title: "HITL (Human in the Loop)"
description: "El humano decide en puntos críticos del proceso"
technicalDefinition: "Approval gates, Autonomía gradual, El humano decide."
criolloDefinition: "HITL es cuando no dejás que la IA haga lo que quiera sin supervisión. Le ponés puntos de control: 'antes de hacer esto, pedime permiso'. Es como cuando le das el auto al pibe pero le decís 'primero consultame antes de manejar en la ruta'. La IA hace la mayor parte del laburo, pero en los momentos importantes vos decís si sigue o no. Le das autonomía gradual: al principio approveás todo, después le vas soltando la rienda."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Agente] --> B[Punto de Control]
    B --> C[Humano Decide]
    C -->|Aprueba| D[Seguir]
    C -->|Rechaza| E[Corregir]
    E --> A
    D --> F[Continuar]
    style B fill:#f99,stroke:#333
    style C fill:#9ff,stroke:#333
---
