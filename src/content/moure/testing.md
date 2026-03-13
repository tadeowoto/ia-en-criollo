---
title: "Testing"
description: "La red de seguridad que verifica que el código generado por IA funciona"
technicalDefinition: "Generar código con IA ≠ validar código. Sin tests, la IA construye sobre arena. La IA genera código rápido. Sin tests, cada cambio es una apuesta: ¿Sigue funcionando el login? ¿Rompí algo? ¿El código nuevo hace lo que yo creo que hace?"
criolloDefinition: "Los tests son como el seguro del auto: esperás no usarlos, pero cuando los necesitás, te salvan el cuero. La IA te genera código a lo loco, pero si no tenés tests, no sabés si lo que hace está bien o si rompiste algo que funcionaba. Escribís los tests primero (TDD) o después, pero tenés que tenerlos. Le pedís a la IA que te los escriba, pero vos definís qué casos de uso importan para tu negocio."
category: "Producción"
mermaidChart: |
  graph TD
    A[Código IA] --> B[Tests]
    B -->|Pasan| C[Listo]
    B -->|Fallan| D[Arreglar]
    D --> A
    style B fill:#9ff,stroke:#333
    style C fill:#9f9,stroke:#333
---
