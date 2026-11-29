> **Nota 2026-11-28:** este es el plan original. Los datos vigentes (25 artículos, PCI DSS v4.0.1, estado de verificación y pendientes) están en `contexto/`; el reparto de roles se decide en el pendiente P-014.

# Proyecto de Investigación III Parcial — Seguridad Informática (UNICAH)

## Datos Generales de la Clase y Portada
* **Universidad:** Universidad Católica de Honduras "Nuestra Señora Reina de la Paz" (UNICAH)
* **Campus:** Sagrado Corazón de Jesús (SCJ)
* **Asignatura:** Seguridad Informática
* **Sección:** 1101
* **Docente:** Luis Palma
* **Logo oficial:** archivo local (no se versiona)
* **Integrantes:** 6 integrantes (nombres pendientes de confirmar) — Fernando Barahona

---

## Caso Asignado: GRUPO 2
* **Título:** Diseño de un modelo de ciberseguridad para una institución bancaria
* **Organización del caso:** **Banco Protección Financiera**
* **Servicios:** Banca electrónica, aplicaciones móviles, transferencias, tarjetas y atención en 15 sucursales.
* **Problemática detectada:** Fraudes electrónicos, phishing, intentos de acceso a cuentas, filtración de información financiera y vulnerabilidades en sus servidores.
* **Producto final:** Modelo integral de ciberseguridad para servicios financieros.
* **Entrega en Moodle:** Apertura **mar 1 dic 2026**, cierre **jue 3 dic 2026 00:00** (meta real: **miércoles 2 de diciembre antes de las 11:00 p. m.**), seguido de **defensa oral**.

---

## Requisitos Obligatorios
* **Mínimo 10 artículos científicos indexados en Scopus** → *Ya contamos con 19 artículos reales verificados (2021–2026) en `scopus_articulos/`.*
* **Mínimo 5 normas o estándares relacionados** → Candidatos: ISO/IEC 27001:2022, ISO/IEC 27002:2022, ISO/IEC 27005, PCI DSS v4.0, NIST CSF 2.0, NIST SP 800-61, NIST SP 800-88, ANSI/TIA-942; más normativa hondureña (Código Penal — delitos informáticos; resoluciones/normas CNBS sobre riesgo tecnológico, por verificar texto oficial).
* **Bibliografía en formato APA 7** (gestionada con Zotero desde `scopus_articulos/scopus_19_articulos_zotero.ris`).
* **Extensión sugerida:** 35 a 50 páginas.
* **Elementos propios obligatorios:** Diagramas, matrices de riesgo y políticas propias elaboradas para el *Banco Protección Financiera*.

---

## Estructura Obligatoria (14 Secciones) y Mapeo de los 12 Puntos

| Sección | Título obligatorio | Puntos / Contenido que integra |
| :---: | :--- | :--- |
| **1** | Introducción y antecedentes | Contexto de ciberseguridad bancaria y presentación del caso |
| **2** | Planteamiento del problema | Problemática de fraude, phishing, accesos indebidos, filtraciones y servidores vulnerables |
| **3** | Objetivos generales y específicos | Objetivo general (modelo integral) + objetivos específicos alineados a los 12 puntos |
| **4** | Justificación | Impacto financiero, operativo, legal/CNBS y reputacional para el banco |
| **5** | Marco teórico | **Punto 3** (principios en transacciones: CIA, autenticación, no repudio) + bases teóricas de **Puntos 4 y 5** (criptografía y PKI) + conceptos base |
| **6** | Investigación científica y referencias Scopus | Síntesis y tabla comparativa de los **19 artículos Scopus** (`scopus_articulos/Guia_19_Articulos_Scopus_Banco.md`) |
| **7** | Diagnóstico de la organización | Análisis situacional de *Banco Protección Financiera* (15 sucursales, canales digitales y 5 brechas detectadas) |
| **8** | Análisis de riesgos | **Punto 1** (delitos informáticos financieros) + **Punto 2** (amenazas y riesgos bancarios) + **Matriz de riesgos propia** |
| **9** | Propuesta de seguridad informática | **Punto 4** (criptografía simétrica/asimétrica) + **Punto 5** (certificados digitales/TLS) + **Punto 10** (herramientas/metodologías de evaluación de vulnerabilidades) |
| **10** | Diseño de arquitectura y controles | **Punto 6** (centro de datos bancario) + **Punto 7** (clasificación de usuarios y segregación de funciones) + **Punto 8** (arquitectura de redes entre 15 sucursales) + **Punto 9** (gestión y monitoreo de dispositivos de red) |
| **11** | Políticas y procedimientos | **Punto 11** (diseño de CSIRT financiero) + **Punto 12** (políticas de privacidad, confidencialidad y destrucción documental) |
| **12** | Conclusiones y recomendaciones | Cierre técnico y hoja de ruta de implementación por fases |
| **13** | Bibliografía APA 7 | Generada con Zotero (19+ Scopus + normas + legislación hondureña) |
| **14** | Anexos documentales | Políticas completas, playbooks CSIRT, formatos de destrucción, declaración de uso de herramientas de apoyo, evidencia del proceso |

