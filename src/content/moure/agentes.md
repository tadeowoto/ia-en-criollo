---
title: "Agentes de IA"
description: "Sistemas que pueden percibir, decidir y actuar para cumplir un objetivo"
technicalDefinition: "Un agente de IA es un sistema que puede percibir, decidir y actuar para cumplir un objetivo. Utiliza modelos de IA (LLMs) para razonar sobre qué hacer. Puede usar herramientas externas (APIs, bases de datos, código). Opera de forma semi-autónoma o autónoma."
criolloDefinition: "Un agente es como un empleado virtual que no necesita que le digas cada paso. Le das un objetivo ('arreglá los tests que fallan') y él solo se pone a laburar: lee archivos, ejecuta comandos, ve qué sale mal, lo intenta de nuevo. Es como un pibe en el laburo que cuando le decís 'terminá esto' no te pregunta cada 5 minutos qué hacer. Ahora, si es medio autnomous o no, depende de cuánto margen le des. Puede ser el empleado modelo o el que hace cualquier cosa si no lo vigilás."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Objetivo] --> B[Percibir]
    B --> C[Decidir]
    C --> D[Actuar]
    D --> E[Herramientas]
    E -->|API| F[Servicios]
    E -->|Código| G[Archivos]
    E -->|BD| H[Base de Datos]
    D -->|Resultado| I[Objetivo Cumplido]
    style A fill:#f9f,stroke:#333
    style I fill:#9f9,stroke:#333
---
