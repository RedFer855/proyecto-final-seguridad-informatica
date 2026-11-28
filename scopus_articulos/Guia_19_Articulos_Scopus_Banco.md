# Artículos Científicos Indexados en Scopus (19 artículos verificados)

**Proyecto:** Modelo integral de ciberseguridad para servicios financieros — *Banco Protección Financiera* (Grupo 2)  
**Archivo listo para importar en Zotero:** `scopus_19_articulos_zotero.ris` (en esta misma carpeta)  
**Fecha de extracción:** 27 de noviembre de 2026 (cuenta institucional UNICAH en Scopus)

---

## Cómo importar todo en Zotero en 10 segundos
1. Abre **Zotero** en tu computadora.
2. Ve a **Archivo → Importar…** (`Ctrl+Shift+I`).
3. Selecciona **Un archivo (BibTeX, RIS, Zotero RDF, etc.)** → **Siguiente**.
4. Elige el archivo **`scopus_19_articulos_zotero.ris`** en esta carpeta (`scopus_articulos/`).
5. Marca crear una colección nueva (ej. `Proyecto Banco Seguridad`) y finaliza.
6. Para citar en Word: con el complemento de Zotero en estilo **APA 7th edition**, solo insertas la cita y al final generas la bibliografía en la Sección 13.

---

## Asignación sugerida por Rol (6 integrantes / 12 puntos)

| Rol del equipo | Puntos | Artículos recomendados (números abajo) |
| :--- | :--- | :--- |
| **Rol 1 — Riesgos y Marco Legal** | **1 y 2** | **#3, #6, #9, #14, #18** (ciberdelincuencia financiera, phishing, capacitación y riesgos bancarios) |
| **Rol 2 — Principios y Control de Acceso** | **3 y 7** | **#4, #5, #10, #15, #19** (autenticación MFA, Zero Trust, IAM y principios de seguridad) |
| **Rol 3 — Criptografía y Comunicaciones** | **4 y 5** | **#1, #2, #12, #15** (AES+RSA híbrido, TLS 1.3, PQC, ECC sobre VPN) |
| **Rol 4 — Infraestructura y Redes** | **6 y 8** | **#4, #5, #15, #19** (arquitectura Zero Trust bancaria, seguridad de red, nube y legado) *(+ opcional buscar 1–2 sobre centro de datos / SD-WAN)* |
| **Rol 5 — Monitoreo y Vulnerabilidades** | **9 y 10** | **#8, #13, #16, #17** (SIEM Wazuh + honeypot, SIEM con IA, pentesting OWASP MSTG en m-banking) |
| **Rol 6 — Respuesta (CSIRT) y Políticas** | **11 y 12** | **#7, #11, #18, #19** (implementación CSIRT en Latinoamérica, simulador CSIRT bancario, privacidad y cumplimiento) *(+ opcional buscar 1 sobre borrado/saniamiento de datos)* |

> **Nota:** El requisito mínimo del proyecto es **10 artículos indexados en Scopus**; aquí tienen **19 artículos reales (2021–2026)** con DOI verificable y resumen completo en el `.ris`.

---

## Lista completa de los 19 artículos verificados en Scopus (orden alfabético APA 7)

### 1. Abbasi et al. (2025) — Criptografía, TLS 1.3 y Firmas Digitales en Transacciones Financieras
* **Cita APA 7:** Abbasi, M., Cardoso, F., Váz, P., Silva, J., & Martins, P. (2025). A practical performance benchmark of post-quantum cryptography across heterogeneous computing environments. *Cryptography*, *9*(2), Article 32. https://doi.org/10.3390/cryptography9020032
* **Sirve para:** Puntos **4 y 5** (Secciones 5 y 9).
* **Aporte clave al banco:** Evalúa algoritmos poscuánticos del NIST (Kyber, Dilithium, Falcon) frente a RSA/ECC y analiza el impacto en **TLS 1.3** y esquemas híbridos, proponiendo una hoja de ruta basada en riesgo específica para **transacciones financieras**.

