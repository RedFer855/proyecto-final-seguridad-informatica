---
title: "Auditoría de fuentes: qué se verificó, contra qué y con qué resultado"
type: qa
status: vigente
date: 2026-11-28
updated: 2026-11-28
summary: "Registro de cada comprobación hecha a los artículos, normas, leyes y cifras: fuente oficial consultada, fecha y resultado."
autor: fernando
---

# Auditoría de fuentes: qué se verificó, contra qué y con qué resultado

Cada fila es una comprobación hecha por Claude Code (agente) para fernando. Resultado: **OK** coincide ·
**Corregido** el informe tenía un error · **No accesible** la fuente no cargó.

## Artículos Scopus

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-27 | 19 artículos: registro Scopus y DOI | Scopus (cuenta UNICAH), export RIS | OK |
| 2026-11-28 | 6 artículos extra (#20–#25): DOI, EID y resumen | `scopus_6_articulos_extra.ris` | OK, sin DOI repetidos |
| 2026-11-28 | Acceso abierto de #20–#25 | Unpaywall API | OK: solo #22 y #23 abiertos |
| 2026-11-28 | 12 PDF: título coincide y texto completo | Lectura de cada PDF (páginas, primera y última página) | OK; #13 es preprint de arXiv |
| 2026-11-28 | Resúmenes en español de los 13 sin PDF | Campo AB del RIS (resumen oficial) | OK, sin datos agregados |

## I-01 Normas

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-28 | SP 800-61r3: autores, fecha, reemplazo de Rev. 2 | csrc.nist.gov | OK |
| 2026-11-28 | SP 800-88r2: autores, fecha, reemplazo de Rev. 1 | csrc.nist.gov | OK |
| 2026-11-28 | Enmienda ISO/IEC 27001 Amd 1:2024 | iso.org | No accesible (protección anti-bot) |
| 2026-11-28 | Números de control ISO, PCI DSS, CSF | Conocimiento de las versiones vigentes | Coherentes; no reabiertos en la fuente |

## I-02 Marco legal

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-28 | Código Penal Arts. 272, 365, 366, 398–405 | PDF oficial del TSC (Decreto 130-2017) | OK |
| 2026-11-28 | Derogación de Arts. 275 y 403 | PDF oficial Decreto 93-2021, Art. 1 | OK |
| 2026-11-28 | Reforma del Art. 272 y nuevas penas | PDF oficial Decreto 84-2026 (La Gaceta 37,148) | OK |
| 2026-11-28 | GRD 793/2022 Arts. 20, 21 (2 h / 2 días) y 24 | PDF oficial CNBS Circular 025/2022 | OK |
| 2026-11-28 | Circular 008/2023 Arts. 10, 11, 17, 20 | PDF oficial CNBS | **Corregido**: Art. 17 sí da plazo (día hábil siguiente) |
| 2026-11-28 | Circulares 018 y 026/2024 (Arts. 5 y 20, plazo 2025-03-31) | PDF oficiales CNBS | OK |
| 2026-11-28 | Ley del Sistema Financiero Art. 34 | PDF oficial TSC | OK |
| 2026-11-28 | CSIRT nacional (CONATEL) y CSIRT Financiero AHIBA | Páginas oficiales | OK, las páginas existen |
| 2026-11-28 | Proyecto de ley de datos (Congreso Nacional) | congresonacional.hn | No accesible |
| 2026-11-28 | Convenio de Budapest | coe.int | No accesible |

## I-03 Cifras

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-28 | Reclamos por phishing 2021–2025 (bancos y CNBS) | CNBS Reporte de Inclusión Financiera 2026, Tablas 47 y 48 | OK |
| 2026-11-28 | "927 reclamos por phishing en 2024" | CNBS Reporte 2025 | **Corregido**: son los resueltos a favor del usuario |
| 2026-11-28 | Reclamos ante la CNBS 2022 y 2023 | Tabla 48 de 2026 | **Corregido**: 61 y 96 (no 96 y 317) |
| 2026-11-28 | 23.7 % intentos de fraude; 30.4 % uso de banca digital | CNBS e INE, Módulo de Inclusión Financiera | OK |
| 2026-11-28 | ACH PRONTO 2025 | BCH, Informe de Vigilancia 2025 | OK |
| 2026-11-28 | IBM: USD 4.65 M (América Latina), USD 6.3 M (financiero), USD 4.99 M (global) | Comunicados IBM 2026 | OK |
| 2026-11-28 | Robo de L 586,579 en 41 minutos | Ministerio Público | OK |

Las copias descargadas para comprobar estaban en el directorio temporal de la sesión; no se guardan en el repo.

## Relaciones

- [[abierta]] — lo que falta comprobar a mano
- [[ADR-001-repo-de-investigacion-con-contexto]] — por qué existe este registro
