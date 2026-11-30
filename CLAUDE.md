# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# AZ-900 Simulador — contexto del proyecto

Sitio web personal (en español) para estudiar certificaciones de Azure: **AZ-900** como base, luego AZ-104 (hecho) y más adelante DP-900 y AZ-305. Simuladores interactivos y quizzes por tema, con el avance visible en las portadas.

## Comandos
No hay build, lint ni tests: son páginas estáticas.
- Servir el sitio (necesario para el `fetch` de los JSON; con `file://` no funciona): `python -m http.server 8000` en la raíz y abrir `http://localhost:8000/az900/cap07-almacenamiento.html` (o Live Server en VS Code, puerto 5502 según `.vscode/settings.json`, que no está versionado).
- Validar un JSON de preguntas tras editarlo: `node -e "const q=require('./az900/data/preguntas-cap07.json');q.forEach((p,i)=>{const c=[].concat(p.correcta);if(!p.pregunta||!p.explicacion||c.some(x=>x<0||x>=p.opciones.length))console.log('mal',i+1)});console.log(q.length,'preguntas')"`
- Validar todos los JSON (Git Bash): `for f in az900/data/*.json az104/data/*.json; do node -e "const q=require('./$f');let m=q.filter(p=>{const c=[].concat(p.correcta);return !p.pregunta||!p.explicacion||c.some(x=>x<0||x>=p.opciones.length)}).length;console.log('$f',q.length,m?'MAL '+m:'')"; done`
- Captura para revisar una página: `chrome --headless --user-data-dir=<carpeta-limpia> --window-size=1280,2000 --screenshot=out.png http://localhost:8000/<ruta>`. Usar un `--user-data-dir` distinto por prueba (si se reutiliza, Chrome sirve CSS o copias anteriores desde la caché). Chrome headless no baja de ~500 px de ancho.
- Probar un estado distinto al inicial: copiar la página a `_prueba.html` cambiando las variables `let …` iniciales, capturar y borrar la copia.
- Pósters A2 (arquitectura, administración, arquitectura de Storage, guía visual de Storage y laboratorio de conectividad), y su versión editable `.drawio` con íconos de Azure (`tools/drawio-svg.js` + draw.io Desktop): ver `tools/README.md`.
- Ayuda memoria imprimible (Word, carta, una página por capítulo, letra 9): el texto está en `az900/ayuda-memoria.md` (`#` capítulo = página nueva, `##`, `-`, tablas `|`, `**negrita**`); `node tools/ayuda-memoria.js` genera `docs/ayuda-memoria-az900.docx` (la primera vez: `npm install --prefix tools docx`). Revisar que cada capítulo siga en una página (si se pasa, recortar texto, no achicar la letra) y subir la versión nueva a la carpeta AZ900 del Drive del usuario.

## Decisiones tomadas
- Solo HTML + CSS + JavaScript, sin build ni frameworks. El foco es estudiar Azure, no desarrollo web.
- Progreso en `localStorage` (lecturas/escrituras siempre en try/catch).
- Preguntas en JSON separados por tema (`data/preguntas-<id>.json`), nunca dentro del HTML.
- Publicación futura: Azure Static Web Apps (plan gratuito) conectado a GitHub. Opcional: pruebas con Playwright + Python.

