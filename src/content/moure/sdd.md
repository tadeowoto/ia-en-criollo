---
title: "SDD (Spec-Driven Development)"
description: "Metodología que desplaza el foco de la escritura de código hacia la validación de la intención"
technicalDefinition: "El SDD es la metodología definitiva que devuelve el control al ingeniero. Desplaza el foco de la 'escritura de código' hacia la 'validación de la intención'. En este flujo, el humano actúa como el Validador de Intentos, mientras que el código se convierte en un artefacto transitorio y derivado."
criolloDefinition: "SDD es como cuando en vez de escribir el código vos, te dedicás a revisar que lo que hace la máquina sea lo que vos quisiste. Antes laburabas como un muleto, escribiendo cada línea. Ahora te sentás y decís 'sí, esto está bien, esto no', como el jefe que approvea lo que hacen los demás. Escribís la especificación (qué querés que pase), la IA te genera el código, y vos validás que esté bien. Si algo está mal, se lo mandás de vuelta. El que maneja el negocio ahora sos vos, no la máquina."
category: "Fundamentos"
mermaidChart: |
  graph TD
    A[Especificación] --> B[IA Genera Código]
    B --> C[Humano Valida]
    C -->|Aprobado| D[ Código Listo]
    C -->|Rechazado| E[Volver a B]
    D --> F[Producción]
    style A fill:#f9f,stroke:#333
    style C fill:#9ff,stroke:#333
    style F fill:#9f9,stroke:#333
---
