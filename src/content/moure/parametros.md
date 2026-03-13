---
title: "Parámetros"
description: "Las 'conexiones neuronales' del modelo que almacenan el conocimiento"
technicalDefinition: "Son las 'conexiones neuronales' del modelo que almacenan lo que ha aprendido. A mayor número de parámetros (ej. modelos de 70B frente a 1B), mayor es la finura para representar conceptos abstractos y complejos. entrada → multiplicaciones por parámetros → resultado"
criolloDefinition: "Los parámetros son como la memoria de estudio del modelo. Cuantos más parámetros tenga, más capo es para representar ideas complejas. Un modelo de 70 mil millones de parámetros es un crack que se sabe todo, mientras que uno de 1.000 millones es más bien el pibe que está empezando. Es como la diferencia entre tu tío que leyó toda la Biblioteca de Palacio y vos que leíste el resumen de Wikipedia."
category: "Fundamentos"
mermaidChart: |
  graph LR
    A[Entrada] --> B[Capas Neuronales]
    B --> C[Parámetros]
    C --> D[Multiplicaciones]
    D --> E[Salida]
    C -.->|70B| F[Experto]
    C -.->|7B| G[Intermedio]
    C -.->|1B| H[Novato]
    style F fill:#9f9,stroke:#333
    style H fill:#f99,stroke:#333
---
