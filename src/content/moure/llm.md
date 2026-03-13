---
title: "LLM (Large Language Model)"
description: "Entidad matemática que procesa y predice texto basándose en probabilidades"
technicalDefinition: "Un LLM es una entidad matemática diseñada para procesar y predecir texto/código. Funciona en dos fases: Entrenamiento (ingesta masiva de datos para aprender patrones) y Predicción (probabilidad estadística de la siguiente secuencia de información). No razona, predice basándose en lo aprendido."
criolloDefinition: "Un LLM es como un loro muy sofisticado: le das un choclo de texto enorme, lo estudia hasta el hartazgo, y después te tira lo que considera más probable que siga. No entiende nada, eh, pero tirate una moneda al aire mil veces y vas a ver que aprende los patrones. Es como cuando tu vieja te dice 'ya sé lo que vas a pedir' después de conocerte 20 años. El modelo hace lo mismo, pero con millones de textos."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Texto de Entrada] --> B[Tokenización]
    B --> C[Modelo Predice Próximo Token]
    C --> D[Probabilidad]
    D --> E[Token con Mayor Probabilidad]
    E --> F[Respuesta]
    style A fill:#f9f,stroke:#333
    style F fill:#9ff,stroke:#333
---
