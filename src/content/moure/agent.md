---
title: "AGENT.md"
description: "Archivo que actúa como system prompt persistente para tu proyecto"
technicalDefinition: "Archivos de texto que actúan como system prompts persistentes para tu proyecto. Para evitar el ruido y la ineficiencia, el agent.md no debe exceder las 500 líneas."
criolloDefinition: "El AGENT.md es como dejarle una notita al nuevo empleado con todas las reglas del laburo. 'Acá se hace así, esto no se toca, seguí este formato'. El agente lo lee cada vez que entra al proyecto y sabe cómo comportarse. Ahora, si le escribís un libro entero, no te va a hacer caso de nada. Mantenelo cortito, máximo 500 líneas, si no se pierde en el medio."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Agente Entra al Proyecto] --> B[Lee agent.md]
    B --> C[Reglas del Proyecto]
    C --> D[Comportamiento]
    D --> E[Sigue las Reglas]
    style B fill:#9ff,stroke:#333
    style C fill:#9f9,stroke:#333
---
