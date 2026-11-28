---
title: "ADR-001 — Repo de investigación con el esquema de contexto de ANALOGOS"
type: adr
status: vigente
estado: aceptado
date: 2026-11-28
updated: 2026-11-28
summary: "El proyecto se guarda como repo git con contexto/ indexado, auditoría de fuentes y lista de verificación manual; los PDF de editoriales quedan fuera de git."
autor: fernando
scope: ["contexto/", "scripts/contexto/", "scopus_articulos/"]
---

# ADR-001 — Repo de investigación con el esquema de contexto de ANALOGOS

## Contexto

La investigación del proyecto (25 artículos Scopus, 3 investigaciones de Gemini revisadas, normas, leyes y cifras)
estaba repartida en archivos sueltos y en el chat. Para redactar el informe y preparar la defensa hace falta saber
qué está verificado, contra qué fuente, y qué falta comprobar a mano.

## Decisión

1. Se usa el esquema de `contexto/` de los proyectos anteriores: notas con frontmatter, `INDEX.md` generado por
   `scripts/contexto/build-index.js` y verificador `scripts/contexto/verificar.js`.
2. Carpetas propias del proyecto: `10-caso`, `30-articulos` (una ficha `A-NN` por artículo), `50-referencia`,
   `55-investigaciones`, `60-qa` (auditoría), `80-deuda` (verificación manual pendiente) y `85-entrega`.
3. Cada dato lleva su estado: **Verificado** (comprobado en la fuente oficial), **Informe** (lo dice el informe de
   Gemini con fuente, sin comprobar) o **No verificado**.
4. Los PDF de los artículos se guardan en `scopus_articulos/pdf/` pero **no entran a git**: son de las editoriales.
5. Grafo con graphify en `graphify-out/`, que tampoco se versiona.

## Alternativas descartadas

- Seguir con archivos sueltos: no deja ver qué está verificado.
- Un solo documento largo: difícil de consultar por punto del proyecto.

## Consecuencias

- Antes de citar un dato en el informe se busca su nota y su estado.
- Lo que queda en `80-deuda/abierta.md` no se cita como hecho hasta comprobarlo.

## Relaciones

- [[auditoria-de-fuentes]] — registro de verificación
- [[abierta]] — verificación manual pendiente