## Arquitectura
- Cada página es autocontenida: el simulador (datos + lógica + `<style>` propio) vive en su HTML; solo comparten `assets/`. Lo reutilizable va a `assets/estilos.css` (tokens claro/oscuro, controles, tablas, quiz, barras, portadas).
- `assets/progreso.js` es la fuente de verdad de qué temas existen: `CAPITULOS` (AZ-900), `AZ104` (una entrada por sección del curso, id `sNN`, con `pdf` = páginas y `base` = capítulos de AZ-900 a repasar), `CERTS` (con `carpeta`; DP-900 y AZ-305 ya figuran con `carpeta:null` y `temas:[]`) y el flag `listo`. También define el objeto `Progreso`: `leer/borrar/porcentaje(id, cert)`, `guardar(id, datos, cert)` (sin `cert` se usa `"az900"`) y `porcentajeCert(c)`, que recibe el objeto de `CERTS`, no el id.
- `assets/portada.js`: `portadaCert("az900"|"az104")` arma las tarjetas de temas con su avance a partir de esas listas.
- `assets/quiz.js`: `iniciarQuiz("capXX")` o `iniciarQuiz("sNN","az104")` carga `data/preguntas-<id>.json` **relativo a la página** (cada certificación tiene su carpeta `data/`) y guarda el avance.
- `assets/udemy.js`: tabla de puntajes de simulacros externos (arreglo `UDEMY` = [examen, 1.ª, 2.ª y 3.ª vuelta], `null` = pendiente; la diferencia es la última vuelta hecha − la 1.ª) en cada `<section class="udemy">`. Cuando el usuario informe un puntaje nuevo, actualizar `UDEMY`.
- Avance: clave `<cert>:progreso:<id>` (p. ej. `az900:progreso:cap07`) con `{respuestas, total, mejor}`; el % es `mejor/total`. Si cambia la cantidad de preguntas del JSON se descartan las respuestas y se conserva `mejor`.
- Las páginas dentro de `az900/` y `az104/` usan `../assets/…`, `../mapa.html` y `../arquitectura.html`.
- `docs/` (PDFs e imágenes de los cursos, pósters generados y `docs/examenes-prueba/*.json` con las preguntas de los exámenes de prueba externos) está en `.gitignore`: nunca se sube.

### Agregar contenido
- **Pregunta:** editar solo el JSON. Formato `{"pregunta","opciones":[...],"correcta":<índice>,"explicacion"}`; selección múltiple ("Selecciona TODAS") con `"correcta":[<índices>]` (correcta solo si coincide exactamente). El simulacro de AZ-900 la toma sola.
- **Capítulo o tema:** la página carga `estilos.css`, `progreso.js` y `quiz.js`, tiene `<div id="score">` y `<div id="quiz">` y llama a `iniciarQuiz(...)`. Al publicarlo, marcar `listo:true` en `CAPITULOS` o `AZ104`.
- **Certificación nueva:** lista de temas en `progreso.js`, `carpeta` en `CERTS` y `<carpeta>/index.html` con `portadaCert("<id>")`.

### Flujo al fallar una pregunta de un simulacro externo
1. Agregarla al JSON del capítulo que corresponde, con su redacción, la explicación breve y la trampa (si viene con solo dos opciones, sumar distractores plausibles).
2. Si deja una regla nueva, sumar su fila al arreglo `D` de `az900/repaso-dudas.html` ("si la pregunta dice…" → respuesta → trampa).
3. Si el tema no está en el PDF, decirlo en la explicación ("No está en el PDF; sí en Microsoft Learn").

## Convenciones
- **Saltos de línea mezclados** (unos archivos CRLF, otros LF; `core.autocrlf=false`, sin `.gitattributes`): conservar el de cada archivo. `sed -i` de Git Bash pasa CRLF a LF y el diff se vuelve el archivo entero. Editar con la herramienta Edit o con Python (`newline=''`), ver el de un archivo con `git ls-files --eol <ruta>` y revisar `git diff --stat` antes del commit.
- `seg()` pone `data-k` en cada botón; en un `.seg.fail` la opción con clave `none` se pinta azul (no roja).
- El quiz muestra opciones en lista con letra a), b)… (`.opts.lista`); el `.opts` simple lo usa el juego de clasificar controles del cap09.
- `.ctl label.chk` evita que las casillas dentro de un `.ctl` salgan en mayúsculas.
- Nombres actuales: "Microsoft Entra ID (antes Azure Active Directory)", Entra Domain Services (el PDF dice Azure AD DS), Microsoft Sentinel. Azure Blueprints se marca como retirado (julio 2026).
- Lo que no venga del PDF del curso se marca "No está en el PDF" (y, si aplica, "sí en Microsoft Learn").
- Al terminar cada avance: commit y push a `origin` (rama `main`).

