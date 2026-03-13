---
title: "Engram"
description: "Sistema de memoria persistente para agentes de IA"
technicalDefinition: "Sistema de memoria persistente para agentes de IA. Go binary, SQLite + FTS5, BM25 search, MCP Server, Agent-agnostic."
criolloDefinition: "Engram es la solución para cuando el agente tiene amnesia. Cada vez que termina una tarea, se olvida de todo y empieza de cero. Con Engram, el agente puede recordar lo que hizo en ejecuciones anteriores, buscar en su propia memoria, y aprender de sus errores. Es como llevar un cuaderno de apuntes: la próxima vez que haga algo similar, puede recurrir a lo que aprendió antes."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Agente hace tarea] --> B[Guarda en Engram]
    B --> C[Memoria Persistente]
    C --> D[Nueva Tarea]
    D --> E[Buscar en Engram]
    E --> F[Usa aprendizaje previo]
    style C fill:#9f9,stroke:#333
---
