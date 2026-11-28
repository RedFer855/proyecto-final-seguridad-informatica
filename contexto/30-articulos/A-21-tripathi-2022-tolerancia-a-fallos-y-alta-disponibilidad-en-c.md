---
title: "A-21 — Tripathi et al. (2022): Tolerancia a Fallos y Alta Disponibilidad en Centros de Datos Distribuidos (Punto 6)"
type: referencia
status: vigente
date: 2026-11-27
updated: 2026-11-28
summary: "Tripathi et al. (2022): Tolerancia a Fallos y Alta Disponibilidad en Centros de Datos Distribuidos (Punto 6). Puntos 6."
autor: fernando
consultado: 2026-11-27
doi: "10.1109/TGCN.2021.3107915"
scopus_eid: "85113904928"
puntos: [6]
pdf: no
fuentes:
  - url: https://doi.org/10.1109/TGCN.2021.3107915
    nivel: O
    fecha: 2026-11-27
---

# A-21 — Tripathi et al. (2022): Tolerancia a Fallos y Alta Disponibilidad en Centros de Datos Distribuidos (Punto 6)

## Cita APA 7

Tripathi, R., Sivaraman, V., & Tamarapalli, V. (2022). Distributed cost-aware fault-tolerant load balancing in geo-distributed data centers. *IEEE Transactions on Green Communications and Networking*, *6*(1), 472–483. https://doi.org/10.1109/TGCN.2021.3107915

## Para qué sirve

- **Puntos del proyecto:** Punto **6** (Sección 10).
- **Aporte al banco:** Señala que los **servicios financieros** críticos ejecutados en centros de datos distribuidos requieren **alta disponibilidad** ante el aumento en frecuencia y duración de fallos parciales o totales. Modela mediante optimización lineal el balanceo de carga en **centros de datos tolerantes a fallos** y propone un algoritmo distribuido en dos etapas: primero redistribuye la carga de un centro de datos fallido entre los restantes con un incremento marginal de costo operativo, y luego aplica un modelo de flujo de red de costo mínimo sujeto a restricciones de retardo (**QoS**), logrando baja complejidad computacional y el costo óptimo global en pruebas con datos reales.

## Resumen oficial (Scopus)

Many critical e-commerce and financial services running on distributed data centers require high availability. Recent surveys show that the frequency and duration of failures (either partial or complete) at a data center are increasing over the years. However, most of the literature does not address fault-tolerance in data centers. In this paper, we address the problem of load balancing in fault-tolerant data centers while minimizing the operating cost (due to energy consumption). We formally model the problem using linear optimization and propose a distributed two-stage algorithm to solve it. In the first stage, the proposed workload shifting algorithm distributes the load on a failed data center across the remaining ones with a marginal increase in the operating cost. Subsequently, the min-cost network flow model is used to derive a request mapping policy, where the quality of service (QoS) requirements are considered using a set of constraints on the delay. We evaluate the proposed algorithms using real-world data for the demand and the energy consumption cost (both brown and green energy). Results show that the proposed algorithm has low computational complexity, yet exactly gives the cost obtained by the global optimal solution.

**Palabras clave:** Data centre, Fault tolerance, Fault tolerant systems, Optimization, Renewable energies, Energy utilization, Fault tolerance, Linear programming, Operating costs, Quality of service, Financial service, Global optimal solutions

## Texto completo

No. Muro de pago o CAPTCHA; ver `55-investigaciones/I-00` y `80-deuda/abierta.md`. Resumen en español en `scopus_articulos/Resumenes_14_articulos_sin_texto_completo.md`.

## Estado de verificación

Verificado: indexado en Scopus (EID 85113904928) con DOI. El aporte sale solo del resumen oficial. Para citar textualmente con página hace falta el PDF.

## Relaciones

- [[I-00-articulos-scopus]] — búsqueda, descarga y estado
- [[estructura-del-informe]] — sección donde se usa