---

## Reparto Propuesto para 6 Integrantes (2 puntos c/u, ~6–7 páginas netas c/u)
1. **Rol 1 (Puntos 1 y 2):** Delitos informáticos financieros + Amenazas y riesgos bancarios → **Secc. 7 y 8** (+ Matriz de riesgo).
2. **Rol 2 (Puntos 3 y 7):** Principios de seguridad en transacciones + Clasificación de usuarios y segregación de funciones → **Secc. 1, 4, 5 (parte) y 10 (IAM/SoD)**.
3. **Rol 3 (Puntos 4 y 5):** Criptografía simétrica/asimétrica + Certificados digitales y comunicaciones seguras → **Secc. 5 (bases cripto) y 9 (propuesta cripto/PKI/TLS)**.
4. **Rol 4 (Puntos 6 y 8):** Diseño de centro de datos bancario + Arquitectura de red entre 15 sucursales → **Secc. 2, 3 y 10 (DC + topología de red + diagramas)**.
5. **Rol 5 (Puntos 9 y 10):** Gestión y monitoreo de red (SIEM/SNMP) + Evaluación de vulnerabilidades → **Secc. 6 (consolidar Scopus), 9 (pentesting) y 10 (monitoreo)**.
6. **Rol 6 (Puntos 11 y 12):** CSIRT financiero + Políticas de privacidad, confidencialidad y destrucción documental → **Secc. 11 completa + Secc. 12**.

---

## Calendario de Trabajo
* **Vie 27 nov:** ✅ Acceso a Scopus verificado y 19 artículos reales exportados para Zotero (`scopus_articulos/`). Pendiente: confirmar reparto con los 6 integrantes y elegir rol de Fernando.
* **Sáb 28 nov:** Investigar normas (ISO 27001/27002/27005, PCI DSS v4.0, NIST CSF 2.0 / 800-61 / 800-88, TIA-942, Código Penal HN y CNBS) con Gemini Deep Research + confirmar citas en Zotero.
* **Dom 29 nov:** Redactar Secciones 1–6 (Fernando reescribe con sus palabras; revisión técnica + 3 preguntas tipo jurado por sección).
* **Lun 30 nov:** Redactar Secciones 7–8 + Matriz de Riesgos + diagramas preliminares.
* **Mar 1 dic:** Redactar Secciones 9–10 + diagramas de centro de datos, red entre 15 sucursales y Zero Trust/SIEM.
* **Mié 2 dic (mañana):** Redactar Secciones 11–12 + políticas propias y anexos.
* **Mié 2 dic (tarde / antes 11:00 p. m.):** Integrar Word maestro APA 7 (35–50 págs.), verificar citas Zotero, convertir a PDF, revisar visualmente y subir a Moodle.

---

## Estructura de esta Carpeta (`Proyecto_Final/`)
* `PROYECTO DE INVESTIGACION III PARCIAL.pdf` — Instrucciones oficiales del docente.
* `00_Plan_y_Estado_Proyecto.md` — Este mapa maestro de estado, estructura y calendario.
* `scopus_articulos/` — **19 artículos científicos reales de Scopus**:
  * `scopus_19_articulos_zotero.ris` (archivo combinado listo para Zotero)
  * `Guia_19_Articulos_Scopus_Banco.md` (citas APA 7, DOIs, resúmenes y asignación por rol)
  * 6 archivos `.ris` originales por clúster de búsqueda
* `borradores_secciones/` — Para borradores y versiones reescritas de cada sección.
* `diagramas/` — Para diagramas de arquitectura de red, centro de datos, flujo CSIRT y matriz de riesgos.
* `normas_y_fuentes/` — Para fichas de normas ISO/NIST/PCI DSS/CNBS y reportes de Gemini Deep Research.
