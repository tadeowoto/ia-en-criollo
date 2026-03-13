---
title: "CI/CD"
description: "Integración y despliegue continuo automático"
technicalDefinition: "CI — Integración Continua: Cada vez que alguien sube código, se compila y se pasan los tests automáticamente. Si algo rompe, se detecta al instante. CD — Entrega/Despliegue Continuo: Si el código pasa los tests, llega a producción solo."
criolloDefinition: "CI/CD es como tener un mecánico automático que cada vez que tocás algo en el auto, lo revisa entero antes de dejarlo salir a la ruta. Si algo está mal, no te deja manejar. Con CI, cada vez que subís código, se compila solo y corre los tests. Si algo falla, te avisa. Con CD, si todo está OK, se despliega a producción sin que nadie toque un botón. Es el guardián de tu producción."
category: "Producción"
mermaidChart: |
  graph TD
    A[Código] --> B[CI: Compila + Tests]
    B -->|Falla| C[Alertar]
    B -->|Pasa| D[CD: Desplegar]
    D --> E[Producción]
    style B fill:#9ff,stroke:#333
    style E fill:#9f9,stroke:#333
---
