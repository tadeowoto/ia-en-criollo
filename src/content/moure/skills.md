---
title: "Skills"
description: "Conocimiento ultra-específico que se le da al agente"
technicalDefinition: "Skills son instrucciones/mejores prácticas que el agente las lee antes de actuar. Archivos SKILL.md + scripts. No siempre se usa. MCPs: Servicios externos, Skills: Conocimiento interno."
criolloDefinition: "Las skills son como los cursos de capacitación que le das al empleado. Le decís 'mirá, cuando tengas que hacer React, usá este manual de estilos; cuando sea Python, seguí estas reglas'. El agente las carga cuando las necesita, no todo el tiempo. Es más prolijo que meter todo en un solo lugar y además optimiza el uso de tokens porque no leés todo el manual si solo vas a hacer una cosita."
category: "Agentes"
mermaidChart: |
  graph TD
    A[Agente] --> B[Necesita Skill?]
    B -->|Sí| C[Cargar Skill Específico]
    B -->|No| D[Seguir Normal]
    C --> E[Ejecutar con Skill]
    style C fill:#9f9,stroke:#333
---