## Fuentes: los PDFs del curso (en `docs/`)
Las diapositivas son casi todo imágenes: `pdftotext` saca poco. Renderizar páginas a PNG con PyMuPDF en un venv temporal y abrir las imágenes. Las preguntas de cada tema deben basarse en su PDF.

**AZ-900** ("Microsoft-Azure-Fundamentals-AZ-900-v7.pdf", 282 págs.):
cap02 Cloud 9–29 · cap03 Arquitectura 30–47 · cap04 Herramientas 48–58 · cap05 Computación 59–100 (App Service 86, Virtual Desktop 96) · cap06 Redes 101–121 (VPN Gateway 112–114, ExpressRoute 120) · cap07 Almacenamiento 122–167 (migración ~150–167) · cap08 Autenticación 168–197 (híbrida 173) · cap09 Seguridad 198–216 · cap10 Monitorización y gestión 217–247 · cap11 Precios 248–270 · examen 271–282.

**AZ-104** ("Microsoft-Azure-Administrator-Associate-v2.pdf", 214 págs., mismo autor; ~60% repite AZ-900, así que las páginas de AZ-104 solo agregan lo nuevo):
Identidades y gobierno 25–81 (Entra ID 41–70, licencias 48–54, RBAC 71–81) · Almacenamiento 82–112 (solo Archive 91–92 es nuevo) · Cómputo 113–155 (Bastion 128–130, ARM/Bicep 131–135, Container Apps 152) · Redes 156–189 (DNS 183–189) · Monitoreo y backup 190–202 (Backup solo 201–202) · Herramientas 14–24 (lo nuevo: Bash 20–22) · Examen 203–209 (las Associate caducan cada año; renovación gratis en Learn).

### Errores conocidos que NO se deben copiar
- PDFs: una /24 tiene **251** IPs asignables en Azure (no 256); la terminación SSL es de Application Gateway, no de Load Balancer; la reserva de capacidad no es un descuento (eso son reservadas y planes de ahorro); el tráfico entre regiones sí se cobra.
- Guía visual de Storage (`docs/`): la secundaria de GZRS es **LRS** (no ZRS); los discos administrados son un recurso aparte, no parte de la Storage Account; los niveles de acceso aplican solo a block blobs.
- Guías de gobernanza (fuera del repo): Blueprints no está vigente; faltan bloqueos, que las etiquetas no se heredan, prioridad/reglas por defecto del NSG y "los dos NSG deben permitir"; roles de Entra ID ≠ roles de Azure RBAC; GRS tiene primaria LRS; no se admite NSG en la GatewaySubnet.

## Páginas (qué hay y dónde tocar)
Cada página tiene su quiz con el JSON del mismo id. El detalle de cada pregunta está en su JSON; aquí solo lo que cuesta descubrir leyendo el código.

