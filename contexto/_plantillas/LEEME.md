# Protocolo de escritura en `contexto/`

Para **leer**, entra por [`../INDEX.md`](../INDEX.md). Para **escribir**, copia la plantilla que toca:

| Vas a escribir… | Plantilla | Carpeta |
| :-- | :-- | :-- |
| Una investigación (prompt + resultado revisado) | `plantilla-investigacion.md` | `55-investigaciones/` |
| Un hecho externo (norma, ley, cifra, artículo) | `plantilla-referencia.md` | `50-referencia/` o `30-articulos/` |
| Una decisión | `plantilla-adr.md` | `45-decisiones/` |
| Una sesión de trabajo | `plantilla-sesion.md` | `70-bitacora/AAAA-MM/` |
| Cualquier otra nota | `plantilla-nota.md` | la carpeta que corresponda |

Frontmatter obligatorio: `title`, `type`, `status`, `date`, `updated`, `summary`, `autor` (alias de
`contexto/.control/equipo.json`). Después de crear o cambiar notas: `node scripts/contexto/build-index.js` y
`node scripts/contexto/verificar.js`.
