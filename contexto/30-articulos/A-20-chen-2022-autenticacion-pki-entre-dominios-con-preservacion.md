---
title: "A-20 — Chen et al. (2022): Autenticación PKI entre Dominios con Preservación de Privacidad (Punto 5)"
type: referencia
status: vigente
date: 2026-11-27
updated: 2026-11-28
summary: "Chen et al. (2022): Autenticación PKI entre Dominios con Preservación de Privacidad (Punto 5). Puntos 5."
autor: fernando
consultado: 2026-11-27
doi: "10.1109/TDSC.2021.3092375"
scopus_eid: "85112619000"
puntos: [5]
pdf: no
fuentes:
  - url: https://doi.org/10.1109/TDSC.2021.3092375
    nivel: O
    fecha: 2026-11-27
---

# A-20 — Chen et al. (2022): Autenticación PKI entre Dominios con Preservación de Privacidad (Punto 5)

## Cita APA 7

Chen, J., Zhan, Z., He, K., Du, R., Wang, D., & Liu, F. (2022). XAuth: Efficient privacy-preserving cross-domain authentication. *IEEE Transactions on Dependable and Secure Computing*, *19*(5), 3301–3311. https://doi.org/10.1109/TDSC.2021.3092375

## Para qué sirve

- **Puntos del proyecto:** Punto **5** (Secciones 5 y 9).
- **Aporte al banco:** Propone **XAuth**, un esquema de autenticación entre dominios con preservación de privacidad que se integra de forma natural con sistemas **PKI** y **Certificate Transparency (CT)** existentes (el resumen señala explícitamente que cada PKI forma un dominio cerrado, como en los **sistemas financieros**). Combina un protocolo ligero de verificación de corrección basado en **Multiple Merkle Hash Tree** para respuesta rápida y un protocolo de autenticación anónima, demostrando seguridad y eficiencia en su análisis y resultados experimentales.

## Resumen oficial (Scopus)

It is well known that each Public Key Infrastructure (PKI) system forms a closed security domain and only recognizes certificates in its own domain (such as medical systems, financial systems, and 5G networks). When users need to access services in other domains, their identities often cannot be recognized or PKI systems require extremely complex operations to authenticate the users' identities. This is the cross-domain authentication problem. The distributed consensus feature of blockchain provides a technical approach to solve this problem. However, there are some unresolved problems in existing blockchain-based schemes. On one hand, due to the low throughput of blockchain systems, the response speed may be insufferable when the number of cross-domain authentication requirements becomes enormous. On the other hand, these schemes insufficiently consider the privacy risk in the cross-domain scenario. In this article, we propose an efficient privacy-preserving cross-domain authentication scheme called XAuth that is integrated naturally with the existing PKI and Certificate Transparency (CT) systems. Specifically, we design a lightweight correctness verification protocol based on Multiple Merkle Hash Tree for rapid response. To protect users' privacy, we present an anonymous authentication protocol for cross-domain authentication. The security analysis and experimental results demonstrate that XAuth is secure and efficient.

**Palabras clave:** blockchain, Cross-domain authentication, privacy-preserving, public key infrastructure, 5G mobile communication systems, Blockchain, Computer architecture, Data privacy, Network architecture, Network security, Public key cryptography, Risk perception

## Texto completo

No. Muro de pago o CAPTCHA; ver `55-investigaciones/I-00` y `80-deuda/abierta.md`. Resumen en español en `scopus_articulos/Resumenes_14_articulos_sin_texto_completo.md`.

## Estado de verificación

Verificado: indexado en Scopus (EID 85112619000) con DOI. El aporte sale solo del resumen oficial. Para citar textualmente con página hace falta el PDF.

## Relaciones

- [[I-00-articulos-scopus]] — búsqueda, descarga y estado
- [[estructura-del-informe]] — sección donde se usa
