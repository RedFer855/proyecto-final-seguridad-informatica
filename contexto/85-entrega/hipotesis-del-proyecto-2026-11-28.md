---
title: "Hipótesis del proyecto 2026-11-28 — Modelo de ciberseguridad para Banco Protección Financiera"
type: entrega
status: borrador
date: 2026-11-28
updated: 2026-11-28
summary: "El primer borrador completo del informe y del modelo (14 secciones, 12 puntos) se arma sobre fuentes ya verificadas; lo propio (riesgos, arquitectura, políticas, diagramas) se prueba en piloto antes del 2026-12-02."
autor: fernando
---

# Qué se entregaría y para qué: un modelo de ciberseguridad para un banco hondureño, escrito y defendido en cuatro días

*Grupo 2 · 2026-11-28 · Hipótesis: nada de esto se ha probado todavía · Fuentes: [[caso-grupo-2-banco]], [[estructura-del-informe]], [[marco-legal-honduras]], [[cifras-fraude-y-banca-digital]], [[normas-internacionales]], [[auditoria-de-fuentes]], [[abierta]]*

## Resumen

El docente pide un modelo integral de ciberseguridad para un banco ficticio con banca en línea, app móvil, tarjetas y 15 sucursales. Ya está reunida y comprobada la base de datos y normas: 25 artículos, 8 normas, la ley hondureña y las cifras de fraude. Falta lo que ninguna fuente entrega: la matriz de riesgos, la arquitectura, las políticas y los diagramas del banco. La apuesta es un informe de 35 a 50 páginas, armado por secciones sobre esas fuentes, con un piloto de cada pieza propia antes de repetirla, y entregado el 2026-12-02.

## 1. Qué queremos lograr

El docente pide 14 secciones, 12 puntos, mínimo 10 artículos Scopus (base de revistas científicas) y 5 normas, bibliografía APA 7 y piezas propias: diagramas, matrices de riesgo y políticas [caso-grupo-2-banco]. El repo ya supera los mínimos: 25 artículos y 8 normas internacionales, más el marco legal hondureño [caso-grupo-2-banco]. El proyecto responde con un modelo donde cada decisión de diseño cita una norma o un artículo, y cada cifra lleva su estado de verificación [ADR-001-repo-de-investigacion-con-contexto].

## 2. Cómo funcionaría el prototipo

1. **Partir del caso.** El banco tiene fraudes electrónicos, phishing, intentos de acceso a cuentas, filtración de datos y servidores vulnerables; de ahí salen los 12 puntos [caso-grupo-2-banco].
2. **Asignar fuentes por sección.** Cada una de las 14 secciones ya tiene sus artículos, normas, leyes y cifras [estructura-del-informe].
3. **Escribir primero lo que ya tiene respaldo.** Secciones 1 a 6: introducción, problema, objetivos, justificación, marco teórico y síntesis de los 25 artículos [estructura-del-informe].
4. **Construir lo propio sobre supuestos declarados.** Diagnóstico del banco, matriz de riesgos, diagramas y políticas. No hay datos reales del banco, así que se describen como supuestos (propuesto) [caso-grupo-2-banco].
5. **Diseñar controles con plazos reales.** La propuesta y la arquitectura usan los controles de las normas y los plazos de la regulación hondureña, por ejemplo avisar a la CNBS en 2 horas [marco-legal-honduras].
6. **Escribir políticas y el equipo de respuesta a incidentes.** El CSIRT (equipo que atiende ataques) sigue la guía NIST SP 800-61r3 y la destrucción de datos sigue NIST SP 800-88r2 [normas-internacionales].
7. **Ensamblar.** Zotero (gestor de citas) genera la bibliografía APA 7, se arma el documento maestro y se sube a Moodle [estructura-del-informe].
8. **Defender.** Cada integrante responde por sus dos puntos, sabiendo qué cifras son comprobadas y cuáles de prensa [caso-grupo-2-banco] [auditoria-de-fuentes].

## 3. Tecnologías y para qué sirve cada una

