---
title: "I-00 — Artículos Scopus: búsqueda, exportación y descarga"
type: investigacion
status: vigente
date: 2026-11-27
updated: 2026-11-28
summary: "Cómo se obtuvieron los 25 artículos Scopus (2021–2026), qué PDF hay (12) y cuáles quedaron solo con el resumen (13)."
autor: fernando
tipo_investigacion: A
riesgo: bajo
scope: ["scopus_articulos/"]
---

# I-00 — Artículos Scopus: búsqueda, exportación y descarga

## Prompt

No hubo un prompt único. El proceso fue:

1. **2026-11-27:** búsqueda en Scopus con la cuenta institucional de UNICAH, en 6 grupos temáticos (phishing y
   riesgos, Zero Trust y acceso, criptografía, SIEM y pentesting, CSIRT, privacidad). Filtros: 2021–2026, artículo o
   ponencia, inglés o español. Exportación RIS con resumen y palabras clave (los 6 `export_*.ris`), unidos en
   `scopus_19_articulos_zotero.ris`.
2. **2026-11-28:** agy buscó 6 artículos más para cubrir los puntos 5, 6, 7, 8, 10 y 12 con el prompt
   `scopus_articulos/Prompt_agy_articulos_faltantes.md` → `scopus_6_articulos_extra.ris` y entradas #20–#25 de la guía.
3. **2026-11-28:** descarga del texto completo solo por fuentes legales (editorial, acceso UNICAH, Unpaywall) con el
   prompt `scopus_articulos/Prompt_agy_descargar_texto_completo.md`. Estado en `scopus_articulos/pdf/00_Estado_descargas.md`.

## Resultado

### Recomendación

Los 25 artículos cubren los 12 puntos y superan el mínimo de 10. Hay PDF completo de 12; para los otros 13 se cita
parafraseando el resumen oficial (`scopus_articulos/Resumenes_14_articulos_sin_texto_completo.md`), sin citas
textuales con página.

### Qué decide y qué no decide

- Decide qué artículos se citan y para qué punto (fichas `A-NN` en `30-articulos/`).
- No decide el texto del informe.

### Texto completo

| Estado | Artículos |
| :-- | :-- |
| PDF completo (verificado: título y páginas) | A-01, A-04, A-05, A-06, A-08, A-10, A-11, A-13 (preprint arXiv), A-14, A-15, A-22, A-23 |
| Solo resumen (muro de pago o CAPTCHA) | A-02, A-03, A-07, A-09, A-12, A-16, A-17, A-18, A-19, A-20, A-21, A-24, A-25 |

IEEE Xplore: UNICAH no aparece en su acceso institucional; los 7 artículos IEEE sin PDF no tienen copia abierta
(Unpaywall: `closed`).

### Riesgos

| Riesgo | Probabilidad | Qué hacer |
| :-- | :-- | :-- |
| Punto 9 (SIEM) y 12 (privacidad) sin ningún PDF | Alta | Citar por resumen o pedir el PDF al autor (`80-deuda`) |
| A-13 es preprint, no la versión publicada | Media | Citar la versión IEEE de la ficha |

### Bibliografía

- `[O]` Scopus — https://www.scopus.com — registro de cada artículo (EID en cada ficha `A-NN`) — consultado 2026-11-27.
- `[O]` Unpaywall API — https://api.unpaywall.org — estado de acceso abierto por DOI — consultado 2026-11-28.

## Fichas de los artículos

- [[A-01-abbasi-2025-criptografia-tls-1-3-y-firmas-digitales-en-trans]]
- [[A-02-awotunde-2024-criptografia-hibrida-aes-rsa-en-banca-en-linea]]
- [[A-03-bahaghighat-2023-deteccion-de-sitios-de-phishing-con-machine]]
- [[A-04-chaudhry-2023-modelo-zero-trust-contra-filtracion-de-datos-b]]
- [[A-05-daah-2024-marco-zero-trust-integral-para-el-sector-financier]]
- [[A-06-daengsi-2022-concientizacion-contra-phishing-en-20-000-emple]]
- [[A-07-espin-2021-implementacion-y-barreras-de-un-csirt-en-latinoam]]
- [[A-08-hassan-2022-pruebas-de-penetracion-owasp-mstg-en-apps-de-ban]]
- [[A-09-hillman-2023-simulaciones-de-phishing-en-entidad-financiera]]
- [[A-10-karim-2024-revision-sistematica-sobre-autenticacion-en-banca]]
- [[A-11-ksiezopolski-2026-simulador-de-decisiones-de-crisis-para-csi]]
- [[A-12-madje-2021-criptografia-clasica-cuantica-para-autenticacion]]
- [[A-13-minn-2025-pentesting-de-abuso-de-accesibilidad-en-apps-banca]]
- [[A-14-nicholls-2021-encuesta-integral-sobre-ciberdelincuencia-fina]]
- [[A-15-prabakaran-2021-mfa-con-ecc-sobre-vpn-para-transacciones-fin]]
- [[A-16-samonte-2024-siem-potenciado-con-ia-para-deteccion-de-amenaz]]
- [[A-17-saputra-2025-monitoreo-en-tiempo-real-con-wazuh-siem-y-honey]]
- [[A-18-tavara-2026-guia-de-riesgos-de-ciberseguridad-y-privacidad-e]]
- [[A-19-wang-2024-privacidad-de-datos-y-ciberseguridad-en-transforma]]
- [[A-20-chen-2022-autenticacion-pki-entre-dominios-con-preservacion]]
- [[A-21-tripathi-2022-tolerancia-a-fallos-y-alta-disponibilidad-en-c]]
- [[A-22-whitelaw-2024-amenazas-internas-y-abuso-de-privilegios-en-se]]
- [[A-23-amin-2024-mecanismos-de-seguridad-en-arquitecturas-sd-wan-mp]]
- [[A-24-gajula-2024-evaluacion-comparativa-de-escaneres-de-vulnerabi]]
- [[A-25-cui-2022-sanitizacion-eficiente-y-borrado-seguro-de-datos-en]]

## Relaciones

- [[caso-grupo-2-banco]] — los 12 puntos que cubren
- [[abierta]] — PDF que faltan
