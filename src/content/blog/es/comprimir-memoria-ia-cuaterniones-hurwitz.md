---
title: "Comprimir la memoria de un modelo de IA con geometría de 1896"
subtitle: "Un repositorio de 18 millones de líneas me llevó a probar una idea en código real. El primer prototipo falló 3.84 veces; arreglarlo redujo la memoria 6.4 veces."
excerpt: "Qué pasó cuando tomé una construcción matemática de un repositorio reciente y la probé contra modelos reales de inteligencia artificial en mi Mac: el tropiezo inicial, el giro hacia los cuaterniones de Hurwitz y por qué me emociona aportar una pieza pequeña en esta frontera."
date: 2026-12-29
readMinutes: 7
tags:
  - Inteligencia artificial
  - Matemáticas
  - Ingeniería
---

## Sesenta años después de una carta

En enero de 1967, Robert Langlands, un matemático de treinta años en Princeton, le mandó a André Weil una carta escrita a mano de diecisiete páginas. En el primer párrafo le propuso leerla como pura especulación y, si no le convencía, tirarla al cesto de basura que tenía cerca (Langlands, 1967). Esa carta abrió el Programa de Langlands, una red de puentes entre ramas enteras de las matemáticas.

El 29 de diciembre de 2026 apareció en GitHub un repositorio llamado `constantterm/gln` con más de 18.1 millones de líneas en 129,496 archivos, firmado `12/25/66–12/25/26`. La conversación pública giró en torno a sus afirmaciones sobre teoremas abiertos. A mí me llamó la atención otra cosa: estamos en la frontera de la innovación, y lo que empieza como matemática pura ya abre ramas nuevas en las ciencias computacionales.

Quise probar si una pieza concreta de ese material funcionaba fuera del papel, sobre modelos reales de inteligencia artificial en mi Mac. Me parece un proyecto de alto impacto y me emociona ser parte, aunque sea de una forma tan pequeña, del avance de las ciencias computacionales.

## El cuello de botella de la memoria

Cuando le pides a un modelo de lenguaje que lea un contrato largo o siga una conversación extensa, el límite práctico suele ser la memoria. Para generar cada palabra nueva sin recalcular todo el texto anterior, el modelo guarda dos tablas internas por cada palabra que leyó: las llaves (*keys*) y los valores (*values*). A esa memoria de trabajo se le llama caché KV (*KV-cache*).

Mientras más largo es el texto, más crece esa caché. En un modelo compacto como `SmolLM2-1.7B` de Hugging Face, leer 4,096 tokens en precisión estándar de 16 bits (`FP16`) consume 805.3 megabytes solo en memoria de contexto, aparte de los pesos del modelo. Comprimir esa memoria sin dañar las respuestas permite contextos mucho más largos en el mismo hardware.

Conviene hacer una distinción clara desde el inicio. En `constantterm/gln` conviven dos capas distintas. La capa superior depende de que todas sus demostraciones globales sean válidas, algo que la comunidad matemática tardará años en revisar. La capa inferior (`GaussianModel` y la aritmética de cuaterniones enteros) es andamiaje constructivo que funciona hoy mismo, con independencia de si el resto del repositorio se sostiene. Me concentré únicamente en esa capa comprobable.

La meta fue comprimir la caché KV en memoria real de 16 bits por número a exactamente 2.500 bits (6.40 veces menos memoria) sin reentrenar ningún modelo, y medirla frente a métodos serios con el mismo presupuesto exacto de bytes.

## El primer prototipo falló 3.84 veces

El repositorio incluía una primitiva llamada `ChargedBits`, basada en registros binarios simétricos y tablas reversibles de cuatro bits. Armé un primer prototipo (`ChargedBits-v0`) y lo probé sobre `Qwen2.5-0.5B-Instruct`, un modelo abierto de Alibaba. En pruebas sintéticas con distribuciones limpias lucía bien. Al tocar un modelo real se estrelló.

Para que la comparación fuera justa, implementé en el mismo presupuesto de 2.500 bits a `KIVI-2bit`, el método de referencia publicado en ICML 2024 para comprimir cachés KV a dos bits (Liu et al., 2024). Al medir el error de reconstrucción sobre las llaves reales de las 24 capas de `Qwen2.5-0.5B`, mi primer prototipo tuvo un error 3.84 veces mayor que el de KIVI (0.1809 frente a 0.0471). En pruebas de contexto largo, apenas acertó 12 de 60 intentos.

