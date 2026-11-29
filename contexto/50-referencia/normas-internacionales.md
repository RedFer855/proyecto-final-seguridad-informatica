---
title: "Normas internacionales: versión vigente, controles y cita APA"
type: referencia
status: vigente
date: 2026-11-28
updated: 2026-11-28
summary: "8 normas (ISO 27001/27002/27005, PCI DSS 4.0.1, NIST CSF 2.0, SP 800-61r3, SP 800-88r2, TIA-942-C) con controles por punto del proyecto y estado de verificación."
autor: fernando
consultado: 2026-11-28
vence: 2027-02-28
fuentes:
  - url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
    nivel: O
    fecha: 2026-11-28
  - url: https://csrc.nist.gov/pubs/sp/800/88/r2/final
    nivel: O
    fecha: 2026-11-28
  - url: https://www.iso.org/standard/82875.html
    nivel: O
    fecha: 2026-11-28
---

# Normas internacionales: versión vigente, controles y cita APA

Sale de [[I-01-normas-internacionales]]. Estado: **V** = verificado por Claude en la fuente oficial ·
**I** = dato del informe con fuente oficial citada, sin reabrir · **P** = probable (norma de pago, fuente secundaria).

## El dato

| Norma | Versión vigente | Controles que se citan (punto) | Estado |
| :-- | :-- | :-- | :-- |
| ISO/IEC 27001 | 2022 (oct. 2022) + Amd 1:2024 | A.5.3 Segregación de funciones (7) · A.5.15 Control de acceso (3, 7) · A.8.5 Autenticación segura (3) · A.8.8 Vulnerabilidades técnicas (10) · A.8.12 Prevención de fuga de datos (12) | V (números, vía mapeo NIST) |
| ISO/IEC 27002 | 2022 (93 controles: 37/8/14/34) | 6.3 Concienciación (1, 2) · 8.16 Monitoreo (9) · 8.20 Seguridad de redes (8) · 8.22 Segregación de redes (8) · 8.24 Uso de criptografía (4) | V (números, vía mapeo NIST) |
| ISO/IEC 27005 | 2022 (25 oct. 2022) | Gestión de riesgos alineada a ISO 31000 (2); cláusulas internas solo como P | I / P |
| PCI DSS | v4.0.1 (jun. 2024) | 3.5.1 PAN ilegible dondequiera que se almacene (4) · 4.2.1 Cripto fuerte y certificados válidos en tránsito por redes públicas (5) · 5.4.1 Mecanismos para detectar y proteger al personal contra phishing (1) · 6.3.3 Parches críticos en 1 mes desde su publicación (10) · 8.4.2 MFA para todo acceso no consola al CDE (3) | V |
| NIST CSF | 2.0 (26 feb. 2024; 6 funciones, 22 categorías, 106 subcategorías) | ID.RA-01 (10) · PR.AA-03 (3) · PR.AT-01 (1) · PR.DS-02 (5) · DE.CM-01 (9) | I |
| NIST SP 800-61 | Rev. 3 (abril 2025), reemplaza Rev. 2 (2012). Autores: Nelson, Rekhi, Souppaya, Scarfone | DE.CM-03, RS.AN-03, RS.CO-02, RS.MI-02, RC.RP-05 (11) | V |
| NIST SP 800-88 | Rev. 2 (septiembre 2025), reemplaza Rev. 1 (2014). Autores: Chandramouli, Hibbard | Clear / Purge / Destroy, borrado criptográfico, certificado de sanitización (12) | V |
| ANSI/TIA-942 | 942-C (mayo 2024) | Niveles Rated-1 a Rated-4 (Anexo D), redundancia (6); números de sección como P | I / P |

## Citas APA 7

- International Organization for Standardization & International Electrotechnical Commission. (2022). *Information security, cybersecurity and privacy protection — Information security management systems — Requirements* (ISO/IEC 27001:2022). https://www.iso.org/standard/82875.html
- International Organization for Standardization & International Electrotechnical Commission. (2022). *Information security, cybersecurity and privacy protection — Information security controls* (ISO/IEC 27002:2022). https://www.iso.org/standard/75652.html
- International Organization for Standardization & International Electrotechnical Commission. (2022). *Information security, cybersecurity and privacy protection — Guidance on managing information security risks* (ISO/IEC 27005:2022). https://www.iso.org/standard/80585.html
- Payment Card Industry Security Standards Council. (2024). *Payment Card Industry Data Security Standard: Requirements and testing procedures* (Versión 4.0.1). https://www.pcisecuritystandards.org/document_library/
- National Institute of Standards and Technology. (2024). *The NIST Cybersecurity Framework (CSF) 2.0* (NIST CSWP 29). https://doi.org/10.6028/NIST.CSWP.29
- Nelson, A., Rekhi, S., Souppaya, M., & Scarfone, K. (2025). *Incident response recommendations and considerations for cybersecurity risk management: A CSF 2.0 community profile* (NIST SP 800-61 Rev. 3). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-61r3
- Chandramouli, R., & Hibbard, E. (2025). *Guidelines for media sanitization* (NIST SP 800-88 Rev. 2). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-88r2
- Telecommunications Industry Association. (2024). *Telecommunications infrastructure standard for data centers* (ANSI/TIA-942-C). https://tiaonline.org/standard/tia-942/

## Qué cambia para el proyecto

Cada control propio del banco (secciones 9 a 11) debe apuntar a uno de estos controles numerados.

## Estado de verificación

### Correspondencia ISO/IEC 27001:2022 → NIST SP 800-53 Rev. 5 (mapeo OLIR del NIST)

| Control ISO (Anexo A) | Controles NIST relacionados |
| :-- | :-- |
| A.5.3 Segregación de funciones | AC-5 |
| A.5.15 Control de acceso | AC-3, AC-6 |
| A.6.3 Concienciación y formación | AT-2 |
| A.8.5 Autenticación segura | AC-7, IA-6 |
| A.8.8 Vulnerabilidades técnicas | RA-5, SI-2 |
| A.8.12 Prevención de fuga de datos | SC-7(10), PE-19 |
| A.8.16 Monitoreo | SI-4 |
| A.8.20 Seguridad de redes | SC-7, SC-8 |
| A.8.22 Segregación de redes | AC-4, SC-7 |
| A.8.24 Uso de criptografía | SC-12, SC-13, SC-17 |

En la ISO 27002 los mismos controles llevan el número sin la "A." (6.3, 8.16, 8.20, 8.22, 8.24). Fuente: ficha OLIR 155 de
csrc.nist.gov; el archivo descargado es una versión más nueva y su huella no coincide con la de la ficha. Para la defensa:
los números se confirmaron en el mapeo oficial del NIST porque la ISO es una norma de pago.

NIST verificado por Claude en csrc.nist.gov el 2026-11-28. Números de los controles ISO citados verificados el mismo día en el crosswalk oficial NIST SP 800-53 Rev. 5 → ISO/IEC 27001:2022 (OLIR); los títulos en español son traducción propia. ISO (resto), PCI DSS y TIA: informe de Gemini con enlace oficial,
coherente con lo conocido; sin reabrir en la fuente (estado I). PCI DSS v4.0.1: requisitos comprobados en el texto oficial el 2026-11-28 (ver [[auditoria-de-fuentes]]).

## Relaciones

- [[I-01-normas-internacionales]] — origen
- [[estructura-del-informe]] — dónde se usa