### Raíz (compartidas)
- `index.html`: elegir certificación con su avance, tabla Udemy y "Herramientas de repaso" (mapa, arquitectura, las prácticas de los caps. 6, 7 y 10, casos y dudas).
- `mapa.html`: mapa conceptual SVG. Datos en el script: `N` (nodos: id, nombre, área 0–5, capítulo, descripción), `E` (aristas con relación), `ESC` (escenarios: nodos, aristas y pasos) y `VS` (comparaciones de confusiones típicas, numeradas por área: 2.4 = Red, cuarta). Al agregar contenido, validar con node que toda arista y escenario use ids existentes y que las aristas de `ESC` estén en `E`.
- `arquitectura.html`: diagrama de una web de 3 niveles en Brazil South (3 zonas) con Front Door/Traffic Manager, oficina por VPN/ExpressRoute, identidad híbrida y Storage. Datos: `EL` (elementos con coordenadas fijas en viewBox 1240×860; `cap`, `q` qué es, `p` por qué está, `pg` páginas), `AR` (flechas; `f` = color de flujo, `l11` = etiqueta de precio desde el cap. 11), `FLUJOS` (recorridos; ids deben existir en `EL`/`AR`). "Construir hasta el capítulo N" muestra `cap ≤ N`. `excluido()` oculta piezas de opciones no elegidas (incluye `SOLO_IAC`: repo y pipeline solo durante el recorrido IaC). Selectores guardados en `localStorage` (`az900:arquitectura:cap|red|ident|entrada|topo|paas`): redundancia, identidad (`ID_FLUJO`, `panelIdent()`), entrada global (`idsFlujo`/`pasosFlujo`), acceso a SQL y Storage (`paas`: endpoint privado `SOLO_PE` o service endpoint `SOLO_SE` en snet-app; `PE_A_SE` cambia las piezas de los recorridos y `pasosFlujo` reescribe "por el endpoint privado"; `panelPaas()` compara los dos) y redes (`topo`: una VNet o "dos redes unidas" con peering; `HUB_GEO`/`HUB_AR` corren la columna de la puerta 10 px y `geoTopo()` aplica o restaura esas coordenadas antes de `dibujar()`; con `hub`, `idsFlujo` suma `hub`/`peer`/`e_peer` a los recorridos que cruzan de la Red 1 a la Red 2). Rangos: Red 1 10.0.0.0/16, Red 2 10.1.0.0/16, GatewaySubnet 10.0.255.0/27 (10.1.255.0/27 con una sola red), oficina 192.168.0.0/16. El peering no tiene IP: al tocar `peer` o el recuadro `rutas` (`k:"tabla"`, `filas` = rutas efectivas de la Red 2) se abre `panelPeering()` (configuración de cada lado, rutas, costo). Los títulos de marco aceptan `|` para varias líneas. `ajustar` comprime textos que no caben. `ADM` (id → `pieza=`/`caso=` de `az104/administracion.html`) agrega al panel de esas piezas el enlace "¿Quién la administra?". Acepta enlaces `#pieza=<id>` (abre su panel) y `#recorrido=<id>` (abre ese recorrido), ambos con el capítulo 11.
- `MAPA_MENTAL.html`: markmap exportado de `az900/mapa-mental-az900.md` (no enlazado).

