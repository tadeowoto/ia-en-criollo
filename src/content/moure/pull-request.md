---
title: "Pull Request"
description: "Petición formal para integrar código en la rama principal"
technicalDefinition: "Trabajas en tu rama, terminas un cambio y quieres integrarlo en main. Un PR es una petición formal de 'quiero meter este código'. Antes de que entre en main, dos cosas ocurren automáticamente: El CI lanza todos los checks, Otros devs pueden revisar el código."
criolloDefinition: "El Pull Request es como cuando llevás tu trabajo al jefe y le decís 'mirá, esto es lo que hice, aprobame esto para que vaya a producción'. Pero antes de que lo approve, el sistema automáticamente lo revisa (compila, corre tests) y otros devs pueden mirarlo y decir 'che, esto está mal'. Si algo falla, no entra. Main nunca recibe código roto."
category: "Producción"
mermaidChart: |
  graph TD
    A[Rama de trabajo] --> B[Crear PR]
    B --> C[CI: Checks automáticos]
    C -->|Falla| D[PR Bloqueado]
    C -->|Pasa| E[Code Review]
    E -->|Comentarios| F[Corregir]
    F --> B
    E -->|Aprueba| G[Merge a Main]
    style B fill:#9ff,stroke:#333
    style G fill:#9f9,stroke:#333
---
