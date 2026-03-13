---
title: "Ventana de Contexto"
description: "La memoria a corto plazo del modelo en una conversación"
technicalDefinition: "Es la 'memoria a corto plazo' del modelo en una conversación. Define la cantidad máxima de texto (tokens) que el modelo puede leer, procesar y recordar a la vez sin 'olvidar' el principio del documento o la charla. Si un proyecto excede este límite, la IA empezará a 'olvidar' requisitos previos o a alucinar."
criolloDefinition: "La ventana de contexto es como la memoria de un goldfish, pero en versión pro. El modelo puede leer y recordar una cantidad limitada de texto antes de empezar a olvidarse de las cosas. Si le tirás un texto más largo que el límite, se va a acordar del final pero se le va a borrar el principio. Es como cuando tu vieja te dice 'no me acuerdo qué te iba a decir' después de empezar una oración. Hay modelos que tienen una ventana chiquita (como 4k tokens) y otros que son unos fenomenos (como 200k tokens), pero todos tienen un límite. Superá eso y empezá a rezar porque no te invente macana."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Mensaje 1] --> B[Memoria]
    A --> C[Mensaje 2]
    C --> B
    A --> D[Mensaje N]
    D --> B
    B -->|Dentro del límite| E[Recuerda Todo]
    B -->|Fuera del límite| F[Olvida / Alucina]
    style E fill:#9f9,stroke:#333
    style F fill:#f99,stroke:#333
---
