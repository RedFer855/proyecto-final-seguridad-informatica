# Resúmenes en español de los 14 artículos sin texto completo

> **Nota 2026-11-28:** el artículo #11 (Księżopolski) ya tiene PDF; los que quedan solo con resumen son 13.

**Fuente única:** el resumen (*abstract*) oficial de cada artículo en Scopus, tomado de `scopus_19_articulos_zotero.ris` y `scopus_6_articulos_extra.ris`. No se agregó nada que no esté en ese resumen.

## Cómo citar sin tener el PDF
- **Sí puedes** citar **parafraseando**, es decir, con tus palabras: `(Autor, año)`. Los ejemplos de abajo son paráfrasis listas para adaptar.
- **No pongas citas textuales entre comillas con número de página.** Sin el PDF no puedes verificar la página ni la frase exacta.
- **No agregues datos que no estén aquí** (porcentajes, nombres de herramientas, países). Si el resumen no lo dice, no lo sabemos.
- En la bibliografía usa la cita APA 7 de `Guia_19_Articulos_Scopus_Banco.md`; es la misma tengas o no el PDF.

---

## Punto 9: Monitoreo y SIEM

### #16 Samonte et al. (2024): SIEM con inteligencia artificial en instituciones financieras
- **Qué hicieron:** Estudio (análisis, sin experimento) sobre el papel del SIEM en la ciberseguridad de instituciones financieras y el efecto de integrarle IA.
- **Qué dice:**
  - El sector financiero depende de tecnologías digitales y por eso es un blanco importante de ciberataques.
  - El SIEM tradicional es bueno reuniendo y analizando eventos de muchas fuentes, pero tiene límites frente a amenazas sofisticadas y cambiantes.
  - Integrarle IA (aprendizaje automático, detección en tiempo real y análisis predictivo) aumenta la precisión de detección, reduce falsos positivos y permite mitigar de forma más proactiva.
  - Incluye un análisis del panorama de amenazas actual y de los métodos tradicionales de ciberseguridad.
- **Ejemplo de cita:** Los sistemas SIEM tradicionales centralizan y analizan eventos de seguridad de múltiples fuentes, pero su integración con inteligencia artificial permite mejorar la precisión de detección y reducir los falsos positivos en instituciones financieras (Samonte et al., 2024).

### #17 Saputra et al. (2025): Monitoreo en tiempo real con SIEM y honeypots en un banco
- **Qué hicieron:** Diseñaron e implementaron un marco de monitoreo en tiempo real en BUMN Bank (Indonesia). Integraron el SIEM **Wazuh** con los honeypots **Cowrie** y **Dionaea**.
- **Qué dice:**
  - Wazuh reúne, correlaciona y analiza los logs de los activos críticos.
  - Los honeypots funcionan como sistemas señuelo que capturan el comportamiento del atacante y generan inteligencia de amenazas. Esos datos se envían al SIEM para mejorar las reglas de correlación.
  - En pruebas con ataques simulados (fuerza bruta, escaneo de puertos, inyección SQL y DDoS), el marco detectó las amenazas **en 2 a 7 segundos** con alta precisión.
  - Aporta visibilidad centralizada y alertas tempranas, y ayuda a pasar de una seguridad reactiva a una proactiva.
- **Ejemplo de cita:** La integración del SIEM Wazuh con honeypots Cowrie y Dionaea en una entidad bancaria permitió detectar ataques simulados de fuerza bruta, escaneo de puertos, inyección SQL y DDoS en un intervalo de 2 a 7 segundos (Saputra et al., 2025).

---

## Punto 11: CSIRT y respuesta a incidentes

### #07 Espín (2021): Implementación de CSIRT en Ecuador
- **Qué hicieron:** Analizaron la gestión y las barreras al implementar CSIRT en Ecuador, con base en los pasos definidos por **ENISA y NIST**.
- **Qué dice:**
  - Crear un CSIRT es una estrategia principal para responder a tiempo a los incidentes, sin afectar la operación de la organización.
  - En Ecuador hay pocos CSIRT en los ámbitos académico, **financiero**, militar y gubernamental, y muchos llevan pocos años.
  - Identifica acciones para superar esas barreras y propone una guía para evitar no conformidades al implementar un CSIRT.
- **Ejemplo de cita:** En países latinoamericanos como Ecuador, la implementación de CSIRT en sectores como el financiero aún es reciente y enfrenta barreras de gestión, por lo que se recomienda seguir lineamientos como los de ENISA y NIST (Espín, 2021).

