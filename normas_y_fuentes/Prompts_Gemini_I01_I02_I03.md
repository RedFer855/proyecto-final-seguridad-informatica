# Prompts para Gemini Deep Research: normas, marco legal y contexto

| ID | Pregunta | Tipo | Riesgo | Depende de |
|---|---|---|---|---|
| I-01 | ¿Qué exige cada norma internacional y qué controles aplican a un banco? | A, datos | Medio (citas y versiones) | — |
| I-02 | ¿Qué leyes y normas de Honduras aplican a la ciberseguridad bancaria? | A, datos | **Crítico** (artículos de ley) | — |
| I-03 | ¿Qué cifras reales hay de fraude y ciberataques a la banca en Honduras y Centroamérica? | A, datos | Medio (cifras) | — |

**Cómo lanzarlas:**
- Abre una conversación nueva de Gemini para cada investigación y activa Deep Research.
- Pega el prompt como texto, no como archivo adjunto.
- No adjuntes nada más.

---

## I-01

```
I-01 — Normas y estándares internacionales de ciberseguridad aplicables a un banco

IMPORTANTE: Esta es una consulta de datos puntuales. No escribas una guía general de ciberseguridad, no expliques qué es un banco y no hagas recomendaciones.

OBJETIVO
Para cada norma de la lista: versión vigente, qué exige y qué controles concretos aplican a un banco con banca en línea, app móvil, tarjetas y 15 sucursales.

CONTEXTO (solo lo que cambia la respuesta)
- Proyecto universitario (UNICAH, Honduras, clase de Seguridad Informática) sobre un banco ficticio: "Banco Protección Financiera", con banca electrónica, app móvil, transferencias, tarjetas y 15 sucursales.
- Problemas del caso: fraude electrónico, phishing, intentos de acceso a cuentas, filtración de información financiera y servidores vulnerables.
- El informe exige mínimo 5 normas o estándares con cita APA 7.
- Los 12 puntos del proyecto: 1 delitos informáticos financieros, 2 amenazas y riesgos, 3 principios de seguridad en transacciones, 4 criptografía, 5 certificados digitales y comunicaciones seguras, 6 centro de datos, 7 clasificación de usuarios y segregación de funciones, 8 red entre sucursales, 9 gestión y monitoreo de red, 10 evaluación de vulnerabilidades, 11 CSIRT, 12 privacidad, confidencialidad y destrucción documental.

YA SABEMOS (no investigar ni repetir)
- Ya tenemos 25 artículos científicos de Scopus. No busques artículos científicos.

NORMAS A REPORTAR (una ficha por cada una)
1. ISO/IEC 27001
2. ISO/IEC 27002
3. ISO/IEC 27005
4. PCI DSS
5. NIST Cybersecurity Framework (CSF)
6. NIST SP 800-61 (gestión de incidentes)
7. NIST SP 800-88 (sanitización de medios)
8. ANSI/TIA-942 (centros de datos)

ENTREGA
- Una tabla por norma con estas filas:
  a) Nombre oficial completo y versión vigente a 2026 (año de publicación; si hay una revisión reciente, cuál reemplaza a cuál)
  b) Organismo que la publica
  c) Qué es y qué exige, en 3 líneas como máximo
  d) Estructura (por ejemplo: número de controles, dominios, funciones o requisitos)
  e) Hasta 5 controles o requisitos concretos que aplican al caso del banco, con su número o identificador oficial (ejemplo: "A.5.15 Control de acceso")
  f) Punto(s) del proyecto (1 a 12) donde se usa
  g) Cita en APA 7
  h) Enlace a la página oficial de la norma
  i) Certeza: Confirmado (la fuente oficial lo dice) / Probable (fuente secundaria) / No encontrado
- Debajo de todas las tablas, máximo 150 palabras con contradicciones entre fuentes o advertencias (por ejemplo, versiones que ya fueron retiradas).
- Sin introducción, sin resumen ejecutivo, sin conclusiones.

REGLAS
- Usa primero las fuentes oficiales: iso.org, pcisecuritystandards.org, nist.gov / csrc.nist.gov, tiaonline.org y tia-942.org.
- Blogs y consultoras solo si no hay fuente oficial, con certeza Probable.
- Los números de control deben existir en la versión vigente. Si no puedes confirmar un número, escribe "No encontrado"; no lo inventes.
- Si no encuentras un dato, escribe "No encontrado". No lo deduzcas.
- Español claro.
```

