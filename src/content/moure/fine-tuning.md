---
title: "Fine-tuning"
description: "Entrenamiento extra a un modelo general para que sea experto en una tarea específica"
technicalDefinition: "Es elegir un modelo general (que sabe de todo un poco) y darle un entrenamiento extra con ejemplos muy específicos para que se vuelva un experto total en una sola tarea, como redactar contratos legales o escribir código en un lenguaje concreto."
criolloDefinition: "El fine-tuning es como cuando agarrás un chancho y le enseñás a hacer una sola cosa re bien, en vez de tener un chancho que hace cualquier cosa mediocre. Tomás un modelo que sabe de todo (medio pelo) y le das un entrenamiento extra con ejemplos muy específicos. Listo, ahora es el capo supreme en eso: capaz de escribir contratos legales que ni el escribano entiende, o código en un lenguaje que ni el compilador se anima a tocar. Es como mandarlo a una especialización en la facu, pero para IAs."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Modelo General] --> B[Entrenamiento Extra]
    B --> C[Ejemplos Específicos]
    C --> D[Modelo Especializado]
    D -->|Contratos| E[Abogado IA]
    D -->|Código Python| F[Python Expert]
    D -->|Medicina| G[Doctor IA]
    style A fill:#f9f,stroke:#333
    style D fill:#9f9,stroke:#333
---
