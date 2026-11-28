<task>
Download the full-text PDF of each Scopus article listed in the project guide, using only legal sources, and record which ones could and could not be downloaded. Spanish output.
</task>

<context>
- Folder: D:\UNICAH ARCHIVOS II\Seguridad Informatica\Proyecto_Final\scopus_articulos
- Read Guia_19_Articulos_Scopus_Banco.md: articles #1–#19 (and #20–#25 if that section exists), each with its APA citation and DOI.
- The user has institutional access to Scopus through UNICAH. The browser session may already be signed in.
</context>

<steps>
1. Create the folder scopus_articulos\pdf\ if it does not exist.
2. For each article, in this order, stop at the first source that gives the PDF:
   a. Open https://doi.org/<DOI> (the publisher page). If there is a free / Open Access "PDF" or "Download" button, or the UNICAH institutional access allows it, download it.
   b. Open the article's Scopus record and use "View at Publisher" / "Full text" options.
   c. Check Unpaywall: https://api.unpaywall.org/v2/<DOI>?email=unpaywall_01@example.com and use "best_oa_location.url_for_pdf" if it is not null (legal open-access copy: author repository, PubMed Central, university repository).
3. Save each PDF as: pdf\#NN_FirstAuthorSurname_Year.pdf (example: pdf\#01_Abbasi_2025.pdf).
4. Open each saved PDF and confirm it is the full article (title matches, more than 2 pages), not just an abstract page or a login page saved as PDF. If it is not, delete it and mark it as not downloaded.
5. Create pdf\00_Estado_descargas.md with a table: # | Primer autor (año) | DOI | Estado (Descargado / Sin acceso) | Fuente usada (editorial, UNICAH, Unpaywall) | Archivo.
</steps>

<done_when>
- Every article in the guide has a row in pdf\00_Estado_descargas.md.
- Each "Descargado" row has a real full-text PDF in pdf\ with the agreed name.
</done_when>

<rules>
- Use file tools to read and edit files; do not use the terminal to read files.
- Only create files under scopus_articulos\pdf\. Do NOT modify the guide, the .ris files, or anything else.
- Legal sources only: publisher sites, UNICAH institutional access, and Unpaywall open-access locations. NEVER use Sci-Hub, LibGen, Anna's Archive, ResearchGate scraping or any other pirate or shadow library.
- Never pay, never start a purchase or rental, never create accounts, never accept new terms.
- Do not enter or ask for passwords. If a page asks for login, skip that source, try the next one, and if none work mark the article "Sin acceso".
- Do not bypass CAPTCHAs. If one appears, skip that source.
- Download only PDFs of the articles in the guide, nothing else (no supplementary files, no other papers).
</rules>

<response>
Reply in Spanish, only:
ARCHIVOS: number of PDFs saved + path of 00_Estado_descargas.md
SIN ACCESO: one line per article not downloaded: #NN — first author (year) — DOI — reason
PENDIENTE: anything else, or "nada"
</response>