---

## I-02

```
I-02 — Marco legal y regulatorio de Honduras para la ciberseguridad bancaria

IMPORTANTE: Esta es una consulta de datos puntuales. No escribas una guía general, no hagas análisis jurídico propio y no hagas recomendaciones. Solo reporta qué dice el texto oficial.

OBJETIVO
¿Qué leyes, reglamentos y normas vigentes en Honduras regulan los delitos informáticos, la seguridad de la información, el riesgo tecnológico y la protección de datos en las instituciones bancarias?

CONTEXTO (solo lo que cambia la respuesta)
- Proyecto universitario (UNICAH, Honduras) sobre un banco ficticio hondureño: "Banco Protección Financiera", con banca electrónica, app móvil, transferencias, tarjetas y 15 sucursales.
- Problemas del caso: fraude electrónico, phishing, accesos no autorizados a cuentas y filtración de información financiera.
- Necesitamos citar artículos de ley y normas reales en APA 7.

YA SABEMOS (no investigar ni repetir)
- Las normas internacionales (ISO 27001, PCI DSS, NIST) se investigan aparte. No las incluyas.

PUNTOS A RESPONDER
1. Código Penal de Honduras vigente (Decreto 130-2017): ¿qué artículos tipifican delitos informáticos o relacionados (acceso no autorizado a sistemas, daño informático, fraude o estafa informática, suplantación de identidad, violación de secretos o datos)? Para cada artículo: número, nombre del delito, resumen de la conducta y pena.
2. Comisión Nacional de Bancos y Seguros (CNBS): ¿qué resoluciones o normas vigentes regulan la gestión del riesgo tecnológico, la seguridad de la información o la ciberseguridad en instituciones del sistema financiero? Para cada una: número de resolución, fecha, nombre y qué exige.
3. CNBS: ¿existe alguna norma sobre reporte o notificación de incidentes de ciberseguridad, o sobre seguridad en canales electrónicos y banca en línea? Número, fecha y qué exige.
4. ¿Existe en Honduras una ley de protección de datos personales vigente? Si no existe, ¿hay un proyecto de ley en trámite (número y estado)? ¿Qué otras normas protegen datos personales (Constitución, hábeas data, Ley de Transparencia y Acceso a la Información Pública)?
5. ¿Qué norma regula el secreto o la confidencialidad bancaria en Honduras (por ejemplo, la Ley del Sistema Financiero)? Número de decreto y artículo.
6. ¿Existe una ley o norma hondureña sobre firma electrónica o certificados digitales? Número de decreto, año y entidad que la supervisa.
7. ¿Existe una estrategia nacional de ciberseguridad o un CSIRT nacional o sectorial en Honduras? Nombre, entidad responsable y fecha.
8. ¿Honduras es parte del Convenio de Budapest sobre la Ciberdelincuencia? Estado (firmado, ratificado, invitado o no) y fecha.

ENTREGA
- Una tabla con columnas: # | Punto | Respuesta | Norma exacta (nombre, número, artículo) | Fuente oficial (enlace) | Fecha de la fuente | Certeza
- Certeza solo puede ser: Confirmado (el texto oficial lo dice) / Probable (fuente secundaria) / No encontrado.
- Para el punto 1, una fila por artículo del Código Penal.
- Debajo de la tabla, la cita APA 7 de cada ley o norma usada.
- Máximo 150 palabras con contradicciones o advertencias (por ejemplo, reformas recientes o normas derogadas).
- Sin introducción, sin resumen ejecutivo, sin conclusiones.

REGLAS
- Usa primero las fuentes oficiales: cnbs.gob.hn, tsc.gob.hn (biblioteca virtual de leyes), congresonacional.hn, poderjudicial.gob.hn, La Gaceta y coe.int (Convenio de Budapest).
- Blogs, noticias y despachos de abogados solo si no hay fuente oficial, con certeza Probable.
- NUNCA inventes números de artículo, de resolución o de decreto. Si no puedes confirmarlo en el texto oficial, escribe "No encontrado".
- Si una norma fue derogada o reformada, dilo con la fecha.
- Español claro, sin lenguaje jurídico innecesario.
```