### 2. Awotunde et al. (2024) — Criptografía Híbrida AES + RSA en Banca en Línea
* **Cita APA 7:** Awotunde, J. B., Brahma, B., Adeniyi, A. E., Lauretta Nkonyeasua, E., Imoize, A. L., & Mejdoub, Y. (2024). An enhanced hybrid cryptography model for online banking authentication and security. En Y. Mejdoub & A. Elamri (Eds.), *Lecture Notes in Networks and Systems* (Vol. 1123, pp. 287–293). Springer. https://doi.org/10.1007/978-3-031-70411-6_44
* **Sirve para:** Puntos **3 y 4** (Secciones 5 y 9).
* **Aporte clave al banco:** Modela exactamente la combinación de **criptografía simétrica (AES)** para cifrar datos masivos de transacciones con **criptografía asimétrica (RSA)** para intercambio seguro de claves y autenticación en banca en línea.

### 3. Bahaghighat et al. (2023) — Detección de Sitios de Phishing con Machine Learning
* **Cita APA 7:** Bahaghighat, M., Ghasemi, M., & Ozen, F. (2023). A high-accuracy phishing website detection method based on machine learning. *Journal of Information Security and Applications*, *77*, Article 103553. https://doi.org/10.1016/j.jisa.2023.103553
* **Sirve para:** Puntos **1 y 2** (Secciones 7, 8 y 9).
* **Aporte clave al banco:** Compara seis clasificadores (incluido XGBoost con 99.2 % de exactitud) sobre sitios legítimos vs. phishing orientado a e-banking y comercio electrónico, útil para justificar filtros anti-phishing en tiempo real.

### 4. Chaudhry & Hydros (2023) — Modelo Zero Trust contra Filtración de Datos Bancarios
* **Cita APA 7:** Chaudhry, U. B., & Hydros, A. K. M. (2023). Zero-trust-based security model against data breaches in the banking sector: A blockchain consensus algorithm. *IET Blockchain*, *3*(2), 98–115. https://doi.org/10.1049/blc2.12028
* **Sirve para:** Puntos **3, 6, 7 y 8** (Secciones 9 y 10).
* **Aporte clave al banco:** Ataca directamente las **filtraciones de información financiera** aplicando principios **Zero Trust** para proteger recursos internos y garantizar confidencialidad e integridad en transacciones bancarias.

### 5. Daah et al. (2024) — Marco Zero Trust Integral para el Sector Financiero
* **Cita APA 7:** Daah, C., Qureshi, A., Awan, I., & Konur, S. (2024). Enhancing zero trust models in the financial industry through blockchain integration: A proposed framework. *Electronics*, *13*(5), Article 865. https://doi.org/10.3390/electronics13050865
* **Sirve para:** Puntos **6, 7 y 8** (Sección 10).
* **Aporte clave al banco:** Define un marco Zero Trust específico para finanzas que cubre **gestión de identidades y accesos (IAM)**, **protección de datos**, y **seguridad de dispositivos y red** contra amenazas internas y externas.

### 6. Daengsi et al. (2022) — Concientización contra Phishing en 20,000 Empleados Bancarios
* **Cita APA 7:** Daengsi, T., Pornpongtechavanich, P., & Wuttidittachotti, P. (2022). Cybersecurity awareness enhancement: A study of the effects of age and gender of Thai employees associated with phishing attacks. *Education and Information Technologies*, *27*(4), 4729–4752. https://doi.org/10.1007/s10639-021-10806-7
* **Sirve para:** Puntos **1, 2 y 7** (Secciones 7, 8 y 11).
* **Aporte clave al banco:** Experimento real en una gran institución financiera (~20,000 empleados) donde un programa mixto de capacitación redujo en **71.5 %** la apertura de correos de phishing.

### 7. Espín (2021) — Implementación y Barreras de un CSIRT en Latinoamérica
* **Cita APA 7:** Espín, F. V. (2021). Guidelines and their challenges in implementing CSIRT in Ecuador. En L. Lee, L. H. U, F. L. Wang, S. K. Cheung, O. Au, & K. C. Li (Eds.), *Advances in Intelligent Systems and Computing* (Vol. 1302, pp. 239–251). Springer. https://doi.org/10.1007/978-3-030-63665-4_19
* **Sirve para:** Punto **11** (Sección 11).
* **Aporte clave al banco:** Analiza guías de **ENISA y NIST** y las barreras reales de gestión al crear un CSIRT en el sector financiero/académico/gubernamental en un contexto latinoamericano comparable al hondureño.

