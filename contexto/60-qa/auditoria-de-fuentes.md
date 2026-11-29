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

Cada fila es una comprobación hecha por Claude Code (agente) para fernando, salvo las marcadas como cerradas a mano
por fernando. Resultado: **OK** coincide ·
**Corregido** el informe tenía un error · **No accesible** la fuente no cargó.

## Artículos Scopus

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-27 | 19 artículos: registro Scopus y DOI | Scopus (cuenta UNICAH), export RIS | OK |
| 2026-11-28 | 6 artículos extra (#20–#25): DOI, EID y resumen | `scopus_6_articulos_extra.ris` | OK, sin DOI repetidos |
| 2026-11-28 | Acceso abierto de #20–#25 | Unpaywall API | OK: solo #22 y #23 abiertos |
| 2026-11-28 | 12 PDF: título coincide y texto completo | Lectura de cada PDF (páginas, primera y última página) | OK; #13 es preprint de arXiv |
| 2026-11-28 | Resúmenes en español de los 13 sin PDF | Campo AB del RIS (resumen oficial) | OK, sin datos agregados |
| 2026-11-28 | A-16, A-17, A-18, A-19 y A-25: texto completo (P-009 y P-010) | Páginas de la editorial vía DOI (IEEE, Springer, Elsevier) | **Sin PDF, decisión de fernando**: no tiene acceso institucional fuera de UNICAH y las páginas bloquean la lectura automática (IEEE devuelve vacío, Springer pide login, Elsevier solo redirige). Se citan solo desde el resumen de Scopus, sin citas textuales ni páginas |
| 2026-11-28 | A-02, A-03, A-07, A-09, A-12, A-20, A-21 y A-24: texto completo (P-011) | Sin acceso institucional (mismo motivo) | **Sin PDF, decisión de fernando**: se citan solo desde el resumen de Scopus. P-011 decía "basta el resumen" si no se citan mucho |

## I-01 Normas

| Fecha | Qué | Contra qué | Resultado |
| :-- | :-- | :-- | :-- |
| 2026-11-28 | SP 800-61r3: autores, fecha, reemplazo de Rev. 2 | csrc.nist.gov | OK |
| 2026-11-28 | SP 800-88r2: autores, fecha, reemplazo de Rev. 1 | csrc.nist.gov | OK |
| 2026-11-28 | PCI DSS v4.0.1 (junio de 2024): requisitos 3.5.1, 4.2.1, 5.4.1, 6.3.3 y 8.4.2 (P-006 cerrado) | PDF oficial del PCI SSC (397 páginas) que fernando descargó tras aceptar la licencia; texto extraído y buscado | OK los cinco, en las páginas 94, 117, 136, 152 y 203 del PDF. Ajuste: el 8.4.2 exige MFA para todo acceso **no consola** al CDE, no para todo acceso; el 6.3.3 exige parches críticos "dentro de un mes desde su publicación" |
| 2026-11-28 | Enmienda ISO/IEC 27001 Amd 1:2024 | iso.org | No accesible (protección anti-bot) |
| 2026-11-28 | Números de control ISO, PCI DSS, CSF | Conocimiento de las versiones vigentes | Coherentes; no reabiertos en la fuente |
| 2026-11-28 | Controles ISO/IEC 27001:2022 Anexo A citados: A.5.3, A.5.15, A.6.3, A.8.5, A.8.8, A.8.12, A.8.16, A.8.20, A.8.22, A.8.24 (los de la 27002 llevan el mismo número sin "A.") | NIST OLIR, crosswalk SP 800-53 Rev. 5 → ISO/IEC 27001:2022 (https://csrc.nist.gov/projects/olir/informative-reference-catalog/details?referenceId=155) | OK: los 10 existen y su tema coincide (A.5.3↔AC-05 separación de funciones; A.5.15↔AC-03; A.8.5↔AC-07/IA-06; A.8.8↔RA-05/SI-02; A.8.12↔SC-07(10)/PE-19; A.6.3↔AT-02; A.8.16↔SI-04; A.8.20↔SC-07/SC-08; A.8.22↔AC-04; A.8.24↔SC-12/SC-13/SC-17). El SHA3 del archivo descargado no coincide con el que publica la ficha (el archivo es la versión "UPDATED") |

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
| 2026-11-28 | Constitución Arts. 76 y 100 (P-007) | Texto de la Constitución, capturas de fernando | OK: Art. 76 honor, intimidad personal, familiar y propia imagen; Art. 100 inviolabilidad y secreto de las comunicaciones, salvo resolución judicial |
| 2026-11-28 | Constitución Art. 182 (P-007) | Decreto 10-2013, La Gaceta 33,086 (2013-03-27), que ratifica el Decreto 237-2012; PDF de fernando | **Corregido**: el Art. 182 vigente incluye el **Hábeas Data**, no solo el Hábeas Corpus. La captura de fernando muestra la versión anterior a la reforma. Hábeas Data: toda persona puede acceder a la información sobre sí misma o sus bienes en bases de datos, registros públicos o privados y actualizarla, rectificarla o suprimirla; solo lo promueve el titular y lo conoce la Sala de lo Constitucional |
| 2026-11-28 | Ley de Transparencia Art. 3 (num. 4 y 7) y Arts. 23 a 25 (P-007) | Texto de la ley, extractos de fernando | OK: Art. 3 num. 7 define datos personales confidenciales (incluye patrimonio personal o familiar y honor, intimidad e imagen); Art. 24 solo permite acceso con decreto judicial o a petición del titular; Art. 25 prohíbe obligar a entregar datos que causen discriminación o daños. Art. 3 num. 4: obliga a instituciones públicas y a privados que administren fondos públicos, no a un banco privado en general. El número "Decreto 170-2006" no se vio en los extractos |
| 2026-11-28 | Ley sobre Firmas Electrónicas, Decreto 149-2013, y quién la supervisa (P-008) | PDF de La Gaceta 33,301 (2013-12-11) de fernando (dos copias idénticas, mismo hash) | OK: Art. 24, la Dirección General de Propiedad Intelectual (Instituto de la Propiedad) es la Autoridad Acreditadora; el Art. 3 num. 8 define la acreditación en los mismos términos. No es la CNBS |
| 2026-11-28 | Reformas al Art. 27 inciso i) de esa ley (P-008) | Decreto 43-2020, La Gaceta 35,242 (2020-05-04), PDF de fernando | OK: corrige el inciso i) reformado antes por el Decreto 33-2020 (La Gaceta 35,217, 2020-04-03) y lo dirige a las instituciones supervisadas por la CNBS (contratos electrónicos, imágenes de documentos, valor probatorio de registros). El plazo "hasta el 2020-12-31" que aparece en el decreto está en su Art. 1 (exoneraciones); en el Art. 2 no se vio plazo. No se comprobó si el inciso i) sigue vigente hoy |
| 2026-11-28 | CSIRT nacional (CONATEL) y CSIRT Financiero AHIBA | Páginas oficiales | OK, las páginas existen |
| 2026-11-28 | Proyecto de ley de datos (Congreso Nacional) | congresonacional.hn | No accesible para el agente; **cerrado a mano por fernando (P-002)**: la noticia existe e incluye a los bancos, pero es una propuesta presentada en octubre de 2026 y el documento no es público |
| 2026-11-28 | Convenio de Budapest | coe.int | No accesible para el agente; **cerrado a mano por fernando (P-001)**: Honduras no está en efecto en el Convenio (no es parte). Sin captura ni enlace guardados |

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
| 2026-11-28 | Kaspersky (P-005): troyanos bancarios (2.12 M de intentos, sep. 2025–sep. 2026, +7 %), 592 M de malware (−18 %), amenazas móviles (6.9 M, titular "7 millones") y +140 % de estafas por mensajes (Guatemala +280 %) | Los 4 comunicados en latam.kaspersky.com, leídos por un agente Haiku | OK. **Honduras no aparece** en ninguno. El de +140 % es de 2024-10-15 (jul. 2023–jul. 2024) y se contradice por dentro (397 M y 697 M de bloqueos); no usarlo como dato reciente |
| 2026-11-28 | Fortinet (P-005): más de 360,000 millones de intentos en América Latina en 2022 | Comunicado de Fortinet del 2023-02-27, leído por un agente Haiku | OK la cifra y el año; sin cifra de Honduras. El desglose por país (México, Brasil…) no se comprobó directamente |
| 2026-11-28 | ESET Security Report 2025 (P-005): Honduras 51 % de adopción de antivirus | PDF oficial de ESET, texto extraído y buscado (p. 15) | OK: "Paraguay (49.5 %), Honduras (51 %) y Perú (58,5 %)" entre los de menor adopción. Lo de "segunda más baja de 15 países" no se comprobó |
| 2026-11-28 | ESET Security Report 2026 (P-005): 57.8 % banca y finanzas | Enlace del I-03 | **No accesible**: error 404 permanente. Cifra sin comprobar |
| 2026-11-28 | ESET Security Report 2026, PDF oficial de 20 páginas (P-005 cerrado) | PDF que fernando descargó, texto extraído y buscado | **OK**: p. 10 "Casi 3 de cada 5 entidades financieras (57,8 %) detectaron intentos de ataque", segundo sector más atacado; p. 13 Banca 79,6 % en phishing; p. 5 52,7 %. Muestra de 10 países (incluye Honduras, p. 3) y 962 organizaciones, sin desglose por país. Sustituye a las dos filas anteriores: el enlace del I-03 era erróneo y la página web no traía el 57.8 % |
| 2026-11-28 | ESET Security Report 2026, página oficial (P-005) | eset.com/blog/es/investigaciones/reporte-amenazas/eset-security-report-2026-ciberseguridad-empresas-latinoamerica (16 jul. 2026; antes welivesecurity.com), leída por un agente Haiku y por búsqueda web | OK: 52.7 % detectó intentos de ataque, 73 % phishing, 79.6 % de phishing en Banca, 57 % usa MFA y 56.3 % usa IA para ataques (estos dos, solo en la página web), 1,563 respuestas de 962 organizaciones de 10 países. **No aparece el 57.8 %** de banca que "detectó ciberataques". No hay PDF directo: "Accede al informe completo" lleva a digitalsecurityguide.eset.com (no abierto). La página no menciona Honduras |
| 2026-11-28 | 828 casos registrados en 2025 (201 en 2021) (P-003) | Tweet del Embajador de la UE en Honduras (@EUambHN, cuenta verificada), visto por fernando en captura | OK como fuente primaria; Proceso Digital solo lo citó. El tweet dice "casos registrados" de estafas cotidianas (fraude en línea, suplantación, falso soporte de WhatsApp, SIM swapping, estafas laborales), no "delitos informáticos" en general. Faltan URL y fecha del tweet (P-015) |
| 2026-11-28 | 1.8 millones de intentos de ataque en 2024 (P-004) | Proceso Digital, nota de Aarón Dubón, leída completa por fernando y Claude | **Prensa**, no verificable: Hernán José Zepeda lo atribuye a una empresa financiera sin nombre que lo compartió con "Cyber Insights Report Honduras" a mediados de 2025. Citar con la cadena completa o no usar |

Las copias descargadas para comprobar estaban en el directorio temporal de la sesión; no se guardan en el repo.

## Relaciones

- [[abierta]] — lo que falta comprobar a mano
- [[ADR-001-repo-de-investigacion-con-contexto]] — por qué existe este registro