---

## I-03

```
I-03 — Cifras reales de fraude y ciberataques a la banca en Honduras y Centroamérica (2022–2026)

IMPORTANTE: Esta es una consulta de datos puntuales. No escribas una guía general, no expliques qué es el phishing y no hagas recomendaciones.

OBJETIVO
¿Qué cifras publicadas y verificables existen sobre fraude electrónico, phishing y ciberataques contra la banca y sus clientes en Honduras y en Centroamérica entre 2022 y 2026?

CONTEXTO (solo lo que cambia la respuesta)
- Proyecto universitario (UNICAH, Honduras) sobre un banco ficticio hondureño: "Banco Protección Financiera".
- Las cifras se usarán en la introducción y el planteamiento del problema de un informe académico; cada una necesita fuente citable en APA 7.
- Problemas del caso: fraude electrónico, phishing, accesos no autorizados a cuentas, filtración de información financiera y servidores vulnerables.

YA SABEMOS (no investigar ni repetir)
- Ya tenemos artículos científicos de Scopus; no busques artículos académicos.
- Leyes y normas se investigan aparte; no las incluyas.

PUNTOS A RESPONDER
1. Honduras: número de denuncias o casos de fraude electrónico, estafa por medios electrónicos o delitos informáticos por año (Ministerio Público, Policía Nacional / DPI, CNBS o Comisionado de Protección al Usuario Financiero).
2. Honduras: incidentes o alertas públicas de phishing o suplantación dirigidos a clientes de bancos hondureños (fecha, entidad afectada si es pública, fuente).
3. Honduras: incidentes de ciberseguridad conocidos que afectaron a instituciones financieras o del Estado (ataques, filtraciones o ransomware), con fecha y fuente.
4. Centroamérica: cifras de ciberataques o fraude financiero por país o de la región en informes de organismos (OEA, BID, CEPAL, FELABAN) o de fabricantes de seguridad reconocidos (Kaspersky, ESET, Fortinet, Check Point).
5. América Latina: cifra más reciente del costo promedio de una filtración de datos en el sector financiero o en la región (por ejemplo, el informe Cost of a Data Breach de IBM).
6. Honduras: datos sobre el uso de banca en línea o móvil (porcentaje o número de usuarios, transacciones digitales) de BCH, CNBS o la Asociación Hondureña de Instituciones Bancarias (AHIBA).

ENTREGA
- Una tabla con columnas: # | Punto | Cifra o hecho | Año o período del dato | Fuente (organismo + nombre del informe o nota) | Enlace | Certeza
- Certeza solo puede ser: Confirmado (fuente oficial u organismo lo publica) / Probable (nota de prensa que cita a la fuente) / No encontrado.
- Varias filas por punto si hay varias cifras.
- Debajo de la tabla, la cita APA 7 de cada fuente usada.
- Máximo 150 palabras con contradicciones entre fuentes o advertencias.
- Sin introducción, sin resumen ejecutivo, sin conclusiones.

REGLAS
- Usa primero las fuentes oficiales: mp.hn, sepol.hn / policia nacional, cnbs.gob.hn, bch.hn, ahiba.hn, oas.org, iadb.org, cepal.org y los informes originales de los fabricantes.
- Las notas de prensa (La Prensa, El Heraldo, Proceso Digital, Criterio.hn) solo si citan una fuente; anota cuál, con certeza Probable.
- No estimes, no promedies y no extrapoles cifras de otros países a Honduras. Si no hay dato de Honduras, escribe "No encontrado".
- Cada cifra con su año. No mezcles años distintos en una sola cifra.
- Español claro.
```