### 8. Hassan et al. (2022) — Pruebas de Penetración (OWASP MSTG) en Apps de Banca Móvil
* **Cita APA 7:** Hassan, M. A., Shukur, Z., & Mohd, M. (2022). Penetration testing on Malaysia popular e-wallets and m-banking apps. *International Journal of Advanced Computer Science and Applications*, *13*(5), 692–703. https://doi.org/10.14569/IJACSA.2022.0130580
* **Sirve para:** Punto **10** (Secciones 9 y 10).
* **Aporte clave al banco:** Aplica análisis estático, escaneo de vulnerabilidades, revisión de código y pruebas de penetración con **OWASP Mobile Security Testing Guide (MSTG)** en aplicaciones reales de banca móvil y billeteras electrónicas.

### 9. Hillman et al. (2023) — Simulaciones de Phishing en Entidad Financiera de 5,000 Empleados
* **Cita APA 7:** Hillman, D., Harel, Y., & Toch, E. (2023). Evaluating organizational phishing awareness training on an enterprise scale. *Computers and Security*, *132*, Article 103364. https://doi.org/10.1016/j.cose.2023.103364
* **Sirve para:** Puntos **1 y 2** (Secciones 7, 8 y 11).
* **Aporte clave al banco:** Estudio controlado en una institución financiera (~5,000 empleados) que demuestra cómo varía la tasa de clics según el área de negocio y la personalización del correo, aportando lineamientos prácticos para CISO.

### 10. Karim et al. (2024) — Revisión Sistemática sobre Autenticación en Banca en Línea
* **Cita APA 7:** Karim, N. A., Khashan, O. A., Kanaker, H., Abdulraheem, W. K., Alshinwan, M., & Al-Banna, A.-K. (2024). Online banking user authentication methods: A systematic literature review. *IEEE Access*, *12*, 741–757. https://doi.org/10.1109/ACCESS.2023.3346045
* **Sirve para:** Puntos **3 y 7** (Secciones 5, 9 y 10).
* **Aporte clave al banco:** Revisa métodos de autenticación (conocimiento, biometría, posesión, 2FA/MFA) frente a amenazas reales a cuentas bancarias (phishing, MitM, secuestro de sesión, keyloggers, SQLi y ataques de repetición).

### 11. Księżopolski (2026) — Simulador de Decisiones de Crisis para CSIRT Bancario
* **Cita APA 7:** Księżopolski, B. (2026). CSIRT-Sim: An LLM-augmented crisis-decision simulator for cybersecurity incident response in regulated organizations. *SoftwareX*, *35*, Article 102929. https://doi.org/10.1016/j.softx.2026.102929
* **Sirve para:** Punto **11** (Sección 11).
* **Aporte clave al banco:** Presenta un simulador de respuesta a incidentes para organizaciones reguladas (incluyendo **escenarios bancarios**) que coordina decisiones técnicas, ejecutivas (Board/CISO) y de notificación legal.

### 12. Madje & Pande (2021) — Criptografía Clásica/Cuántica para Autenticación Bancaria
* **Cita APA 7:** Madje, U. P., & Pande, M. B. (2021). Use of quantum cryptography environment for authentication in online banking transactions security. *2021 IEEE 2nd International Conference on Technology, Engineering, Management for Societal Impact using Marketing, Entrepreneurship and Talent (TEMSMET 2021)*. IEEE. https://doi.org/10.1109/TEMSMET53515.2021.9768680
* **Sirve para:** Puntos **4 y 5** (Sección 5 / prospectiva en Sección 9).
* **Aporte clave al banco:** Analiza el aseguramiento del canal de comunicación, autenticación de clientes y protección ante ataques de repetición en transacciones bancarias en línea mediante esquemas híbridos y OTP.

