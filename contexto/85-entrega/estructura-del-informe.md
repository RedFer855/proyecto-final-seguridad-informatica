---
title: "Estructura del informe: qué fuente va en cada sección"
type: entrega
status: borrador
date: 2026-11-28
updated: 2026-11-28
summary: "Las 14 secciones obligatorias con los artículos, normas, leyes y cifras ya verificados que alimentan cada una, y el calendario hasta la entrega del 2026-12-02."
autor: fernando
---

# Estructura del informe: qué fuente va en cada sección

| Sección | Contenido | Fuentes listas |
| :-- | :-- | :-- |
| 1 Introducción y antecedentes | Contexto de la banca digital y del fraude en Honduras | [[cifras-fraude-y-banca-digital]] (las tres cifras de la introducción) · A-14, A-19 |
| 2 Planteamiento del problema | Fraude, phishing, accesos indebidos, filtraciones y servidores vulnerables del banco | Reclamos por phishing (CNBS) · 23.7 % intentos de fraude · A-03, A-06, A-09 |
| 3 Objetivos | General y uno por cada uno de los 12 puntos | [[caso-grupo-2-banco]] |
| 4 Justificación | Impacto financiero, legal y reputacional | IBM USD 6.3 M · CNBS Circular 008/2023 Art. 20 (el banco responde por el 100 %) · Código Penal Art. 366 num. 5 |
| 5 Marco teórico | Punto 3 (principios, teoría), criptografía, Zero Trust, SIEM, CSIRT y marco legal hondureño | [[normas-internacionales]] · [[marco-legal-honduras]] · A-01, A-02, A-04, A-05, A-10, A-12 |
| 6 Investigación científica (Scopus) | Síntesis y tabla comparativa de los 25 artículos | `30-articulos/` (A-01 a A-25) · [[I-00-articulos-scopus]] |
| 7 Diagnóstico | Situación del banco: 15 sucursales, canales digitales, brechas | Caso · A-19 (retos de la banca) |
| 8 Análisis de riesgos | Puntos 1 y 2 + matriz de riesgos propia | ISO/IEC 27005 · NIST CSF ID.RA-01 · Código Penal Arts. 365, 398–401 · A-03, A-06, A-09, A-14, A-18, A-19 |
| 9 Propuesta de seguridad | Puntos 3 (aplicación: doble factor y phishing), 4, 5 y 10 | PCI DSS 3.5.1, 4.2.1, 6.3.3 · ISO 27002 8.24 · A-01, A-02, A-06, A-08, A-09, A-12, A-13, A-15, A-20, A-24 · GRD 793/2022 Art. 24 |
| 10 Diseño de arquitectura y controles | Puntos 6, 7, 8 y 9 | TIA-942-C · ISO 27001 A.5.3, A.5.15, A.8.5 · ISO 27002 8.16, 8.20, 8.22 · A-04, A-05, A-16, A-17, A-21, A-22, A-23 · Circular 008/2023 (2FA, sin enlaces) |
| 11 Políticas y procedimientos | Puntos 11 y 12: CSIRT y destrucción documental | NIST SP 800-61r3 · GRD 793/2022 Art. 21 (2 h / 2 días) · NIST SP 800-88r2 · Ley del Sistema Financiero Art. 34 · A-07, A-11, A-18, A-19, A-25 |
| 12 Conclusiones y recomendaciones | — | Trabajo propio |
| 13 Bibliografía APA 7 | Generada con Zotero | Citas en `50-referencia/` y fichas `A-NN` |
| 14 Anexos | Políticas completas, playbooks CSIRT, formatos de destrucción, diagramas | Trabajo propio |

## Calendario

| Fecha | Qué |
| :-- | :-- |
| 2026-11-29 | Secciones 1–6 |
| 2026-11-30 | Secciones 7–8 + matriz de riesgos + diagramas preliminares |
| 2026-12-01 | Secciones 9–10 + diagramas de centro de datos, red entre sucursales, Zero Trust y SIEM |
| 2026-12-02 (mañana) | Secciones 11–12 + políticas y anexos |
| 2026-12-02 (antes de las 23:00) | Word maestro APA 7, revisión de citas, PDF y subida a Moodle |

## Relaciones

- [[caso-grupo-2-banco]] — lo que pide el docente
- [[abierta]] — lo que falta antes de citar
- [[hipotesis-del-proyecto-2026-11-28]] — cómo sería el primer borrador completo y qué probar primero