### #11 Księżopolski (2026): CSIRT-Sim, simulador de crisis cibernéticas
- **Qué hicieron:** Crearon un simulador de código abierto donde un equipo interdisciplinario (**Junta Directiva, CISO y área Legal**) maneja juntos una crisis cibernética con tiempo comprimido.
- **Qué dice:**
  - Un incidente presiona al mismo tiempo a la gerencia, al área de seguridad y al área legal, pero el software de entrenamiento disponible practica casi solo la parte técnica.
  - En el simulador se combinan la contención técnica, las decisiones de negocio y las **obligaciones legales de notificación**.
  - Los escenarios se repiten y se califican con indicadores; un modelo de lenguaje evalúa las acciones y redacta el informe final.
  - Incluye escenarios de **banca** y salud, y está disponible en GitHub.
- **Ejemplo de cita:** La respuesta a incidentes en organizaciones reguladas como los bancos exige coordinar en simultáneo a la junta directiva, al CISO y al área legal, incluyendo las obligaciones de notificación, y no solo la contención técnica (Księżopolski, 2026).
- **Nota:** es de acceso abierto. Puedes bajar el PDF tú mismo desde `https://doi.org/10.1016/j.softx.2026.102929` resolviendo el CAPTCHA.

---

## Punto 12: Privacidad, cumplimiento y destrucción de datos

### #18 Tavara et al. (2026): Guía de riesgos de ciberseguridad y privacidad para bancos peruanos
- **Qué hicieron:** Elaboraron una guía de análisis de riesgos de ciberseguridad y privacidad de datos para el cumplimiento regulatorio en bancos de **Perú**, usando **NIST CSF 2.0 y NIST SP 800-37**.
- **Qué dice:**
  - Identifica las obligaciones regulatorias y las vulnerabilidades y amenazas sobre los activos de información.
  - El proceso va desde identificar y evaluar riesgos hasta diseñar controles de seguridad específicos.
  - Los resultados indican que la guía mejora la gestión de riesgos y ayuda a asegurar la integridad, confidencialidad y disponibilidad.
- **Ejemplo de cita:** Marcos como NIST CSF 2.0 y NIST SP 800-37 permiten a las entidades bancarias latinoamericanas vincular el análisis de riesgos de ciberseguridad y privacidad con sus obligaciones regulatorias y con el diseño de controles específicos (Tavara et al., 2026).

### #19 Wang et al. (2024): Privacidad y ciberseguridad en la transformación digital bancaria
- **Qué hicieron:** Estudio cualitativo con entrevistas a **especialistas de TI de bancos**, analizadas con NVivo 14.
- **Qué dice:**
  - Las nuevas tecnologías (nube, big data, IA y blockchain) traen retos importantes de privacidad y ciberseguridad.
  - **Retos principales:** integrar sistemas heredados, gestionar un cumplimiento que cambia, gestionar el riesgo de proveedores, mantener la confianza del cliente y mitigar riesgos emergentes.
  - Los bancos ven la privacidad y la ciberseguridad como clave para la ventaja competitiva, el cumplimiento y la confianza del cliente.
  - **Estrategias:** controles de acceso fuertes, monitoreo continuo de amenazas, capacitación del personal, cumplimiento con marcos de gobierno y cifrado de datos.
- **Ejemplo de cita:** Entre los principales retos de privacidad y ciberseguridad que enfrentan los bancos están la integración de sistemas heredados, la gestión del riesgo de proveedores y la confianza del cliente, y las estrategias para enfrentarlos incluyen controles de acceso fuertes, monitoreo continuo, capacitación y cifrado (Wang et al., 2024).

### #25 Cui et al. (2022): Borrado seguro de datos en discos SSD
- **Qué hicieron:** Propusieron **ADS**, un esquema de sanitización (borrado seguro) para almacenamiento con memoria flash NAND (SSD).
- **Qué dice:**
  - Los métodos de borrado seguro existentes (por cifrado, por borrado o por *scrubbing*) tienen problemas: riesgo de ser descifrados, mal rendimiento y alteraciones en otras celdas. En la flash **3-D NAND** estos problemas son peores.
  - ADS garantiza que el sistema **no conserve ninguna versión anterior** de un dato sensible después de actualizarlo.
  - Reduce la latencia promedio del borrado seguro en **58.93 %** frente a lo mejor disponible.
- **Ejemplo de cita:** En los discos de estado sólido, los métodos tradicionales de borrado seguro presentan riesgos de descifrado y problemas de rendimiento, por lo que se requieren esquemas que garanticen que no se conserven versiones anteriores de los datos sensibles (Cui et al., 2022).
- **Para tu informe:** sirve para justificar que en un SSD **no basta con "borrar" o formatear**, y que la política de destrucción debe usar métodos específicos.

---

## Otros puntos (ya tienen al menos un PDF completo, estos son complemento)

