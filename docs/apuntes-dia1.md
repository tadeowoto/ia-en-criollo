## Apuntes

# Curso de

# Desarrollo

# con IA

## DE 0 A PRODUCCIÓN

**DÍA 1**

## Índice

- El Nuevo Paradigma del Sector Tecnológico
  - Realidad del Sector en
  - SWE-Bench verificado
  - ¿Cuál es el impacto real de la IA?
  - Las claves
  - ¿Qué pasa con los despidos?
  - Los datos
  - La realidad
  - Los problemas
- Fundamentos Técnicos de los Modelos de Lenguaje (LLM)
  - Conceptos clave
  - Elección de modelo
- Ingeniería de Prompts de alto valor
  - Análisis estructural del "Prompt Perfecto"
  - El mal prompt
  - El buen prompt
- Fine-tuning
- Metodologías de Aprendizaje y Recuperación (RAG)
  - IA para estudiar
- Vibe coding vs. Ingeniería de software
- La manera de Programar está cambiando muy rápido...
- La nueva forma de programar con IA
- Los Agentes
- MultiAgentes: Git Worktrees
- La Ventana de Contexto
- Controlar el Contexto es clave para ser eficientes
  - Tipos de metodologías con Spec-Driven Development
- Herramientas y Flujo de Trabajo Agéntico
- Conclusiones
- Súmate a nuestro directo del día

## El Nuevo Paradigma del Sector Tecnológico

### Realidad del Sector en

La industria del software ha consolidado una transformación estructural donde la
Inteligencia Artificial ha dejado de ser un accesorio para convertirse en el motor
central de la competitividad.
Para el Arquitecto de Software moderno, la IA no es un simple "copiloto", sino una
infraestructura que redefine el Ciclo de Vida del Desarrollo (SDLC). No se trata de
escribir código a mayor velocidad, sino de liderar un ecosistema donde la
ejecución manual se delega a modelos generativos, mientras el humano asume
la responsabilidad del diseño, la integridad y la escalabilidad del sistema.
La magnitud de este cambio está respaldada por métricas de mercado críticas
recopiladas por **Google** , **Microsoft** y **GitHub** :

### SWE-Bench verificado

Un subconjunto verificado de 500 problemas de ingeniería de software de
problemas reales de GitHub, validados por anotadores humanos para evaluar la
capacidad de los modelos de lenguaje para resolver problemas de codificación
del mundo real mediante la generación de parches para bases de código
Python.
https://llm-stats.com/benchmarks/swe-bench-verified

### ¿Cuál es el impacto real de la IA?

La IA ha reconfigurado cuatro dimensiones críticas de nuestra profesión:

### Las claves

```
● Crear software no es programar.
● Especializarse ya no es suficiente.
● La IA no puede dominarte.
● Utilizar IA no es opcional.
```

### ¿Qué pasa con los despidos?

Es imperativo analizar con rigor el fenómeno de los despidos masivos. La realidad
del mercado dicta que muchas empresas han utilizado la "excusa de la IA" para
realizar reajustes estructurales tras la sobrecontratación del periodo COVID.
Sin embargo, paradójicamente, existe una escasez de profesionales cualificados.
El mercado no demanda usuarios de chat, sino arquitectos y orquestadores con
fundamentos de ingeniería inquebrantables.
Como afirma Andrew Ng, líder en el ámbito de la IA en Stanford: " **_Aconsejar a
otros que dejen de aprender a escribir código porque la IA lo va a automatizar
será recordado como uno de los peores consejos profesionales de la historia_** ".
La programación sigue siendo el lenguaje del control; la IA es simplemente el
motor de ejecución.
La necesidad de adaptación es inminente, pero esta solo es posible si se
dominan los pilares técnicos que sostienen esta tecnología.

### Los datos

**Entonces la IA no me va a quitar el trabajo como programador... Eso
depende de ti**

### La realidad

### Los problemas

## Fundamentos Técnicos de los Modelos de Lenguaje (LLM)

Para el arquitecto de software moderno, entender "qué hay bajo el capó" de un
LLM no es opcional. Es la única forma de evitar el "vibe coding" (programar por
intuición superficial) y convertirse en un piloto capaz de diagnosticar y optimizar
el rendimiento de los modelos en producción.

### Conceptos clave

**LLM (Large Language Model)** : Entidad matemática diseñada para procesar y
predecir texto/código. Funciona en dos fases: **Entrenamiento** (ingesta masiva de
datos para aprender patrones) y **Predicción** (probabilidad estadística de la
siguiente secuencia de información). No razona, predice basándose en lo
aprendido.
**Parámetros:** Son las "conexiones neuronales" del modelo que almacenan lo que
ha aprendido. A mayor número de parámetros (ej. modelos de 70B frente a 1B),
mayor es la finura para representar conceptos abstractos y complejos.
entrada → multiplicaciones por parámetros → resultado
Más parámetros = más capacidad de representar conocimiento
https://artificialanalysis.ai/models/open-source/large

