# AGENTS.md — Modelo de ciberseguridad para Banco Protección Financiera (UNICAH, Grupo 2)

> Punto de entrada único para cualquier agente (Claude Code, Antigravity, opencode, Gemini, Codex) y para las personas
> del equipo. El conocimiento vive en [`contexto/`](contexto/) y se consulta **por índice, no de corrido**.

## Qué es el proyecto

Proyecto de investigación del III parcial de Seguridad Informática (UNICAH, sección 1101). Caso del Grupo 2: diseñar un
modelo integral de ciberseguridad para un banco hondureño ficticio con banca en línea, app móvil, tarjetas y 15
sucursales. Entrega en Moodle a más tardar el 2026-12-02 y defensa oral.

**Lo primero que se lee:** `contexto/10-caso/caso-grupo-2-banco.md`.

## Reglas de oro

1. **Toda afirmación del informe lleva fuente.** Artículos: ficha `A-NN` de `30-articulos/`. Normas, leyes y cifras:
   `50-referencia/`. Si un dato no está ahí, no se cita.
2. **Estado de verificación:** V = comprobado en la fuente oficial; I = informe de Gemini con fuente, sin reabrir;
   N o Prensa = no se cita como hecho. Lo pendiente está en `contexto/80-deuda/abierta.md`.
3. **Nada inventado.** El aporte de un artículo sin PDF sale solo de su resumen oficial de Scopus. Sin citas textuales
   con página si no hay PDF. Ningún número de artículo de ley, control o cifra sin fuente.
4. **Fuentes legales.** PDF solo de la editorial, del acceso de UNICAH o de Unpaywall. Nunca Sci-Hub, LibGen ni
   similares. Los PDF no entran a git.
5. **Sin datos personales ni secretos en el repo** (correos, teléfonos, rutas absolutas, contraseñas).
6. **Lo que se decide en un chat no existe** hasta que está en `contexto/` como ADR o nota.
7. **Redacción:** español directo, fechas AAAA-MM-DD, sin "solución integral", "robusto" ni "mejores prácticas".

## Cómo entrar en frío

1. Este archivo y `contexto/10-caso/caso-grupo-2-banco.md`.
2. [`contexto/INDEX.md`](contexto/INDEX.md): una línea por nota. Léelo entero.
3. Abre solo las 3 a 6 notas que la tarea necesita.
4. Si no alcanza: `graphify query "<pregunta>"` sobre `graphify-out/` y luego el archivo.

| Vas a… | Empieza por |
| :-- | :-- |
| Redactar una sección | `contexto/85-entrega/estructura-del-informe.md` |
| Citar un artículo | `contexto/30-articulos/A-NN-*.md` |
| Citar una norma, ley o cifra | `contexto/50-referencia/` |
| Saber qué falta comprobar | `contexto/80-deuda/abierta.md` |
| Saber qué se comprobó y contra qué | `contexto/60-qa/auditoria-de-fuentes.md` |
| Lanzar una investigación | `contexto/_plantillas/plantilla-investigacion.md` |

## Verificación

```bash
node scripts/contexto/build-index.js   # regenera contexto/INDEX.md e INDEX-*.md
node scripts/contexto/verificar.js     # 0 errores
node --test scripts/contexto/lib.test.js
```

## Al terminar

| Hiciste… | Va en… |
| :-- | :-- |
| Una sesión de trabajo | `contexto/70-bitacora/AAAA-MM/AAAA-MM-DD-autor-titulo.md` |
| Comprobaste un dato | Fila en `contexto/60-qa/auditoria-de-fuentes.md` y quitarlo de `80-deuda/abierta.md` |
| Una decisión con alternativas | ADR en `contexto/45-decisiones/` |
| Algo pendiente | Ítem `P-NNN` en `contexto/80-deuda/abierta.md` |

Toda nota lleva el frontmatter de `contexto/_plantillas/` y `autor` registrado en `contexto/.control/equipo.json`.

## Grafo (graphify)

`graphify-out/` es un índice local, nunca versionado. Se regenera con `/graphify` dentro de un agente. Lo que diga el
grafo se comprueba en el archivo antes de afirmarlo.

## Mapa de archivos

| Ruta | Qué es |
| :-- | :-- |
| `contexto/` | Conocimiento del proyecto (notas indexadas) |
| `scopus_articulos/` | Guía de artículos, RIS para Zotero, resúmenes en español, prompts de agy; `pdf/` fuera de git |
| `normas_y_fuentes/` | Prompts de Gemini e informes originales I-01 a I-03 |
| `borradores_secciones/`, `diagramas/` | Trabajo del informe |
| `00_Plan_y_Estado_Proyecto.md` | Plan y calendario original |
| `scripts/contexto/` | Índice y verificador del contexto |