### AZ-900 (`az900/`)
- **Nombres de archivo:** toda página que ejercita un capítulo lleva su prefijo (`capNN-lab-…`, `capNN-guia-…`) y se registra en `extras` de su capítulo en `CAPITULOS` (`{tipo, titulo, archivo, quiz?}`), que `portada.js` muestra dentro de la tarjeta del capítulo. Lo que cruza todos los capítulos lleva `repaso-` y va en la sección "Repaso final" de `az900/index.html`, junto con el mapa, la arquitectura y el simulacro (al final). Los quiz de los laboratorios conservan sus ids viejos (`peering`, `gobierno`) para no perder el avance guardado.
- `cap02`–`cap11`: un simulador o más por capítulo (responsabilidad compartida y capacidad; despliegue y jerarquía; una tarea en 7 herramientas y Advisor; compra de VMs, escalado, servicios y AKS; espacio de direcciones, NSG, conexión híbrida y balanceo; redundancia de Storage, niveles, discos y migración; MFA, acceso condicional y servicios de identidad; defensa en profundidad y endpoints; RBAC + locks, Policy y herramientas de monitoreo; tráfico, presupuestos, herramientas de costos y "el día del examen").
- `cap06-lab-conectividad.html` (laboratorio de conectividad en 3 tramos: fuera de Azure → VNet, VNet ↔ VNet, VNet → PaaS; desde el 27 nov 2026 dibuja la misma red que `arquitectura.html` en modo "Dos redes unidas": Red 1 (hub) 10.0, Red 2 (la app) 10.1 con snet-web/app/datos y GatewaySubnet, SQL + Storage como PaaS, service endpoint en snet-app y endpoint privado 10.1.3.4 en snet-datos; la Red 3 (desarrollo) y la Red DR (South Central US) son "extras del laboratorio". Ids internos sin cambio: `hub`, `web`, `datos` = Red DR, `dev`, `st`): `ruta(x,y)`, `alStorage(x)`, `info(k)`, `RETOS` (`tr`, `ini`, `ok()`, `sol`) y `PISTAS`. Quiz `iniciarQuiz("peering")`; no cuenta en el avance ni entra al simulacro.
- `cap10-lab-gobierno.html` (laboratorio Contoso de gobierno y seguridad): SVG 1200×722 con `FR`/`ND`/`PL` y tres modos (`modo`): `lente` (`LENTES`/`TXT_L`), `gest` (`evalGest()`: Entra ID → RBAC → Policy → bloqueo; `PERS`, `asig`, `ACC`) y `red` (`evalRed()`, `FLUJOS`). Quiz `iniciarQuiz("gobierno")`; no cuenta en el avance ni entra al simulacro.
- `cap07-guia-cuentas-storage.html` (guía visual del cap07: servicio → tipo de cuenta): póster en HTML/CSS, un color por servicio (`--c-blob`, `--c-files`…) que se repite en la cuenta Premium que lo guarda. Abajo, práctica con `ESC` (escenarios, `ok` ∈ `OPC`: g, pB, pF, pP, mD) que marca la tarjeta `#k-<ok>` del póster. Sin quiz ni avance. Se prefirió el póster estático a un SVG interactivo: el usuario lo quiere "fácil de ver", como la guía visual de Storage.
- `cap07-mapa-almacenamiento.html` (mapa SVG 1240×860 para memorizar las 5 decisiones de Storage: cuenta Standard/Premium → servicio → tipo de blob → nivel de acceso, discos administrados aparte y redundancia con las copias dibujadas): `EL` (piezas con `n` = número de decisión, `q`, `cu` cuándo elegirlo, `tr` trampa, `cl` palabras clave) y `ESC` (escenarios, `ok` = id de la pieza). Modos Estudiar, Memorizar el mapa (nombres ocultos, encontrar cada pieza) y Escenarios de examen; mejor resultado en `az900:mapa-almacenamiento:mejor`. Sin quiz ni avance. Enlazado desde la guía de cuentas y desde la pieza `st` de la arquitectura.
- `cap07-arquitectura-storage.html` (la Guía Visual Azure Storage Account llevada a un caso: Contoso en Brazil South con scale set web, VM de base de datos, discos, cuenta Standard GPv2 con sus 4 servicios, cuentas Premium y redundancia hacia South Central US; SVG 1240×860): `EL` (piezas con `g` = secciones 1–5 de la guía donde aparecen, `az` = marca AZ-104, `q/cu/tr/cl`), `AR` (flechas de acceso, sección 3), `FL` (recorridos: `ids` que se iluminan, `pasos`, `red`/`ra` opcionales) y `ESC`. "Sección de la guía" y los recorridos apagan lo demás (`activos()`); modos Memorizar y Escenarios como el mapa; mejor resultado en `az900:arquitectura-storage:mejor`; acepta `#pieza=` y `#recorrido=`. Las VMs 2 y 3 del scale set son decorado (las piezas están en la VM 1). Se imprime como póster: `.drawio` con `tools/poster-storage.js` (ver `tools/README.md`).
- `repaso-casos.html` (casos del examen sobre un mapa fijo: oficina con VPN/ExpressRoute, hub-vnet, vnet-web, PaaS, Entra ID y administración): `M` (marcos `m`, nodos `n`, píldoras `p`, cada uno con `q` = qué es), `A` (flechas; `base` = siempre visibles) y `CASOS` (`q`, `esc` = premisa, `op` con `ok`, `por`, `ver` = ids que se pintan, `"!id"` = acceso cortado, `pieza` = lo que se toca en el mapa al practicar, `nota`; `multi` para "selecciona DOS"; `regla` y `az104`). Modos Estudiar/Practicar; resultado por caso en `az900:casos:resultado`. Sin quiz ni avance. Cada pregunta fallada que deje un caso dibujable se suma aquí (además del JSON y de `repaso-dudas.html`).
- `simulacroAZ900.html`: carga los JSON de cap02–cap11 (no los laboratorios) y arma 20/40/50/60 preguntas según los dominios oficiales (Conceptos 25–30% = cap02; Arquitectura 35–40% = cap03, 05–09; Gestión 30–35% = cap04, 10, 11); `reparto()` da el sobrante a Arquitectura. Puntaje 1000 × aciertos / total, aprueba con 700. `localStorage`: `az900:simulacro:actual` y `az900:simulacro:historial` (últimos 30).
- `repaso-dudas.html`: tablas "si la pregunta dice… → respuesta → trampa" por capa (arreglo `D`, buscador sin tildes), método en 3 pasos, escalera "¿qué falla?" y mapa SVG de los 4 casos de identidad.