**Tokens:** Son las piezas de Lego en las que el modelo divide el texto (pueden ser
palabras enteras, sílabas o letras).
Los LLM no leen palabras, leen y calculan tokens, y es la medida que se usa para
cobrar su uso.
https://platform.openai.com/tokenizer
**Costes:** Lo que cuesta cada vez que genera una respuesta, normalmente
cobrado por número de tokens.
https://developers.openai.com/api/docs/pricing
**Ventana de Contexto:** Es la "memoria a corto plazo" del modelo en una
conversación. Define la cantidad máxima de texto (tokens) que el modelo puede
leer, procesar y recordar a la vez sin "olvidar" el principio del documento o la
charla. Si un proyecto excede este límite, la IA empezará a "olvidar" requisitos

previos o a alucinar, lo que hace indispensable una gestión estratégica de la
información enviada al modelo.
https://artificialanalysis.ai/models#context-window
**Multimodalidad** : Un modelo multimodal puede "ver" imágenes, "escuchar" audios,
analizar vídeos.
**Latencia:** Es el tiempo de espera. Se mide desde que pulsas "Enviar" hasta que el
modelo responde el primer token.
**Alucinaciones:** Es el mayor defecto de los LLM. Ocurre cuando el modelo no sabe
la respuesta y se inventa información.
**Razonamiento vs. Rapidez:** Diferencia entre modelos convencionales y los
nuevos modelos de razonamiento que pausan, planifican y verifican
internamente sus pasos lógicos antes de darte la respuesta final.
**Inteligencia:** Es la capacidad de un sistema para comprender información,
razonar sobre ella, aprender patrones y generar respuestas o acciones útiles
para resolver tareas.
https://artificialanalysis.ai/models#intelligence

### Elección de modelo

La soberanía de los datos y la eficiencia de los recursos obligan al ingeniero a
decidir entre dos ecosistemas de ejecución:
**Ecosistema Local**
Permite ejecutar modelos **Open-Source** directamente en la infraestructura
propia, garantizando privacidad absoluta y eliminando costos por uso.
● **LM Studio** : Interfaz visual para configurar y descargar modelos como
Llama o Qwen, permitiendo ajustar parámetros de ejecución localmente.
● **Ollama** : Herramienta de terminal optimizada para gestionar modelos
abiertos, ideal para flujos de trabajo integrados en entornos de desarrollo
Linux/macOS.
**Comparativa de Privacidad y Estrategia**
● **Modelos Privativos (Cloud)** : Ofrecen potencia de vanguardia y ventanas
de contexto más amplias, pero implican el envío de datos a servidores de
terceros, lo que puede ser un riesgo en entornos corporativos sensibles. Ej.
GPT-5.4, Claude Sonnet 4.6, Gemini.
● **Modelos Abiertos (Local)** : Son la opción preferida para el manejo de lógica
propietaria o datos sensibles, permitiendo una personalización total sin
dependencia de APIs externas.
https://artificialanalysis.ai/leaderboards/models
https://openrouter.ai/rankings
https://ollama.com/search
https://lmstudio.ai/models

## Ingeniería de Prompts de alto valor

La calidad del software que entrega una IA es un reflejo exacto de la arquitectura
de la instrucción suministrada. El axioma "Garbage in, Garbage out" nunca ha
sido tan vigente como en la era de los LLM.

### Análisis estructural del "Prompt Perfecto"

Una instrucción profesional debe articularse bajo cinco ejes:

1. **Rol (¿Quién soy?)** : Define el nivel de experiencia y la especialidad que
   quieres que asuma la IA.
2. **Contexto (¿Dónde estamos?)** : Explica de qué trata el proyecto, tecnologías
   y cuál es el problema general.
3. **Tarea exacta (¿Qué necesitas?)** : Sé específico. En lugar de pedir un
   "sistema" algo concreto.
4. **Restricciones o Reglas (¿Qué límites hay?)** : Indica convenciones y
   estándares.
5. **Formato de salida (¿Cómo lo quieres?)** : Cómo quieres recibir la
   información.

### El mal prompt

**_"Haz un código para un login en Python."_**
● No hay contexto: No sé si es para una web, una app de consola o un
microservicio.

```
● No hay tecnologías específicas: Podría usar Flask, Django, FastAPI o Python
puro.
● No hay reglas de seguridad: Podría darte un código que guarde las
contraseñas en texto plano (una pésima práctica).
● El modelo tendrá que "adivinar" lo que quieres, y probablemente fallará en
integrarse con tu proyecto.
```

