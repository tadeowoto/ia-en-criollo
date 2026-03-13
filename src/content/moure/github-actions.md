---
title: "GitHub Actions"
description: "Herramienta de CI/CD integrada en GitHub"
technicalDefinition: "La herramienta de CI/CD integrada en GitHub — no necesitas nada externo. Cómo funciona: creas un archivo .yml en .github/workflows/, definís cuándo se ejecuta (en cada PR, en cada push...), GitHub levanta una máquina virtual y ejecuta tus pasos."
criolloDefinition: "GitHub Actions es el robot que hace todo el trabajo pesado por vos. No necesitás instalar nada, ya está en GitHub. Le decís 'cada vez que alguien mande un PR, quiero que corran los tests y el linter', y él lo hace solo en una máquina virtual. Le tirás un archivo yml con los pasos, y el机器人 se pone a laburar. Si algo falla, te avisa y bloqua el PR."
category: "Producción"
mermaidChart: |
  graph TD
    A[Push/PR] --> B[GitHub Actions]
    B --> C[Workflow .yml]
    C --> D[Steps]
    D --> E[Install]
    D --> F[Lint]
    D --> G[Test]
    E & F & G --> H[Resultado]
    style B fill:#9ff,stroke:#333
---