Habría sido fácil abandonar el experimento o buscar un caso artificial donde el prototipo ganara. Decidí abrir las 24 capas del modelo para entender por qué se rompía.

En la primera capa apareció la causa. En la familia Qwen2.5, las proyecciones de llaves tienen sesgos fijos muy grandes en ciertos canales: encontré canales donde el promedio era 4.70 veces mayor que la dispersión de los datos. Un cuantizador simétrico alrededor del cero desperdicia casi todos sus niveles intentando cubrir ese desplazamiento. KIVI evitaba esa trampa porque centra y escala las llaves a lo largo de cada canal y los valores a lo largo de cada token.

## Empaquetar cuatro números a la vez

Esa medición me llevó a reemplazar el prototipo por `ChargedBits-v2` bajo una regla estricta: ni un solo byte extra. Cada bloque de 64 números debía seguir ocupando exactamente 20 bytes en RAM real (16 bytes en códigos `uint8` y 4 bytes para dos metadatos de centro y escala en 16 bits).

El rediseño unió cuatro piezas dentro de esos mismos 20 bytes:

Primero, adopté el centrado por eje adecuado (por canal en llaves y por token en valores), eliminando el sesgo fijo que rompía a la primera versión.

Segundo, antes de cuantizar, mezclé cada bloque de 64 números con una matriz ortogonal de Walsh-Hadamard sin parámetros entrenados. Esa rotación gira el bloque sin perder energía y reparte los valores extremos (*outliers*) entre las 64 posiciones. En las capas reales, la curtosis de los bloques (la medida de qué tan pronunciados son los picos extremos) bajó de rangos de 4 a 10 hasta quedar debajo de 3, casi como una campana gaussiana limpia.

Tercero llegó la pieza geométrica. La cuantización clásica redondea cada número por separado sobre una línea de una dimensión. Incluso con el mejor redondeo posible en 1D para una curva normal (Lloyd-Max a dos bits), el error cuadrático medio teórico tiene un piso duro de 0.11748 (Max, 1960; Lloyd, 1982). Pero al agrupar cuatro números consecutivos como un solo punto en cuatro dimensiones, puedes empaquetar el espacio mucho mejor.

En 1896, Adolf Hurwitz estudió la aritmética de los cuaterniones enteros, un retículo en cuatro dimensiones conocido como $D_4$ (Hurwitz, 1896). Ese retículo logra el empaquetamiento regular de esferas más denso posible en 4D: cada esfera toca exactamente a 24 vecinas. Con sus primeras órbitas cerradas construí un diccionario algebraico de 256 puntos, que cabe en un solo byte por cada cuatro números (2 bits por número). Sin entrenar nada sobre texto, ese retículo puro baja el error gaussiano teórico de 0.11748 a 0.10497 (10.6% menos). Refinando esos 256 centroides solo sobre ruido gaussiano sintético, sin tocar jamás modelos ni texto real, baja a 0.09721 (17.25% menos).

Cuarto, cerré cada bloque con dos pasos de proyección de escala antes de guardarla en 16 bits. En las capas reales de `Qwen2.5-0.5B`, el error en llaves bajó de 0.1809 a 0.0248: 7.30 veces menos que el primer prototipo y 1.90 veces menos que KIVI.

## Aislar la geometría y medirla de verdad

Bajar el error en una capa todavía puede engañar si el modelo final pierde coherencia al leer texto real. Además, había una pregunta obligada: cuánto de la mejora venía de la rotación de Hadamard y cuánto venía de pasar de una dimensión a los cuaterniones de Hurwitz en 4D.

Para aislar ese efecto construí un control exacto (`Hadamard + 1D NF2`): mismo centrado, misma rotación, misma proyección de escala y los mismos 20 bytes por bloque, cambiando únicamente el paso final a redondeo óptimo en 1D. Corrí las pruebas en un Apple Silicon M4 sobre cuatro modelos reales: la curva de escala de `Qwen2.5` (0.5B, 1.5B y 3B) y `SmolLM2-1.7B` de Hugging Face (Qwen Team, 2024; Ben Allal et al., 2025). Ese cuarto modelo usa arquitectura Llama sin sesgos en atención y 32 cabezas KV, lo que permitió verificar que el método funciona fuera de Qwen.

