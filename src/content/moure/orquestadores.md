---
title: "Orquestadores Multi-Agente"
description: "Coordinación de múltiples agentes para tareas complejas"
technicalDefinition: "El orquestador NUNCA hace trabajo real. Solo coordina. Niveles: 1) Basic Subagentes: Task tool nativo. 2) Agent Teams Lite: Markdown puro, zero dependencies. 3) Full Agent Teams: DAG completo con fases."
criolloDefinition: "Los orquestadores son como el director de una orquesta, pero para IAs. Un agente solo puede hacer una cosa a la vez, pero si necesitás hacer varias cosas en paralelo, necesitás un director que choree a cada uno. El orquestador no hace el laburo, solo coordina: a vos te dice qué van a hacer los sub-agentes, cuándo, y después une todo. Es como cuando contratas un manager para un equipo de desarrollo."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Orquestador] --> B[Agente 1]
    A --> C[Agente 2]
    A --> D[Agente 3]
    B --> E[Resultado 1]
    C --> F[Resultado 2]
    D --> G[Resultado 3]
    E & F & G --> H[Unión de Resultados]
    style A fill:#f9f,stroke:#333
    style H fill:#9f9,stroke:#333
---