### 13. Minn et al. (2025) — Pentesting de Abuso de Accesibilidad en Apps Bancarias Android
* **Cita APA 7:** Minn, W., Phan, P., Malviya, V. K., Adolphi, B., Tun, Y. N., Treichl, H. B., Ching, A., Shar, L. K., & Lo, D. (2025). Virtualization-based penetration testing study for detecting accessibility abuse vulnerabilities in banking apps in East and Southeast Asia. En T. Zhang, X. Luo, J. Keung, & E. Choi (Eds.), *Proceedings - Asia-Pacific Software Engineering Conference, APSEC* (pp. 967–972). IEEE Computer Society. https://doi.org/10.1109/APSEC66846.2025.00111
* **Sirve para:** Punto **10** (Secciones 7, 9 y 10).
* **Aporte clave al banco:** Estudia vulnerabilidades en apps bancarias móviles frente a malware bancario que abusa de servicios de accesibilidad (keylogging y robo de pantalla) y propone pruebas de penetración basadas en virtualización.

### 14. Nicholls et al. (2021) — Encuesta Integral sobre Ciberdelincuencia Financiera
* **Cita APA 7:** Nicholls, J., Kuppa, A., & Le-Khac, N.-A. (2021). Financial cybercrime: A comprehensive survey of deep learning approaches to tackle the evolving financial crime landscape. *IEEE Access*, *9*, 163965–163986. https://doi.org/10.1109/ACCESS.2021.3134076
* **Sirve para:** Puntos **1 y 2** (Secciones 5, 6, 7 y 8).
* **Aporte clave al banco:** Taxonomía completa de la ciberdelincuencia financiera (combinación de hacking, fraude financiero e ingeniería social en banca móvil y pagos), actores involucrados y métodos de detección sin bloquear transacciones legítimas.

### 15. Prabakaran & Ramachandran (2021) — MFA con ECC sobre VPN para Transacciones Financieras
* **Cita APA 7:** Prabakaran, D., & Ramachandran, S. (2021). Multi-factor authentication for secured financial transactions in cloud environment. *Computers, Materials and Continua*, *70*(1), 1781–1798. https://doi.org/10.32604/cmc.2022.019591
* **Sirve para:** Puntos **3, 4, 5 y 8** (Secciones 9 y 10).
* **Aporte clave al banco:** Propone autenticación mutua y multifactor (credenciales + biometría) basada en **criptografía de curva elíptica (ECC)** sobre **VPN** para acceder a servidores bancarios en la nube con baja latencia.

### 16. Samonte et al. (2024) — SIEM Potenciado con IA para Detección de Amenazas en Finanzas
* **Cita APA 7:** Samonte, M. J. C., Dorado, P. L. F., Dulay, J. B. M., & Leyva, A. M. M. (2024). Enhancing threat detection in financial institutions with AI-driven Security Information and Event Management integration. *2024 4th International Conference on Computer Systems (ICCS 2024)* (pp. 85–92). IEEE. https://doi.org/10.1109/ICCS62594.2024.10795830
* **Sirve para:** Punto **9** (Secciones 9 y 10).
* **Aporte clave al banco:** Analiza cómo integrar algoritmos de ML/IA en un **SIEM** bancario mejora la correlación en tiempo real, reduce falsos positivos y habilita detección proactiva de intrusiones.

### 17. Saputra et al. (2025) — Monitoreo en Tiempo Real con Wazuh SIEM y Honeypots en un Banco
* **Cita APA 7:** Saputra, E. W., Suroso, M. F. H., & Suroso, J. S. (2025). A real-time cybersecurity monitoring framework using SIEM and honeypot: Implementation in BUMN Bank. *2025 13th International Conference on Orange Technology (ICOT 2025)*. IEEE. https://doi.org/10.1109/ICOT68409.2025.11425235
* **Sirve para:** Punto **9** (Secciones 9 y 10).
* **Aporte clave al banco:** Caso práctico implementado en un banco real integrando el SIEM **Wazuh** con honeypots (**Cowrie** y **Dionaea**), logrando detectar escaneos de puertos, fuerza bruta, SQLi y DDoS en 2 a 7 segundos.

