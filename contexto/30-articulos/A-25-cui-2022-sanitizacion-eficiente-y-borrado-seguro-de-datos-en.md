---
title: "A-25 — Cui et al. (2022): Sanitización Eficiente y Borrado Seguro de Datos en SSDs (Punto 12)"
type: referencia
status: vigente
date: 2026-11-27
updated: 2026-11-28
summary: "Cui et al. (2022): Sanitización Eficiente y Borrado Seguro de Datos en SSDs (Punto 12). Puntos 12."
autor: fernando
consultado: 2026-11-27
doi: "10.1109/TCAD.2021.3100274"
scopus_eid: "85111597880"
puntos: [12]
pdf: no
fuentes:
  - url: https://doi.org/10.1109/TCAD.2021.3100274
    nivel: O
    fecha: 2026-11-27
---

# A-25 — Cui et al. (2022): Sanitización Eficiente y Borrado Seguro de Datos en SSDs (Punto 12)

## Cita APA 7

Cui, J., Liu, W., Huang, J., & Yang, L. T. (2022). ADS: Leveraging approximate data for efficient data sanitization in SSDs. *IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems*, *41*(6), 1771–1784. https://doi.org/10.1109/TCAD.2021.3100274

## Para qué sirve

- **Puntos del proyecto:** Punto **12** (Sección 11).
- **Aporte al banco:** Aborda la **sanitización de datos** y el **borrado seguro** en sistemas de almacenamiento basados en memoria **NAND flash / 3-D NAND (SSD)**, señalando los riesgos de descifrado, la penalización de rendimiento y las perturbaciones por borrado (*scrubbing*) de los métodos existentes. Propone el esquema **ADS**, que clasifica los datos según privacidad y tolerancia a errores (AS, PS, AU y PU) e intercala bloques para evitar conservar versiones previas de datos sensibles tras su actualización, reduciendo la latencia promedio de borrado seguro en **58.93 %** frente al estado del arte.

## Resumen oficial (Scopus)

NAND flash memory has been widely adopted in emerging storage systems. To ensure data security, the support of data sanitization in NAND flash memory-based storage systems is widely employed. Although some existing studies made efforts in employing encryption-based, erasure-based, and scrubbing-based secure deletion approaches to achieve the security requirement, they suffer from the risk of being deciphered, the severe performance, and the scrubbing disturbance problems. Meanwhile, 3-D NAND flash technology, which stacks flash cells in vertical direction, is gaining traction in the modern systems. This made the problems more severe because of the increased number of scrubbing disturbance directions in 3-D NAND flash memory. To address the above issue, this work proposes an approximate-data-aware data sanitization scheme (ADS) with the assistance of the error-resilient data of modern applications, which guarantees the highest degree of security for security-sensitive data sanitization (i.e., storage systems do not keep any old version of secure data once secure data are updated). ADS classifies request data into approx-secure (AS), precise-secure (PS), approx-unsecure (AU), and precise-unsecure (PU) data by considering two factors, including data error resilience and data privacy. Then, a novel data allocation strategy is proposed to selectively interleave secure data and approximate data within the flash blocks, which creates the scrubbing friendly data patterns to minimize the overhead of secure deletion. Our experimental results show that ADS reduces the average secure deletion latency by 58.93% over the state of the art.

**Palabras clave:** Approximate storage, error-tolerant application, NAND flash memory, sanitization, scrubbing, secure deletion, Cryptography, Deceleration, Memory architecture, NAND circuits, Privacy by design, 3-d nand flash memory

## Texto completo

No. Muro de pago o CAPTCHA; ver `55-investigaciones/I-00` y `80-deuda/abierta.md`. Resumen en español en `scopus_articulos/Resumenes_14_articulos_sin_texto_completo.md`.

## Estado de verificación

Verificado: indexado en Scopus (EID 85111597880) con DOI. El aporte sale solo del resumen oficial. Para citar textualmente con página hace falta el PDF.

## Relaciones

- [[I-00-articulos-scopus]] — búsqueda, descarga y estado
- [[estructura-del-informe]] — sección donde se usa