| Tecnología o norma | Para qué | Por qué esta | Estado | Fuente |
| :-- | :-- | :-- | :-- | :-- |
| Zero Trust (confiar en nada por defecto) | Red y accesos del banco | Dos artículos sobre banca lo desarrollan | propuesto | [A-04] [A-05] |
| TLS 1.3 y certificados | Proteger datos en tránsito | PCI DSS 4.2.1 lo exige por redes públicas | verificado (norma) | [normas-internacionales] [A-01] |
| Cifrado AES + RSA | Proteger datos guardados y claves | Artículo sobre banca en línea | propuesto (solo resumen) | [A-02] |
| Doble factor (MFA) | Acceso a canales digitales y sistemas de tarjetas | Circular 008/2023 Art. 10 y PCI DSS 8.4.2 | verificado | [marco-legal-honduras] [normas-internacionales] |
| Certificados y firma electrónica | Comunicaciones seguras | Ley de Firmas Electrónicas; supervisa el Instituto de la Propiedad | verificado (ley); diseño propuesto | [marco-legal-honduras] [A-20] |
| SIEM con Wazuh (central de alertas) | Monitorear dispositivos de red | Artículos sobre SIEM en bancos | propuesto (solo resumen) | [A-16] [A-17] |
| Segmentación de red, SD-WAN, IPsec | Red entre 15 sucursales | ISO 27002 8.20 y 8.22 | propuesto | [normas-internacionales] [A-23] |
| TIA-942-C | Centro de datos | Norma de diseño del punto 6 | propuesto | [normas-internacionales] [A-21] |
| OWASP MSTG y escáneres de vulnerabilidades | Evaluar la app móvil y los servidores | Pruebas por terceros exigidas en GRD 793/2022 Art. 24 | verificado (norma); herramientas propuestas | [marco-legal-honduras] [A-08] [A-24] |
| NIST SP 800-61r3 | Ciclo de respuesta a incidentes | Guía vigente | verificado | [normas-internacionales] |
| NIST SP 800-88r2 | Destrucción segura de datos | Guía vigente | verificado | [normas-internacionales] [A-25] |
| Zotero y APA 7 | Bibliografía | Requisito del docente | propuesto (falta importar) | [caso-grupo-2-banco] [abierta] |

## 4. Las ideas que lo hacen funcionar

- **Cada dato con su estado:** verificado en fuente oficial, informe sin reabrir, o prensa. Lo de prensa se cita "según X, citado por Y" o no se usa [ADR-001-repo-de-investigacion-con-contexto] [cifras-fraude-y-banca-digital].
- **El banco responde por el 100 %** si no aplicó los lineamientos de la Circular 008/2023 (Art. 20). Es el argumento central de la justificación [marco-legal-honduras].
- **Los plazos reales ordenan el CSIRT:** aviso a la CNBS en 2 horas, reporte preliminar en 2 días hábiles, fraude cibernético al día hábil siguiente [marco-legal-honduras].
- **No hay ley especial de datos personales vigente:** la privacidad se apoya en la Constitución (Arts. 76, 100 y 182, que incluye el Hábeas Data), el Art. 34 de la Ley del Sistema Financiero y las normas de la CNBS [marco-legal-honduras].
- **Tres cifras fuertes para abrir:** 23.7 % de quienes tienen cuenta sufrió un intento de fraude, reclamos por phishing de 297 a 1,435, y USD 6.3 millones por filtración en finanzas [cifras-fraude-y-banca-digital].
- **Cuidado con lo derogado:** los Arts. 275 y 403 del Código Penal ya no rigen y el Art. 272 se cita en su versión reformada [marco-legal-honduras].
- **Sin citas textuales de lo no leído:** 13 artículos solo tienen resumen, así que se citan sin páginas ni frases entre comillas [auditoria-de-fuentes].

## 5. Cómo se vería terminado

Un documento maestro de 35 a 50 páginas con las 14 secciones, bibliografía APA 7, diagramas del centro de datos, de la red entre sucursales, de Zero Trust y del SIEM, una matriz de riesgos y políticas completas en anexos [caso-grupo-2-banco] [estructura-del-informe]. Se sube a Moodle antes del 2026-12-02 a las 23:00 (el cierre es el 2026-12-03 a las 00:00). Después viene la defensa oral [caso-grupo-2-banco].

## 6. Qué no sabemos todavía

