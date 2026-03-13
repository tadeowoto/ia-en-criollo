---
title: "Tokens"
description: "Las piezas de Lego en las que el modelo divide el texto"
technicalDefinition: "Son las piezas de Lego en las que el modelo divide el texto (pueden ser palabras enteras, sílabas o letras). Los LLM no leen palabras, leen y calculan tokens, y es la medida que se usa para cobrar su uso."
criolloDefinition: "Los tokens son los pedacitos en los que el modelo parte el texto. No es que lea letra por letra como nosotros, no, capaz que agarra una palabra entera, capaz que una sílaba, capaz que una sola letra. Todo depende de cómo lo hayas entrenado. Y mirá, encima te cobran por esto: cada vez que le tirás texto, se lo partitionan y te pasan el ticket. Es como cuando vas al kiosko y te venden el alfajor por partes: la galletita, el dulce, otra galletita. Cada cosita es un token y cada token sale plata."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A["Hola mundo"] --> B[Tokenizador]
    B --> C["Ho", "la", " mun", "do"]
    C --> D[ embeddings]
    D --> E[Modelo]
    style A fill:#f9f,stroke:#333
    style C fill:#9ff,stroke:#333
---
