---
title: "Security Review Automático"
description: "Análisis de seguridad en cada PR con Claude"
technicalDefinition: "La seguridad no es un añadido; es un requisito arquitectónico. Por qué es importante: La IA genera código rápido pero puede introducir vulnerabilidades (SQL injection, XSS, secrets expuestos, dependencias vulnerables). claude-code-security-review es una GitHub Action oficial de Anthropic que analiza cada PR automáticamente."
criolloDefinition: "Security Review es como tener un inspector de seguridad que revise cada cambio antes de que llegue a producción. La IA escribe código a lo loco y capaz que mete vulnerabilidades sin querer. El Security Review te dice 'cuidado, esto es un SQL injection', 'aquí estás exponiendo passwords', 'esta dependencia tiene bugs conocidos'. No lo podés ignorar, es obligatorio."
category: "Producción"
mermaidChart: |
  graph TD
    A[PR] --> B[Security Review]
    B --> C[Análisis Automático]
    C --> D[SQL Injection]
    C --> E[XSS]
    C --> F[Secrets]
    C --> G[Dependencias]
    D & E & F & G --> H[Reporte]
    style B fill:#f99,stroke:#333
---