### 18. Tavara et al. (2026) — Guía de Riesgos de Ciberseguridad y Privacidad en Banca (NIST CSF 2.0)
* **Cita APA 7:** Tavara, E., Huamán Monzón, F., & Tupia, M. (2026). Guidance for cybersecurity and data privacy risk analysis for compliance assurance of banking entities. En A. Rocha, A. Vaseashta, C. H. Fajardo-Toro, & J. M. Riola (Eds.), *Smart Innovation, Systems and Technologies* (Vol. 462, pp. 110–122). Springer. https://doi.org/10.1007/978-3-032-10947-7_10
* **Sirve para:** Puntos **2 y 12** (Secciones 8 y 11).
* **Aporte clave al banco:** Metodología aplicada a entidades bancarias en Latinoamérica (Perú) usando **NIST CSF 2.0** y **NIST SP 800-37** para alinear análisis de riesgos, privacidad de datos y cumplimiento regulatorio.

### 19. Wang et al. (2024) — Privacidad de Datos y Ciberseguridad en Transformación Bancaria
* **Cita APA 7:** Wang, S., Asif, M., Shahzad, M. F., & Ashfaq, M. (2024). Data privacy and cybersecurity challenges in the digital transformation of the banking sector. *Computers and Security*, *147*, Article 104051. https://doi.org/10.1016/j.cose.2024.104051
* **Sirve para:** Puntos **2, 7 y 12** (Secciones 5, 7, 8 y 11).
* **Aporte clave al banco:** Estudio empírico con especialistas de TI bancarios que identifica los 5 retos clave (sistemas heredados, cumplimiento regulatorio, riesgo de terceros/proveedores, confianza del cliente y amenazas emergentes) y las estrategias de control de acceso, cifrado y monitoreo.

---

## Artículos adicionales (cobertura de puntos 5, 6, 7, 8, 10 y 12)

### 20. Chen et al. (2022) — Autenticación PKI entre Dominios con Preservación de Privacidad (Punto 5)
* **Cita APA 7:** Chen, J., Zhan, Z., He, K., Du, R., Wang, D., & Liu, F. (2022). XAuth: Efficient privacy-preserving cross-domain authentication. *IEEE Transactions on Dependable and Secure Computing*, *19*(5), 3301–3311. https://doi.org/10.1109/TDSC.2021.3092375
* **Sirve para:** Punto **5** (Secciones 5 y 9).
* **Aporte clave al banco:** Propone **XAuth**, un esquema de autenticación entre dominios con preservación de privacidad que se integra de forma natural con sistemas **PKI** y **Certificate Transparency (CT)** existentes (el resumen señala explícitamente que cada PKI forma un dominio cerrado, como en los **sistemas financieros**). Combina un protocolo ligero de verificación de corrección basado en **Multiple Merkle Hash Tree** para respuesta rápida y un protocolo de autenticación anónima, demostrando seguridad y eficiencia en su análisis y resultados experimentales.

### 21. Tripathi et al. (2022) — Tolerancia a Fallos y Alta Disponibilidad en Centros de Datos Distribuidos (Punto 6)
* **Cita APA 7:** Tripathi, R., Sivaraman, V., & Tamarapalli, V. (2022). Distributed cost-aware fault-tolerant load balancing in geo-distributed data centers. *IEEE Transactions on Green Communications and Networking*, *6*(1), 472–483. https://doi.org/10.1109/TGCN.2021.3107915
* **Sirve para:** Punto **6** (Sección 10).
* **Aporte clave al banco:** Señala que los **servicios financieros** críticos ejecutados en centros de datos distribuidos requieren **alta disponibilidad** ante el aumento en frecuencia y duración de fallos parciales o totales. Modela mediante optimización lineal el balanceo de carga en **centros de datos tolerantes a fallos** y propone un algoritmo distribuido en dos etapas: primero redistribuye la carga de un centro de datos fallido entre los restantes con un incremento marginal de costo operativo, y luego aplica un modelo de flujo de red de costo mínimo sujeto a restricciones de retardo (**QoS**), logrando baja complejidad computacional y el costo óptimo global en pruebas con datos reales.

