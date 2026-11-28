---
title: "I-01 — Normas y estándares internacionales aplicables al banco"
type: investigacion
status: vigente
date: 2026-11-28
updated: 2026-11-28
summary: "Versión vigente, estructura y controles con número oficial de 8 normas (ISO 27001/27002/27005, PCI DSS, NIST CSF, SP 800-61, SP 800-88, TIA-942); usable con correcciones menores."
autor: fernando
tipo_investigacion: A
riesgo: bajo
scope: ["normas_y_fuentes/Prompts_Gemini_I01_I02_I03.md", "normas_y_fuentes/I-01_Normas_internacionales_Gemini.docx"]
---

# I-01 — Normas y estándares internacionales aplicables al banco

## Prompt

Texto completo en `normas_y_fuentes/Prompts_Gemini_I01_I02_I03.md` (sección I-01). Lanzado en Gemini Deep Research
el 2026-11-28.

## Resultado

Informe original: `normas_y_fuentes/I-01_Normas_internacionales_Gemini.docx`. Revisado el 2026-11-28.

### Recomendación

**Usar con correcciones menores.** Las 8 normas, sus versiones y los controles citados coinciden con lo conocido de
las fuentes oficiales; en NIST se comprobaron autores y fechas en csrc.nist.gov. Cubre de sobra el mínimo de 5 normas.
Los datos ya depurados están en [[normas-internacionales]].

### Correcciones al usarlo

1. Quitar los números de nota pegados al texto ("…(2022)1").
2. No citar nada de "Obras citadas" que sea Scribd, blogs o copias de normas de pago; citar solo la norma oficial.
3. ISO/IEC 27005 y TIA-942: citar la norma y el control general, no números de cláusula internos (Gemini los dio
   como probables porque son normas de pago).

### Qué decide y qué no decide

Decide qué normas y controles se citan por punto. No decide los controles propios del banco.

### Riesgos

| Riesgo | Probabilidad | Qué hacer |
| :-- | :-- | :-- |
| Un número de control mal citado en la defensa | Baja | Usar solo los de [[normas-internacionales]] |

### Bibliografía

- `[O]` https://csrc.nist.gov/pubs/sp/800/61/r3/final y https://csrc.nist.gov/pubs/sp/800/88/r2/final — SP 800-61r3 y SP 800-88r2 (autores, fecha, reemplazo) — consultado 2026-11-28.
- `[O]` iso.org, pcisecuritystandards.org, tiaonline.org — citados por el informe, no reabiertos.

## Relaciones

- [[normas-internacionales]] — los datos depurados
- [[auditoria-de-fuentes]] — qué se verificó