### El buen prompt

**[1. Rol]**
Actúa como un desarrollador backend Senior especializado en ciberseguridad.
**[2. Contexto]**
Estoy construyendo una API REST para un e-commerce usando Python 3.10.
**[3. Tarea]**
Necesito que escribas un endpoint para el login de usuarios.
**[4. Restricciones]**
El endpoint debe estar hecho con el framework FastAPI. Debe recibir un email y
una contraseña, validar las credenciales simulando una consulta a una base de
datos PostgreSQL y devolver un token JWT. Asegúrate de incluir el manejo de
errores (por ejemplo, devolver un error 401 si las credenciales fallan) y usa
contraseñas hasheadas con bcrypt.
**[5. Formato]**
Devuélveme únicamente el bloque de código bien comentado, sin explicaciones
previas ni introducciones.
https://platform.openai.com/chat
https://aistudio.google.com

## Fine-tuning

Es elegir un modelo general (que sabe de todo un poco) y darle un
entrenamiento extra con ejemplos muy específicos para que se vuelva un
experto total en una sola tarea, como redactar contratos legales o escribir código
en un lenguaje concreto.

## Metodologías de Aprendizaje y Recuperación (RAG)

La Generación Aumentada por Recuperación (RAG) es el "Guardrail of Truth"
(Guardarraíl de la Verdad) de la IA. Permite anclar el conocimiento del modelo a
documentos específicos, eliminando alucinaciones y forzando a la IA a operar
dentro de una base de conocimiento verificada.

### IA para estudiar

**Optimización del Estudio con NotebookLM**
NotebookLM representa la cúspide del uso de RAG para el aprendizaje activo.
Con NotebookLM, tú decides cuáles son las fuentes de información (vídeos de
YouTube, documentación técnica, PDFs, sitios web), acotando el conocimiento de
la IA para obtener respuestas precisas y confiables.
**Guía Paso a Paso para Dominar NotebookLM
Paso 1:** Crea tu Cuaderno de Conocimiento
El primer paso es el más sencillo: **crear un nuevo cuaderno en NotebookLM**. Al
hacerlo, te encontrarás con un espacio completamente vacío. Este cuaderno es
tu "lienzo en blanco", un entorno de IA donde tú, y solo tú, tienes el control total.

**Paso 2:** Alimenta tu IA con Fuentes Confiables
Ahora es el momento de añadir las " **fuentes** " que conformarán la base de
conocimiento de tu IA. NotebookLM es increíblemente versátil y te permite añadir
información de diversos formatos.
● Videos de YouTube: Pega un enlace y la IA procesará la transcripción
completa.
● Sitios Web: Proporciona una URL para que analice el contenido de una
página.
● Documentos de Google Drive: Conecta tu cuenta y añade textos,
presentaciones, etc.
● Archivos PDF y de Texto: Sube documentos directamente desde tu
ordenador.
Una vez que tus fuentes están cargadas, comienza la verdadera magia: el
diálogo inteligente con tus datos.
**Paso 3:** Dialoga con tus datos a través del Chat
Con tus fuentes listas, puedes empezar a hacer preguntas en el chat. La IA
responderá basándose exclusivamente en la información que le proporcionaste.
La característica más importante de estas respuestas son las **citas numeradas**
que aparecen junto a cada afirmación. Estos números **[1]** , **[2]** , etc., son enlaces
que te llevan al punto exacto de la fuente (ya sea el minuto de un video o el
párrafo de una web) de donde se extrajo la información. Esto elimina por
completo las alucinaciones y te da total confianza en la respuesta.