### 22. Whitelaw et al. (2024) — Amenazas Internas y Abuso de Privilegios en Servicios Financieros (Punto 7)
* **Cita APA 7:** Whitelaw, F., Riley, J., & Elmrabit, N. (2024). A review of the insider threat, a practitioner perspective within the U.K. financial services. *IEEE Access*, *12*, 34752–34768. https://doi.org/10.1109/ACCESS.2024.3373265
* **Sirve para:** Punto **7** (Sección 10).
* **Aporte clave al banco:** Revisa **54 artículos** revisados por pares (junto con literatura adicional) desde la perspectiva de profesionales del sector de **servicios financieros** del Reino Unido para analizar factores que impulsan las amenazas internas y medidas preventivas frente al **abuso de privilegios** y pérdida de datos. Identifica cinco ejes principales —indicadores conductuales, comportamientos de seguridad de la información, controles técnicos, estrategias ante amenazas internas y regulación— y expone las limitaciones de los programas actuales junto con recomendaciones prácticas para mitigar impactos operativos, regulatorios, financieros y reputacionales.

### 23. Amin & Ahmed (2024) — Mecanismos de Seguridad en Arquitecturas SD-WAN, MPLS e IPsec entre Sucursales (Punto 8)
* **Cita APA 7:** Amin, R. R. H., & Ahmed, D. H. (2024). Comparative analysis of Flexiwan, OPNSense, and pfSense cybersecurity mechanisms in MPLS / SD-WAN architectures. *Passer Journal of Basic and Applied Sciences*, *6*(1), 27–32. https://doi.org/10.24271/PSR.2023.390989.1295
* **Sirve para:** Punto **8** (Sección 10).
* **Aporte clave al banco:** Compara mediante simulaciones en **GNS3** tres soluciones de firewall de código abierto (**Flexiwan**, **OPNSense** y **pfSense**) dentro de una topología de **tres sucursales** interconectadas por **MPLS**, **VPN** y túneles **IPsec** en arquitecturas **SD-WAN** para organizaciones geográficamente distribuidas. Analiza vectores de ciberataques y concluye que las tres ofrecen mecanismos comparables de confidencialidad, integridad y disponibilidad con capacidades de seguridad en profundidad, señalando además la necesidad de gestionar sus vulnerabilidades mediante actualizaciones y herramientas de adaptación.

### 24. Gajula & Vassilakis (2024) — Evaluación Comparativa de Escáneres de Vulnerabilidades (Punto 10)
* **Cita APA 7:** Gajula, M. R., & Vassilakis, V. G. (2024). Evaluating the performance open-source vulnerability scanners. *2024 14th International Symposium on Communication Systems, Networks and Digital Signal Processing (CSNDSP 2024)* (pp. 377–382). IEEE. https://doi.org/10.1109/CSNDSP60683.2024.10636578
* **Sirve para:** Punto **10** (Secciones 9 y 10).
* **Aporte clave al banco:** Evalúa el desempeño y la eficiencia de cinco escáneres de ciberseguridad (**OpenVAS, ZAP, Nessus, Nikto y Nmap**) tanto en infraestructuras en la nube (**AWS, Microsoft Azure y Linode**) como en equipos locales con recursos limitados. Demuestra que los recursos de red influyen de forma significativa en la eficacia de cada escáner, aportando criterios empíricos para seleccionar y desplegar estas herramientas según las características del entorno de red.

### 25. Cui et al. (2022) — Sanitización Eficiente y Borrado Seguro de Datos en SSDs (Punto 12)
* **Cita APA 7:** Cui, J., Liu, W., Huang, J., & Yang, L. T. (2022). ADS: Leveraging approximate data for efficient data sanitization in SSDs. *IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems*, *41*(6), 1771–1784. https://doi.org/10.1109/TCAD.2021.3100274
* **Sirve para:** Punto **12** (Sección 11).
* **Aporte clave al banco:** Aborda la **sanitización de datos** y el **borrado seguro** en sistemas de almacenamiento basados en memoria **NAND flash / 3-D NAND (SSD)**, señalando los riesgos de descifrado, la penalización de rendimiento y las perturbaciones por borrado (*scrubbing*) de los métodos existentes. Propone el esquema **ADS**, que clasifica los datos según privacidad y tolerancia a errores (AS, PS, AU y PU) e intercala bloques para evitar conservar versiones previas de datos sensibles tras su actualización, reduciendo la latencia promedio de borrado seguro en **58.93 %** frente al estado del arte.

