---
title: "RAG (Retrieval Augmented Generation)"
description: "Técnica para anclar el conocimiento del modelo a documentos específicos"
technicalDefinition: "La Generación Aumentada por Recuperación (RAG) es el 'Guardrail of Truth' (Guardarraíl de la Verdad) de la IA. Permite anclar el conocimiento del modelo a documentos específicos, eliminando alucinaciones y forzando a la IA a operar dentro de una base de conocimiento verificada."
criolloDefinition: "RAG es como cuando le das a la IA los papelitos con la respuesta antes de preguntarle. Así no anda inventando macana, porque tiene la info right there, black on white. Le ponés los documentos, la IA los lee, y después te responde basadas en eso, no en lo que se inventó. Es como cuando tu vieja te dice 'mirá, te doy la receta, seguila y no me inventes nada'. Si no le das los papelitos, te puede decir cualquier disparate."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Usuario Pregunta] --> B[Retrieval]
    B --> C[Base de Datos]
    C --> D[Documentos Relevantes]
    D --> E[Contexto]
    E --> F[Modelo LLM]
    F --> G[Respuesta Fundamentada]
    style C fill:#9ff,stroke:#333
    style G fill:#9f9,stroke:#333
---
