---
title: "Release Please"
description: "Automatización de versioning y release notes"
technicalDefinition: "El versionado de software suele sufrir de hastío burocrático. Resolvemos esto mediante el flujo Release Please de Google. Tras cada merge en main: Se crea automáticamente un Release PR, Se actualiza package.json con la nueva versión. Al hacer merge del Release PR: Se crea el tag vX.Y.Z en git, Se publica el GitHub Release."
criolloDefinition: "Release Please es el secretary automático que se ocupa de toda la papelerío de los releases. Antes tenías que actualizar manualmente el número de versión, escribir las release notes, crear los tags en git, todo un lio. Ahora lo hace solo: hace merge en main y él se encarga de todo. Te genera hasta las release notes con IA. Menos laburo para vos, menos errores."
category: "Producción"
mermaidChart: |
  graph TD
    A[Merge a Main] --> B[Release Please]
    B --> C[Release PR]
    C --> D[Merge Release PR]
    D --> E[Tag vX.Y.Z]
    D --> F[GitHub Release]
    D --> G[package.json actualizado]
    style B fill:#9ff,stroke:#333
    style E fill:#9f9,stroke:#333
---