### #02 Awotunde et al. (2024): Criptografía híbrida AES + RSA en banca en línea (puntos 3 y 4)
- **Qué dice:** **AES** (simétrica) cifra los datos de la transacción porque es rápido con grandes volúmenes; **RSA** (asimétrica) resuelve la distribución e intercambio seguro de las claves AES. El sistema tiene tres bloques: autenticación del usuario, verificación de transacciones y confidencialidad de datos. Aborda la gestión de claves, la integración de algoritmos y la optimización del rendimiento.
- **Ejemplo de cita:** Los modelos híbridos aprovechan la rapidez de AES para cifrar el volumen de datos de las transacciones y la criptografía asimétrica RSA para distribuir de forma segura las claves simétricas en la banca en línea (Awotunde et al., 2024).

### #12 Madje & Pande (2021): Criptografía cuántica para autenticación bancaria (puntos 4 y 5)
- **Qué dice:** Las preocupaciones principales de la banca en línea son la autenticación del usuario, la confidencialidad y el canal de comunicación. Propone autenticar al cliente con un canal seguro frente a computación cuántica, combinado con **OTP**, para evitar ataques de repetición. Usa un esquema híbrido con **QKD** (distribución cuántica de claves).
- **Ejemplo de cita:** La autenticación del usuario, la confidencialidad y la seguridad del canal son las principales preocupaciones de la banca en línea, y el uso de contraseñas de un solo uso ayuda a prevenir ataques de repetición (Madje & Pande, 2021).

### #20 Chen et al. (2022): XAuth, autenticación PKI entre dominios (punto 5)
- **Qué dice:** Cada sistema **PKI** forma un dominio cerrado y solo reconoce sus propios certificados (por ejemplo, en sistemas financieros), lo que complica autenticar usuarios entre dominios. Los esquemas con blockchain son lentos y protegen poco la privacidad. XAuth se integra con la PKI existente y con **Certificate Transparency**, con verificación rápida y autenticación anónima.
- **Ejemplo de cita:** Cada infraestructura de clave pública constituye un dominio de seguridad cerrado que solo reconoce los certificados emitidos en él, lo que dificulta la autenticación entre dominios en sectores como el financiero (Chen et al., 2022).

### #21 Tripathi et al. (2022): Centros de datos tolerantes a fallos (punto 6)
- **Qué dice:** Los servicios financieros que corren en centros de datos distribuidos requieren **alta disponibilidad**, y los fallos parciales o totales son cada vez más frecuentes y largos. Propone redistribuir la carga de un centro de datos caído entre los demás con poco aumento de costo, respetando requisitos de calidad de servicio (retardo).
- **Ejemplo de cita:** Los servicios financieros críticos alojados en centros de datos distribuidos requieren alta disponibilidad, ya que la frecuencia y duración de las fallas en estas instalaciones ha ido en aumento (Tripathi et al., 2022).

### #24 Gajula & Vassilakis (2024): Comparación de escáneres de vulnerabilidades (punto 10)
- **Qué dice:** Evalúa **OpenVAS, ZAP, Nessus, Nikto y Nmap** en la nube (AWS, Azure y Linode) y en PC locales con pocos recursos. Hallazgo principal: **los recursos de red influyen mucho en la eficacia** de los escáneres, así que hay que considerar el entorno al elegir la herramienta.
- **Ejemplo de cita:** La eficacia de escáneres de vulnerabilidades como OpenVAS, Nessus y Nmap depende significativamente de los recursos de red del entorno en que se ejecutan (Gajula & Vassilakis, 2024).

### #03 Bahaghighat et al. (2023): Detección de phishing con machine learning (puntos 1 y 2)
- **Qué dice:** Compara seis algoritmos sobre un conjunto público de 58,000 sitios legítimos y 30,647 de phishing. Todos superaron el 93 % de exactitud; **XGBoost** fue el mejor, con **99.2 %**. Es útil tanto en tiempo real como fuera de línea. Menciona la banca electrónica como contexto.
- **Ejemplo de cita:** Los modelos de aprendizaje automático pueden detectar sitios de phishing con alta exactitud; en particular, XGBoost alcanzó un 99.2 % en un conjunto de más de 88,000 sitios (Bahaghighat et al., 2023).

### #09 Hillman et al. (2023): Simulaciones de phishing en una financiera de 5,000 empleados (puntos 1 y 2)
- **Qué dice:** Experimento controlado en una institución financiera de **Israel** con unos 5,000 empleados y tres correos simulados. Los empleados caen más con **correos personalizados**; la tasa de clics **varía según el área de negocio**; el momento de la capacitación previa no cambió significativamente la tasa. La concientización del personal seguirá siendo clave aunque haya tecnología.
- **Ejemplo de cita:** En una institución financiera con cerca de 5,000 empleados, los correos de phishing con redacción personalizada obtuvieron más clics, y la tasa varió según el área de negocio (Hillman et al., 2023).