- **Reparto de roles:** el plan propone 6 roles de 2 puntos cada uno, pero falta confirmarlo [abierta].
- **Datos del banco:** el caso es ficticio y no trae inventario de servidores, usuarios ni sucursales; el diagnóstico será de supuestos [caso-grupo-2-banco].
- **Método de riesgos:** el índice cita ISO 27005 y NIST CSF 2.0, pero ninguna nota decide cuál ordena la matriz [estructura-del-informe].
- **Zero Trust y centro de datos:** el modelo Zero Trust y la norma TIA-942-C se usan juntos, y ninguna nota explica cómo encajan [estructura-del-informe].
- **Cifras de ataques en Honduras:** no hay cifra oficial; Honduras no aparece en Kaspersky ni Fortinet, y el 1.8 millones viene de una empresa sin nombre vía prensa [cifras-fraude-y-banca-digital].
- **Las 828:** son casos registrados de estafas cotidianas según el Embajador de la UE, no "delitos informáticos" en general, y falta guardar URL y fecha [auditoria-de-fuentes] [abierta].
- **Ley de datos:** hay una propuesta de octubre de 2026 con texto no público; no se puede citar ningún artículo [marco-legal-honduras].
- **Firmas electrónicas:** no se comprobó que el inciso i) del Art. 27 siga vigente hoy [auditoria-de-fuentes].
- **Plan original contra repo:** el plan de trabajo original habla de 19 artículos y PCI DSS 4.0; las notas dicen 25 y 4.0.1 [caso-grupo-2-banco] [normas-internacionales].
- **Zotero:** los dos archivos de importación y las citas de normas y leyes aún no están cargados [abierta].

## 7. Qué probar primero

| # | Prueba | Qué confirma o rompe | Cómo se sabe que salió bien | Fuente |
| :-- | :-- | :-- | :-- | :-- |
| P1 | Confirmar el reparto de los 6 roles | Quién escribe qué; bloquea todo lo demás | Cada punto tiene responsable el 2026-11-29 | [abierta] |
| P2 | Importar a Zotero los dos archivos y las normas | Que la bibliografía APA 7 sale sin rehacer | Los 25 artículos y las normas importan sin errores | [abierta] |
| P3 | Escribir las secciones 1 a 6 | Que las fuentes alcanzan sin buscar más | Cada afirmación tiene su nota y el estado V o prensa | [estructura-del-informe] |
| P4 | Matriz de riesgos piloto con 5 riesgos del caso | Qué método (ISO 27005 o NIST CSF) sirve | Cada riesgo con probabilidad, impacto, control y norma | [normas-internacionales] |
| P5 | Un diagrama piloto: red entre sucursales | Que el formato de diagramas sirve para los otros tres | Se lee solo y muestra segmentación según ISO 27002 8.20 y 8.22 | [normas-internacionales] |
| P6 | Ensamblar un Word maestro con lo escrito | Longitud y formato APA 7 | Al menos 35 páginas antes de las secciones 11 y 12 | [caso-grupo-2-banco] |

## Glosario

- **Scopus:** base de datos de revistas y congresos científicos revisados por pares.
- **CNBS:** Comisión Nacional de Bancos y Seguros, que regula a los bancos en Honduras.
- **ISO/IEC 27001, 27002 y 27005:** normas internacionales para gestionar la seguridad de la información, sus controles y sus riesgos.
- **PCI DSS:** norma de seguridad de la industria de tarjetas de pago.
- **NIST:** instituto de normas de Estados Unidos; publica guías como el marco CSF 2.0 y las guías SP 800.
- **TIA-942:** norma para diseñar centros de datos.
- **Zero Trust:** modelo que no confía en ningún usuario ni equipo por defecto; todo se verifica en cada acceso.
- **TLS:** protocolo que cifra la conexión entre el usuario y el banco.
- **AES y RSA:** dos formas de cifrar; AES usa una sola clave y RSA un par de claves.
- **MFA (doble factor):** pedir dos pruebas de identidad, por ejemplo clave y código.
- **PKI y certificado digital:** sistema que emite documentos electrónicos que prueban quién es quién.
- **SIEM:** central que junta las alertas de seguridad de muchos equipos.
- **CSIRT:** equipo que detecta, responde y se recupera de incidentes de seguridad.
- **SD-WAN, IPsec:** tecnologías para conectar sucursales por redes seguras.
- **OWASP MSTG:** guía de pruebas de seguridad para apps móviles.
- **Hábeas Data:** derecho a ver y corregir los datos personales que otros guardan sobre uno.
- **Matriz de riesgos:** tabla que ordena los riesgos por probabilidad e impacto.
- **APA 7 y Zotero:** formato de citas y programa que las organiza.

## Relaciones

- [[caso-grupo-2-banco]] — lo que pide el docente
- [[estructura-del-informe]] — fuente por sección y calendario
- [[marco-legal-honduras]] — leyes y normas CNBS comprobadas
- [[cifras-fraude-y-banca-digital]] — cifras con su estado
- [[normas-internacionales]] — controles por norma
- [[auditoria-de-fuentes]] — qué se comprobó
- [[abierta]] — pendientes que quedan
