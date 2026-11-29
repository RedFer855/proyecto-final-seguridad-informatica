---
title: "I-03 — Cifras de fraude y ciberataques a la banca en Honduras y Centroamérica (2022–2026)"
type: investigacion
status: vigente
date: 2026-11-28
updated: 2026-11-28
summary: "Cifras oficiales de reclamos por phishing (CNBS), intentos de fraude (CNBS-INE), pagos digitales (BCH) y costo de filtraciones (IBM); dos errores corregidos y cifras de prensa marcadas."
autor: fernando
tipo_investigacion: A
riesgo: critico
scope: ["normas_y_fuentes/Prompts_Gemini_I01_I02_I03.md", "normas_y_fuentes/I-03_Cifras_fraude_Honduras_CA_Gemini.docx"]
---

# I-03 — Cifras de fraude y ciberataques a la banca en Honduras y Centroamérica (2022–2026)

## Prompt

Texto completo en `normas_y_fuentes/Prompts_Gemini_I01_I02_I03.md` (sección I-03). Lanzado en Gemini Deep Research
el 2026-11-28.

## Resultado

Informe original: `normas_y_fuentes/I-03_Cifras_fraude_Honduras_CA_Gemini.docx`. Revisado el 2026-11-28 descargando
las fuentes oficiales (CNBS, BCH, IBM, Ministerio Público).

### Recomendación

**Usar con correcciones.** Las cifras oficiales clave coinciden con su fuente; hay dos errores de lectura y varias
cifras que solo vienen de prensa. Datos depurados en [[cifras-fraude-y-banca-digital]].

### Correcciones al usarlo

1. **Fila 3 ("927 reclamos por phishing en 2024"): error.** En el Reporte de Inclusión Financiera 2025, 927 son los
   reclamos de phishing **resueltos a favor del usuario**, no el total. El total de 2024 es 1,435.
2. **Filas 6 y 7 (reclamos ante la CNBS): mezclan ediciones.** Usar solo la Tabla 48 del reporte 2026:
   61 (2022), 96 (2023), 89 (2024), 69 (2025).
3. Las cifras de prensa (1.8 millones de intentos, UMAPS, cifras por país de Fortinet y Check Point) se citan como
   "según X, citado por Y" o no se usan. Las 828 no son "delitos informáticos": son casos registrados de estafas
   cotidianas, según el Embajador de la UE en Honduras (fuente primaria: su tweet).
4. No hay cifras de Honduras en Kaspersky, Fortinet ni Check Point: no estimarlas.

### Qué decide y qué no decide

Decide qué cifras sostienen la introducción y el planteamiento del problema. No decide la matriz de riesgos (eso es
trabajo propio del grupo).

### Riesgos

| Riesgo | Probabilidad | Qué hacer |
| :-- | :-- | :-- |
| Citar 927 como total de 2024 | Alta si se copia el informe | Usar [[cifras-fraude-y-banca-digital]] |
| Cifra de prensa presentada como oficial | Media | Ver [[abierta]] |

### Bibliografía

- `[O]` CNBS — https://www.cnbs.gob.hn/inclusion-financiera/wp-content/uploads/2026/08/Reporte-de-Inclusion-Financiera-2026.pdf — Reporte de Inclusión Financiera 2026 (Tablas 47 y 48) y 2025 — consultado 2026-11-28.
- `[O]` CNBS e INE — Módulo de Inclusión Financiera, EPHPM noviembre 2024 — consultado 2026-11-28.
- `[O]` BCH — Informe de Vigilancia de los Sistemas de Pago 2025 — consultado 2026-11-28.
- `[O]` IBM Newsroom — Cost of a Data Breach 2026 (global y América Latina) — consultado 2026-11-28.
- `[O]` Ministerio Público — nota de 2026-09-10 sobre robo de L 586,579 — consultado 2026-11-28.

## Relaciones

- [[cifras-fraude-y-banca-digital]] — los datos depurados
- [[auditoria-de-fuentes]] — qué se verificó
