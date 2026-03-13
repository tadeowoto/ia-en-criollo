---
title: "AI-First IDE"
description: "Editores donde el LLM es el núcleo de la arquitectura, no un plugin añadido"
technicalDefinition: "El paradigma AI-First prioriza herramientas donde el LLM es el núcleo de la arquitectura del editor, no un plugin añadido. Características: 1. Contexto completo: El modelo ve todo tu proyecto. 2. Edición multi-archivo: Cambios coordinados. 3. Ejecución real: Comandos, tests y builds. 4. Iteración autónoma: Detectan errores y se auto-corrigen."
criolloDefinition: "Un AI-First IDE es como pasar de un auto que tiene airbag a uno que te maneja solo. Antes el IDE era una máquina de escribir fancy, ahora es un piloto automático que sabe todo lo que pasa en tu proyecto. No solo te ayuda con el código del archivo que estás mirando, no, ve TODO el proyecto, hace cambios en varios archivos a la vez, corre los tests, y si algo se rompe, lo arregla solo. Vos te convertís en el director, no en el que labura."
category: "Agentes"
mermaidChart: |
  graph TD
    subgraph Tradicional
    A[Editor] --> B[Plugin IA]
    end
    subgraph AI-First
    C[IA es el Núcleo] --> D[Proyecto Entero]
    C --> E[Multi-Archivo]
    C --> F[Ejecución Real]
    C --> G[Auto-Corrección]
    end
    style C fill:#9f9,stroke:#333
---
