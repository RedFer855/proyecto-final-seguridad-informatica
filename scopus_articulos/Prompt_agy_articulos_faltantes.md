<task>
Find 6 additional Scopus-indexed articles (2021–2026) that cover the gaps of a banking cybersecurity project, export them as RIS, and add them to the existing guide. Spanish output.
</task>

<context>
- Project folder: D:\UNICAH ARCHIVOS II\Seguridad Informatica\Proyecto_Final\scopus_articulos
- Read Guia_19_Articulos_Scopus_Banco.md to see the format and the 19 articles already chosen (do NOT repeat any of those DOIs).
- Case: "Banco Protección Financiera", a bank with online banking, mobile app, transfers, cards and 15 branches.
- Use Scopus (scopus.com) with the UNICAH institutional login, same as last time. Filters: years 2021–2026, document type Article or Conference Paper, English or Spanish.
</context>

<steps>
1. Search Scopus for ONE best article per gap (prefer banking/financial context; if none exists, accept a general enterprise one that is clearly applicable):
   - G5 (point 5): PKI, digital certificates, X.509, mutual TLS, certificate management. Query idea: TITLE-ABS-KEY(("public key infrastructure" OR "digital certificate*" OR "mutual TLS") AND (bank* OR financ* OR payment*))
   - G6 (point 6): data center design, resilience, redundancy, availability, physical security. Query idea: TITLE-ABS-KEY("data center" AND (resilien* OR redundan* OR "physical security" OR availability) AND (bank* OR financ* OR security))
   - G7 (point 7): role-based access control, segregation/separation of duties, least privilege, insider threat. Query idea: TITLE-ABS-KEY(("segregation of duties" OR "separation of duties" OR "role-based access control" OR "insider threat") AND (bank* OR financ*))
   - G8 (point 8): branch / wide-area network security: SD-WAN, IPsec VPN, network segmentation between branches. Query idea: TITLE-ABS-KEY(("SD-WAN" OR "IPsec" OR "branch network" OR "network segmentation") AND security)
   - G10 (point 10): vulnerability scanning of servers/networks: Nessus, OpenVAS, Nmap, comparative evaluation. Query idea: TITLE-ABS-KEY(("vulnerability scanner*" OR Nessus OR OpenVAS) AND (evaluat* OR compar*))
   - G12 (point 12): secure data deletion, media sanitization, data remanence, document destruction. Query idea: TITLE-ABS-KEY(("data sanitization" OR "media sanitization" OR "secure deletion" OR "data remanence" OR "secure erase"))
2. For each pick, open its Scopus record and confirm it is indexed (has a Scopus record page) and has a DOI. Prefer more cited / more recent if two are equally relevant.
3. Export the 6 picks from Scopus as RIS (include abstract and keywords) and save the export as: scopus_6_articulos_extra.ris in the project folder.
4. Append a new section at the end of Guia_19_Articulos_Scopus_Banco.md titled "## Artículos adicionales (cobertura de puntos 5, 6, 7, 8, 10 y 12)", numbered #20 to #25, same format as the existing entries: APA 7 citation, "Sirve para", "Aporte clave al banco".
</steps>

<done_when>
- scopus_6_articulos_extra.ris exists with 6 records, each with DO and AB fields.
- The guide has entries #20–#25, one per gap, none repeating the 19 existing DOIs.
</done_when>

<rules>
- Use file tools to read and edit files; do not use the terminal to read files.
- Only create scopus_6_articulos_extra.ris and append to Guia_19_Articulos_Scopus_Banco.md. Do NOT modify scopus_19_articulos_zotero.ris, the other .ris files, or the existing 19 entries.
- "Aporte clave al banco" must use ONLY facts stated in the Scopus abstract. Never add numbers or claims from your own knowledge. If the abstract does not say it, do not write it.
- Do not use Google Scholar, arXiv, ResearchGate or vendor pages as the source: every article must have a Scopus record.
- If for a gap you cannot find any reasonable Scopus article, leave it out and report it; do not force an unrelated one.
- Do not enter or ask for passwords; if Scopus needs login, stop and tell me.
</rules>

<response>
Reply in Spanish, only:
ARCHIVOS: files created or modified
ARTÍCULOS: one line per gap: G# — first author (year) — DOI — Scopus EID
PENDIENTE: gaps without an article, or "nada"
</response>