**Paso 4:** Otras herramientas de NotebookLM
NotebookLM va mucho más allá de un simple chat. Ofrece un conjunto de
herramientas diseñadas para transformar el consumo pasivo de datos en una
experiencia de aprendizaje activa. Estas funciones se adaptan a diferentes estilos
y situaciones, permitiéndote sintetizar la información de formas innovadoras.
Herramienta Descripción Beneficio para el Aprendizaje
**Mapa Mental** Organiza visualmente los
conceptos clave, características
y recursos de cada lenguaje.
Te permite comparar de un solo
vistazo las estructuras de
ambos lenguajes, facilitando la
identificación de similitudes y
diferencias.
**Resumen de
Video/Audio**
Genera un podcast o un video
corto (ej. de 5 minutos) que
resume toda la información de
las fuentes.
Perfecto para repasar
conceptos clave mientras viajas
o haces otras actividades.
Condensa horas de material en
un formato fácil de consumir.
**Tarjetas
Didácticas
(Flashcards)**
Crea automáticamente una
baraja de tarjetas con
preguntas y respuestas sobre
los conceptos fundamentales
(ej. "68 tarjetas para conceptos
clave").
Ideal para reforzar el
aprendizaje activo y
autoevaluar tu conocimiento
sobre los temas más
importantes de cada
tecnología.
**Cuestionario** Genera una prueba formal (ej.
de 15 preguntas) para evaluar
tu comprensión sobre el
material cargado.
Te ayuda a medir de manera
objetiva cuánto has aprendido y
a identificar las áreas que
necesitas reforzar antes de
tomar una decisión.

## Vibe coding vs. Ingeniería de software

```
● Vibe coding: programar guiándose por intuición y ayuda de IA para
generar código rápido.
● Ingeniería de software: diseñar y construir software de forma sistemática
con arquitectura, control, pruebas y mantenimiento a largo plazo.
```

## La manera de Programar está cambiando muy rápido...

En menos de 3 años...
● Utilizamos la IA con el autocompletado.
● Fueron apareciendo herramientas que cada vez generaban más código, la
revolución de las CLI (Claude, OpenCode).
● La época multiagente: Múltiples IA trabajando en paralelo

## La nueva forma de programar con IA

```
● Cada vez las especificaciones claras cobran más importancia.
● Son la forma en la que nos comunicamos con la IA.
● Empezamos con técnicas de prompting, para acabar llegando al
Spec-Driven Development.
```

## Los Agentes

```
● Un agente de IA es un sistema que puede percibir, decidir y actuar para
cumplir un objetivo.
● Utiliza modelos de IA (LLMs) para razonar sobre qué hacer.
● Puede usar herramientas externas (APIs, bases de datos, código).
● Opera de forma semi-autónoma o autónoma.
```

## MultiAgentes: Git Worktrees

En entornos multi-agente, surge el problema de la concurrencia: múltiples IAs
intentando mutar los mismos archivos simultáneamente.
La solución arquitectónica son los **Git Worktrees**.
Permiten que cada agente trabaje en una carpeta física independiente vinculada
a diferentes ramas, eliminando las colisiones de agentes y permitiendo una
orquestación asíncrona y segura.

## La Ventana de Contexto

Al igual que los humanos, las IA pueden perder el foco, e incluso olvidarse de
ciertas cosas.

**La memoria de las IA, aunque grande, es limitada.**
La IA a veces "simplifica" el contexto, lo que se conoce como Compresión de
Contexto. Algunos ejemplos: Summarization, Sliding Windows, Compresión
Jerárquica e incluso Guardados en Memoria.

## Controlar el Contexto es clave para ser eficientes

Para utilizar la IA en sus máximas capacidades, podemos realizar distintas
técnicas para gestionar el contexto en proyectos tanto grandes como pequeños.
Una de las metodologías que está apareciendo es el **Spec-Driven Development**
( **SDD** ).
El **SDD** es la metodología definitiva que devuelve el control al ingeniero. Desplaza
el foco de la "escritura de código" hacia la "validación de la intención". En este
flujo, el humano actúa como el Validador de Intentos, mientras que el código se
convierte en un artefacto transitorio y derivado.

### Tipos de metodologías con Spec-Driven Development

**Spec First:** Nosotros definimos los requerimentos y la IA genera el código. Para
nuevos desarrollos, repetimos el proceso.

**Spec Anchored:** Los requerimentos y los documentos de diseño evolucionan con
el código, la propia IA los actualiza. Son documentos vivos.
**Spec As Source** : Nosotros "desarrollamos" en el requerimento, todo el código es
autogenerado y no se espera que un humano lo edite directamente.

## Herramientas y Flujo de Trabajo Agéntico

Las herramientas " **AI-First** " están liderando la transición hacia un desarrollo
donde el código desaparece de la vista principal del ingeniero.
**Evaluación de Ecosistemas
Cursor:** Editor pionero que integra un "modo agente" capaz de leer
el contexto completo del repositorio y proponer cambios
estructurales, no solo líneas sueltas.

```
Claude Code (CLI) : La revolución de la terminal agéntica. Permite al
desarrollador delegar tareas complejas (ej. "ejecuta los tests y
arregla lo que falle") directamente desde el prompt de la terminal.
Kiro : Especializado en SDD, divide el flujo en Requerimientos, Diseño y
Tareas, forzando al desarrollador a pensar antes de ejecutar.
Codex y Antigravity : Herramientas que apuntan a la desaparición
visual del código. El desarrollador interactúa con especificaciones
de alto nivel mientras la IA gestiona los archivos de
implementación en segundo plano.
```

## Conclusiones

Las herramientas son efímeras; los fundamentos son permanentes.
El éxito en 2026 no depende de qué IA uses, sino de tu capacidad para mantener
la arquitectura, las pruebas y el mantenimiento por encima del ruido tecnológico.
El control final siempre pertenece al profesional.
