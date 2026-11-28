#!/usr/bin/env node
// Construye graphify-out/graph.json desde las notas de contexto/, sin LLM:
//   nodos  = cada nota + los 12 puntos del proyecto
//   aristas = wikilinks entre notas ("references") y artículo → punto ("supports", del campo `puntos:`)
//
//   node scripts/contexto/build-graph.js
//   graphify cluster-only . --no-label      # comunidades, GRAPH_REPORT.md y graph.html
//
// graphify-out/ no se versiona (ADR-001).
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("./lib.js");

const ROOT = path.resolve(__dirname, "..", "..");
const PUNTOS = [
  "Delitos informáticos financieros", "Amenazas y riesgos bancarios", "Principios de seguridad en transacciones",
  "Criptografía simétrica y asimétrica", "Certificados digitales y comunicaciones seguras", "Centro de datos bancario",
  "Clasificación de usuarios y segregación de funciones", "Redes entre sucursales", "Gestión y monitoreo de red",
  "Evaluación de vulnerabilidades", "CSIRT financiero", "Privacidad, confidencialidad y destrucción documental",
];

const id = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const notas = L.leerNotas(ROOT).filter((n) => n.fm && !L.RETIRADOS.has(n.fm.status));
const porNombre = new Map(notas.map((n) => [n.nombre.toLowerCase(), n]));

const nodes = [];
const links = [];
const visto = new Set();
const arista = (a, b, relation, source_file) => {
  const k = [a, b, relation].join("|");
  if (a === b || visto.has(k)) return;
  visto.add(k);
  links.push({ source: a, target: b, relation, confidence: "EXTRACTED", source_file, _origin: "contexto" });
};

PUNTOS.forEach((p, i) => nodes.push({
  id: `punto_${i + 1}`, label: `Punto ${i + 1}: ${p}`, file_type: "concept", norm_label: id(p), source_file: "contexto/10-caso/caso-grupo-2-banco.md",
}));

for (const n of notas) {
  nodes.push({
    id: id(n.nombre), label: String(n.fm.title || n.nombre), file_type: "document", norm_label: id(n.nombre),
    source_file: `contexto/${n.rel}`, type: n.fm.type, status: n.fm.status, summary: n.fm.summary || "",
  });
}
for (const n of notas) {
  const cuerpo = fs.readFileSync(path.join(ROOT, "contexto", n.rel), "utf8");
  for (const m of cuerpo.matchAll(/\[\[([^\]|#]+)/g)) {
    const destino = porNombre.get(L.destinoEnlace(m[1]).toLowerCase());
    if (destino) arista(id(n.nombre), id(destino.nombre), "references", `contexto/${n.rel}`);
  }
  const pts = cuerpo.match(/^puntos:\s*\[([^\]]*)\]/m);
  if (pts) for (const p of pts[1].split(",").map((x) => parseInt(x, 10)).filter((x) => x >= 1 && x <= 12)) {
    arista(id(n.nombre), `punto_${p}`, "supports", `contexto/${n.rel}`);
  }
}
for (let i = 1; i <= 12; i++) arista("caso_grupo_2_banco", `punto_${i}`, "contains", "contexto/10-caso/caso-grupo-2-banco.md");

const out = path.join(ROOT, "graphify-out");
fs.mkdirSync(out, { recursive: true });
const grafo = { directed: false, multigraph: false, graph: {}, nodes, links, hyperedges: [] };
fs.writeFileSync(path.join(out, "graph.json"), JSON.stringify(grafo, null, 1), "utf8");
console.log(`graph.json · ${nodes.length} nodos · ${links.length} aristas`);