Evalué perplejidad en inglés sobre `WikiText-2` (qué tan confundido queda el modelo al predecir la siguiente palabra; menor aumento significa mayor fidelidad), divergencia KL frente a `FP16` y una prueba dura de recuperación exacta. Escondí claves de seis dígitos en cinco profundidades dentro de documentos de 1,024, 2,048 y 4,096 tokens (60 intentos totales). Comprimí el 100% de la memoria del documento a 2.500 bits antes de mostrar la pregunta, sin dejar ningún token sin comprimir.

| Método (2.500 bits / 6.40×) | Qwen2.5-3B (ΔPPL) | SmolLM2-1.7B (ΔPPL) | Passkey (60 intentos) |
| :--- | ---: | ---: | ---: |
| FP16 (referencia, 16 bits) | +0.00 | +0.00 | 60/60 (100.0%) |
| Group-INT2 | +31,392.24 | +841.59 | 0/60 (0.0%) |
| Group-NF2 (Lloyd-Max 1D) | +19.35 | +36,024.31 | 0/60 (0.0%) |
| ChargedBits-v0 (prototipo 1) | +3.90 | +8.06 | 12/60 (20.0%) |
| KIVI-2bit (ICML 2024) | +1.61 | +2.55 | 30/60 (50.0%) |
| Hadamard + 1D NF2 (control) | +0.88 | +1.22 | 41/60 (68.3%) |
| Hurwitz-4D puro (sin entrenar) | +0.73 | +1.12 | 49/60 (81.7%) |
| Hurwitz-4D VQ (ruido sintético) | +0.60 | +1.08 | 50/60 (83.3%) |

La escalera salió clara. En recuperación de claves, los cuantizadores simples por grupo fallaron los 60 intentos y KIVI acertó la mitad (30/60). Sumar centrado y rotación de Hadamard en 1D subió el acierto a 41/60 (68.3%). Cambiar únicamente el paso 1D por el retículo algebraico puro de Hurwitz en 4D, sin entrenamiento, saltó a 49/60 (81.7%), incluyendo 15 de 15 en `Qwen2.5-1.5B` y 15 de 15 en `Qwen2.5-3B`. La versión refinada sobre ruido gaussiano sintético llegó a 50/60 (83.3%).

![Recuperación exacta de claves en contexto largo (1K a 4K tokens) en 4 modelos a exactamente 2.500 bits por número](/img/hurwitz-kv/retrieval-es.png)

En `Qwen2.5-3B`, el aumento de perplejidad sobre los bloques comprimidos fue de +0.60 frente a +1.61 de KIVI (2.70 veces menos degradación) y 32% menor que el control Hadamard-1D (+0.88). En divergencia KL frente a `FP16`, Hurwitz-4D puro venció a ambos controles en los cuatro modelos. Y en `SmolLM2-1.7B`, cuya caché de 4,096 tokens bajó físicamente de 805.3 MB a 125.8 MB, incluso la variante por token sin ventana residual acertó 15 de 15 claves.

![Degradación de perplejidad y divergencia KL en WikiText-2 a 2.500 bits comparando KIVI, Hadamard-1D y Hurwitz-4D](/img/hurwitz-kv/ppl-ablation-es.png)

## Qué encontró la auditoría y qué falta

Un error común al probar compresión es simular la pérdida en `float32` sin guardar de verdad los bits comprimidos. Para evitarlo, implementé una caché física genuina sobre `transformers` que almacena solo bytes `uint8` y metadatos `float16`, audita en vivo los tensores en memoria y serializa el estado a bytes crudos exactos.

Antes de dar por buena cualquier cifra, sometí el código a una auditoría adversaria en frío para intentar romper el conteo de bytes y detectar fugas de precisión. La primera vuelta detectó nueve hallazgos, desde un caso borde de memoria compartida con una sola cabeza KV hasta la necesidad de medir aparte los bloques realmente comprimidos frente al bloque inicial. Corregí todo, amplié la generación lado a lado a 192 tokens y cerré con 167 pruebas formales en verde (`pytest` y `Hypothesis`) sin advertencias.

También conviene declarar tres límites reales del trabajo actual.