### AZ-104 (`az104/`)
Una página por sección del curso (`sNN-<tema>.html`, 3 a 16; la 1 es introducción, la 17–18 examen y la 2 está pendiente porque solo repasa AZ-900), con quiz `iniciarQuiz("sNN","az104")` y JSON `data/preguntas-sNN.json`. Se armaron el 24 nov 2026 dividiendo las 5 páginas por dominio que había antes (identidad, almacenamiento, cómputo, redes, monitoreo): cada página tiene sus simuladores (`<section id="s1">`…), "Lo que más pregunta AZ-104 de esta sección" (`#resumen`, tarjetas) y su quiz; nav con sección anterior y siguiente. Las 3 y 11 todavía no tienen simulador (solo resumen y quiz) y la 4 se apoya en el diagrama de administración. La portada (`az104/index.html`) usa `portadaCert("az104")` como AZ-900: una tarjeta por entrada de `AZ104`, con `extras`. Mucho de lo que simulan (SAS, ciclo de vida, protección de datos, Bicep, Backup/Site Recovery) no está en el PDF y va marcado.

`administracion.html` ("Quién administra qué y desde dónde") es el complemento visual de la arquitectura, no un dominio: SVG 1240×860 con los mismos nombres y colores (Contoso, Producción, rg-web). Datos: `EL` (marcos, nodos, píldoras, `persona` y `muro` = la línea roja Entra │ RBAC; cada pieza con `q` qué es, `d` dónde se configura, `r` rol mínimo, `n` nivel de soporte y `ar` = su id en la arquitectura), `AR`, `PERS` ("Ver como": `puede` = ids que se pintan en verde) y `CASOS` (casos reales paso a paso; cada paso con persona `p` e `ids`). Acepta `#pieza=`, `#ver=` y `#caso=`. Quiz `iniciarQuiz("administracion","az104")`: no está en `AZ104`, así que no cuenta en el avance. Tiene póster A2 propio (ver `tools/README.md`). Se muestra en la portada de AZ-104 como `extras` de las secciones 4, 5 y 6 de `AZ104` (cada una abre una pieza o un caso distinto), no en la portada raíz.

## Conceptos clave ya fijados (para redactar preguntas)
- **Storage:** LRS (3 copias, 1 centro de datos, 11 nueves), ZRS (3 zonas, 12 nueves), GRS = LRS + LRS secundaria (6 copias, 16 nueves), GZRS = ZRS + LRS secundaria; RA- permite leer la secundaria (endpoint `-secondary`); replicación geo asíncrona. Brazil South → South Central US, no recíproco (South Central US → North Central US).
- **Balanceo:** Application Gateway = regional, capa 7, WAF. Traffic Manager = global, solo DNS (no hace proxy). Front Door = global, capa 7, WAF, CDN.

## Repositorio
Rama `main`, remoto `origin` = https://github.com/RicardoPavezCatrileo/az900-simulador (la URL lleva `RicardoPavezCatrileo@` para que Windows use esa sesión y no la de rpavez2026-debug). El remoto `antiguo` (rpavez2026-debug) es solo de respaldo.

Ideas a futuro: catálogo único de servicios con un texto por nivel (qué es / cómo se configura / cuándo elegirlo) y filtro por certificación en el mapa y la arquitectura.