Primero, esta es una implementación de referencia en PyTorch sobre memoria física real. Ahorra 6.40 veces de memoria en reposo y alrededor de 5.4 veces de memoria pico al correr las 36 capas de un modelo de 3B, porque solo descomprime la capa activa durante la atención. Como todavía falta escribir un kernel fusionado en Metal, MLX o Triton que multiplique consultas sobre bytes comprimidos, hoy genera más lento que `FP16`. El experimento prueba la memoria física y la calidad; la velocidad en producción es el siguiente paso.

Segundo, la tabla reversible de cuatro bits heredada de `ChargedBits` es una biyección exacta que conserva la entropía de Shannon con deriva menor a $10^{-14}$ bits, pero no baja el error por sí sola. La ganancia viene del centrado por eje, la mezcla de Hadamard, el empaquetamiento 4D de Hurwitz y la proyección de escala.

Tercero, en modelos con sesgos grandes en las llaves como Qwen2.5, comprimir cada token sin ventana local hace colapsar a todos los métodos de dos bits. Mantener una ventana flotante reciente de 64 tokens en `FP16` sigue siendo necesario ahí, mientras que en arquitecturas sin sesgo como `SmolLM2-1.7B` la compresión directa por token ya sobrevive.

## El método que me quedo

Más allá de los números, el ejercicio me confirmó tres hábitos para evaluar cualquier idea técnica nueva.

Separar lo espectacular de lo comprobable. Busqué la pieza verificable que podía correr hoy en mi máquina con presupuestos exactos de memoria, sin depender de años de revisión teórica.

Dejar que el primer prototipo se rompa rápido. Ver que la primera versión perdía 3.84 veces contra KIVI me obligó a abrir los tensores capa por capa y encontrar la causa real.

Aislar una variable a la vez y someter los resultados a una revisión hostil. Sin el control `Hadamard + 1D` habría atribuido al retículo de Hurwitz mérito de la rotación ortogonal. Sin la auditoría en frío habrían quedado casos borde abiertos.

Subí el código completo con licencia MIT a GitHub para quien quiera correr las 167 pruebas o reproducir los resultados. También publiqué un espacio interactivo en Hugging Face donde puedes explorar las 60 pruebas de recuperación, comparar respuestas palabra por palabra o comprimir vectores a 2.500 bits desde el navegador sin instalar nada.

## Una pieza pequeña en la frontera

Cuando empecé no sabía si los cuaterniones de 1896 iban a sobrevivir el contacto con un modelo de lenguaje moderno. Al principio perdieron por casi cuatro veces. Cuando entendí por qué y alineé la geometría con la estructura real de los tensores, una idea nacida en teoría de números hace ciento treinta años superó al estado del arte de 2024 usando los mismos bytes.

Me emociona vivir un momento así. Estamos en la frontera donde las matemáticas y las ciencias computacionales se empujan mutuamente hacia territorios nuevos. Mi aportación aquí es modesta: un experimento limpio, auditable y abierto sobre una esquina del problema. Publicarlo con sus tropiezos y sus límites es mi manera de formar parte de esa evolución.

## Fuentes

Consultadas el 29 de diciembre de 2026.

- Robert P. Langlands, [Letter to André Weil](https://publications.ias.edu/rpl/paper/43), Institute for Advanced Study, enero de 1967.
- `constantterm/gln`, [repositorio público en GitHub](https://github.com/constantterm/gln), publicado el 29 de diciembre de 2026.
- Adolf Hurwitz, *Über die Zahlentheorie der Quaternionen*, Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen, 1896.
- Joel Max, *Quantizing for minimum distortion*, IRE Transactions on Information Theory, 1960; y Stuart P. Lloyd, *Least squares quantization in PCM*, IEEE Transactions on Information Theory, 1982.
- Zirui Liu y otros, [KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache](https://arxiv.org/abs/2402.02750), ICML 2024.
- Qwen Team, [Qwen2.5 Technical Report](https://arxiv.org/abs/2412.15115), arXiv, diciembre de 2024.
- Loubna Ben Allal y otros, [SmolLM2: When Smol Goes Big](https://arxiv.org/abs/2502.02737), Hugging Face, febrero de 2025.
- Diego Anaya, [hurwitz-kv-chargedbits](https://github.com/redcpp/hurwitz-kv-chargedbits) (código reproducible, 167 pruebas y auditoría adversaria), [espacio interactivo en Hugging Face](https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits) y [preprint técnico en PDF](/papers/hurwitz-4d-kv-cache-2026.pdf), diciembre de 2026.
