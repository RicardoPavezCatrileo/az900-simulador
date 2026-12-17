**Regla (2 dic 2026):** en `docs/` queda UN solo PNG por póster (el de draw.io con íconos cuando existe). No se generan PDF, SVG ni el PNG de Chrome de la arquitectura, y los `.drawio` son intermedios: van a la carpeta temporal. El usuario lo pidió para ahorrar tokens.

# Póster A2 de la arquitectura

Versión Chrome de `arquitectura.html` (7025×4966). **Ya no se guarda**: el póster que se usa es `docs/arquitectura-drawio-A2.png` (ver "Versión editable en draw.io"). Los pasos 1 y 4 siguen sirviendo para revisar.

1. Generar la página del póster (cap. 11, modo claro, título y leyenda; fija identidad híbrida, GRS y las dos redes unidas por peering (`topo="hub"`; la flecha del peering lleva punta en los dos extremos), muestra Front Door y Traffic Manager, y pone las regiones con su color arriba a la derecha porque la fila de la leyenda de abajo no tiene espacio):
   `python tools/poster-pagina.py arquitectura.html tools/poster-arquitectura.js _poster.html`
2. PNG con Chrome headless (sin `--hide-scrollbars` salen barras de desplazamiento):
   `chrome --headless --hide-scrollbars --window-size=1372,970 --force-device-scale-factor=5.12 --screenshot=… http://localhost:8000/_poster.html`
4. Borrar `_poster.html`.

- Si el PNG está abierto en un visor, `cp` falla con "Permission denied"; `Copy-Item -Force` de PowerShell sí lo reemplaza.
- Último póster: 2 dic 2026 (Acceso condicional en dos líneas "señales → decisión | 1.º autenticación" y píldora RBAC en dos líneas, "RBAC · Colaborador | 2.º autorización"; antes, el mismo día, la píldora Azure Firewall en la Red 1 · hub, arriba del peering). Antes, 29 nov 2026 (en el tenant de Entra ID se sumaron PIM "rol JIT · P2" e ID Protection "riesgo · P2", con la flecha punteada ID Protection → Acceso condicional "riesgo"; el tenant se alargó hasta x 484 y Usuarios de Internet se angostó; en el póster, "HTTPS" y "entrada: gratis · salida: se cobra" cambiaron de altura para no cruzarse con la línea "inicia sesión"). Antes, 28 nov 2026 (títulos "Grupo de administración · Contoso · gobierna, no factura" y "Suscripción · Producción · $ aquí se factura"; las píldoras Test y Desarrollo se corrieron a la derecha para que quepa el título; Azure Advisor muestra sus 5 categorías: "5: costo · seguridad · confiab. · rendim. · operación", y la flecha punteada Defender for Cloud → Azure Advisor por el borde izquierdo de la columna). Antes, 27 nov 2026 (se sumaron la flecha punteada Azure Advisor → Cost Management y, junto al endpoint privado, la nota "alt.: service endpoint (gratis) · solo la subred · IP pública sigue"; el póster usa el endpoint privado, que es lo que la página muestra por defecto). Antes, 24 nov 2026 (con las dos redes unidas por VNet peering, rangos de red (Red 1 10.0.0.0/16, GatewaySubnet 10.0.255.0/27, oficina 192.168.0.0/16) y el recuadro "Rutas de la Red 2", Azure Arc y Front Door + Traffic Manager juntos: en la página son excluyentes, pero `poster-arquitectura.js` angosta Front Door y su PoP y pone Traffic Manager a la derecha como alternativa, con "1 · consulta DNS" y "2 · HTTPS directo").

# Póster A2 de la administración

`az104/administracion.html` ("Quién administra qué y desde dónde") usa el mismo proceso, con su script y su línea de arranque:

1. `python tools/poster-pagina.py az104/administracion.html tools/poster-administracion.js az104/_poster.html "dibujar();aplicar();panelInicio();"` (la página va en `az104/` para que carguen `../assets/`).
2. PNG igual que arriba, con `http://localhost:8000/az104/_poster.html`, guardado como `docs/poster-administracion-A2.png` (único archivo; sin SVG).
3. Borrar `az104/_poster.html`.

- Último póster: 24 nov 2026 (portales, tenant de Entra ID, jerarquía de recursos con IAM, bloqueo y Policy, la oficina con Entra Connect, la línea roja Entra │ RBAC y las 5 personas con su rol mínimo).

# Versión editable en draw.io (`.drawio`)

`tools/drawio-svg.js` se inyecta después del script del póster: envuelve `poster()` y convierte el póster ya dibujado en celdas de draw.io (cada pieza es un grupo con su caja, franja de color, textos y su ícono oficial de Azure de `img/lib/azure2/…`; las flechas quedan como conectores libres). Fuentes: Segoe UI y Consolas (draw.io Desktop no carga las de Google al exportar); si un texto queda más ancho que en el póster, se le achica la letra. Requiere draw.io Desktop (`winget install JGraph.Draw`).

1. `python tools/poster-pagina.py arquitectura.html tools/poster-arquitectura.js,tools/drawio-svg.js _poster.html`
2. `chrome --headless --virtual-time-budget=8000 --window-size=1372,970 --dump-dom http://localhost:8000/_poster.html > dom.html`
3. `python tools/poster-svg.py dom.html <temp>/arquitectura.drawio dioout`
4. Exportar con draw.io Desktop (`%LOCALAPPDATA%\Programs\draw.io\draw.io.exe`): `-x -f png -s 5 -o docs/arquitectura-drawio-A2.png <temp>/arquitectura.drawio` (único archivo).
5. Borrar `_poster.html`.

- Para la administración, lo mismo con `az104/administracion.html`, `tools/poster-administracion.js,tools/drawio-svg.js`, `az104/_poster.html` y su línea de arranque.
- El `.drawio` conserva el fondo blanco del póster (bloqueado) para que la imagen exportada tenga el tamaño de la página, 1372×970 (proporción A2, igual que el PNG de Chrome); antes draw.io recortaba al contenido y la proporción cambiaba. Exportar con `-s 5` (6862×4852): con `-s 5.12` la imagen pasa de ~33,5 millones de píxeles y draw.io deja la parte de abajo en blanco. Si el PNG está abierto en un visor, exportar a otra carpeta y reemplazarlo con `Copy-Item -Force`.
- Los íconos se eligen en `ICONOS` (id de la pieza → archivo). Se prueban cuatro lugares, en orden: grande a la derecha si caben los textos; chico abajo a la derecha, junto al subtítulo; chico arriba a la derecha, junto al título; y, en cajas angostas, insignia con fondo blanco sobre el borde superior derecho (o el izquierdo, si a la derecha tapa el texto de otra pieza). Así toda pieza con ícono en `ICONOS` lo lleva.
- Último `.drawio`: 2 dic 2026 (nota "↑ ámbito: rg-web y todo lo de adentro" bajo la píldora RBAC; píldora "SaaS" en el borde del marco del tenant de Entra ID —`m` en un marco—, que cubre Entra ID, MFA, PIM, ID Protection y Acceso condicional; 1.º autenticación / 2.º autorización en Acceso condicional y RBAC; Azure Firewall en el hub). Antes, 30 nov 2026 (íconos en todas las piezas: se sumaron Front Door, Load Balancer, ER Gateway, Entra ID, MFA, PIM, ID Protection, Acceso condicional, Usuarios de Internet, Cloud Shell, ARM, Advisor, Alerta, ExpressRoute y Traffic Manager). Antes, 29 nov 2026 (PIM e ID Protection en el tenant, sin ícono por el ancho). Antes, 28 nov 2026 (arquitectura, con los títulos "gobierna, no factura" / "aquí se factura" las 5 categorías de Advisor y la flecha Defender → Advisor; Advisor queda sin ícono porque el subtítulo ocupa el ancho). Antes, 27 nov 2026 (flecha Advisor → Cost Management y nota del service endpoint).

# Guía Visual Azure Storage Account (`.drawio`)

`tools/guia-storage-drawio.py` escribe el `.drawio` directamente (no sale de una página), con el diseño que el usuario dibujó (`docs/Guía visual de Azure Storage Account.png`): 1 servicios (Table, Queue, Blob con tipos y niveles, Files dentro de la cuenta; Disk afuera, como disco administrado), 2 tipos de cuenta, 3 tipos de datos y acceso, 4 tipos de disco, 5 redundancia (LRS a RA-GZRS con cilindros), niveles de acceso y errores comunes. Se corrigieron 4 errores de ese dibujo: niveles solo en Block blobs, secundaria de GZRS = LRS, NFS solo en Premium y Disk fuera de la cuenta. A2 horizontal (1684×1190), íconos de `img/lib/azure2/…`, Segoe UI y Consolas.

1. `python tools/guia-storage-drawio.py <temp>/guia-visual-azure-storage.drawio`
2. `draw.io.exe -x -f png -s 4 -o docs/guia-visual-azure-storage-A2.png <temp>/guia-visual-azure-storage.drawio` (único archivo).

- Si se retoca a mano en draw.io, volver a correr el script lo sobrescribe: pasar los cambios al script.
- Versión 1.0: 27 nov 2026. 28 nov 2026: línea punteada morada (doble punta) entre Azure Disk Storage (sección 1) y la sección 4, con "van juntos: Disk Storage ↕". 2 dic 2026: Premium "Más cara que Standard" y la regla "Limitaciones de Premium (elige 3)" en errores comunes (examen 5, pregunta 14). Además: etiquetas "✓ Premium" (LRS, ZRS) y "✕ Premium" (las 4 geo) bajo cada redundancia, y en la tarjeta Premium "No admite todas las redundancias: solo LRS o ZRS" (subtítulo "SSD · baja latencia").

# Póster del despliegue con IaC (sobre la arquitectura)

Es el MISMO póster de la arquitectura (mismo esqueleto, colores y piezas) con el recorrido "Despliegue con IaC" encendido: `tools/poster-despliegue.js` se carga después de `poster-arquitectura.js` (y antes de `drawio-svg.js`), pone `flujo="iac"` (aparecen el repositorio y el pipeline, que en el póster normal no salen), cambia el título, numera en rojo las 8 piezas del recorrido (repositorio → pipeline → Entra ID → ARM/Bicep → RBAC → Policy → bloqueo → rg-web) y escribe la lista de pasos abajo. Para que quepa la lista, la hoja crece en proporción A2 a 1550×1096 y el mapa queda de su tamaño (sin `scale()`, que `drawio-svg.js` no entiende).

**Salida única: `docs/despliegue-iac-drawio-A2.png`** (el usuario pidió no generar más versiones para ahorrar tokens: ni PNG de Chrome, ni SVG, ni PDF; el `.drawio` es intermedio y va a la carpeta temporal).

1. `python tools/poster-pagina.py arquitectura.html tools/poster-arquitectura.js,tools/poster-despliegue.js,tools/drawio-svg.js _poster.html`
2. `chrome --headless --window-size=1550,1096 --virtual-time-budget=8000 --dump-dom http://localhost:8000/_poster.html > dom.html` y `python tools/poster-svg.py dom.html <temp>/despliegue-iac.drawio dioout`
3. `draw.io.exe -x -f png -s 4.4 -o docs/despliegue-iac-drawio-A2.png <temp>/despliegue-iac.drawio` (con más de 4.4 pasa el límite de ~33,5 Mpx). Borrar `_poster.html`.

- Si cambia la arquitectura, regenerar también este póster. Primera versión: 2 dic 2026 (el usuario descartó un póster de despliegue con diseño propio: el flujo tiene que ir sobre el esqueleto de la arquitectura).

# Póster de la arquitectura de almacenamiento (`.drawio`)

`az900/cap07-arquitectura-storage.html` usa el mismo proceso que la administración, con `tools/poster-storage.js` (modo claro, redundancia RA-GZRS con todas las copias, y la "Regla del examen" en lugar de la instrucción "toca LRS…"). Sus íconos van en `window.ICONOS_PAGINA` del script del póster (solo cajas, no marcos); `drawio-svg.js` los usa en vez de `ICONOS` cuando existen, y convierte también los `<circle>` (los números de las secciones).

1. `python tools/poster-pagina.py az900/cap07-arquitectura-storage.html tools/poster-storage.js,tools/poster-storage-estilo.js,tools/drawio-svg.js az900/_poster.html 'ponerModo("estudiar");'`
2. `chrome --headless --virtual-time-budget=8000 --window-size=1372,970 --dump-dom http://localhost:8000/az900/_poster.html > dom.html`
3. `python tools/poster-svg.py dom.html <temp>/arquitectura-storage.drawio dioout`
4. `draw.io.exe -x -f png -s 5 -o docs/arquitectura-storage-A2.png <temp>/arquitectura-storage.drawio` (único archivo; hoja A2 completa por el fondo bloqueado, sin `-b`).
5. Borrar `az900/_poster.html`.

- Primera versión: 27 nov 2026.
- 2 dic 2026: `tools/poster-storage-estilo.js` le da el estilo del póster de la arquitectura (cajas blancas con franja de color a la izquierda, título oscuro, subtítulo mono gris, marcos grises punteados, sin "?"; regiones y zonas con su color) sin mover piezas, y pasa la etiqueta AZ-104 del scale set arriba a la derecha. Ese día las flechas REST (x 350) y SMB (x 512) se separaron de URL · REST en la página. También ese día la "Regla del examen" sumó "Blob: navegador y backups · Files: se monta" (cabe una sola línea más antes del recuadro de South Central US).
- 3 dic 2026: cada caja de zona explica un nivel de falla (zona 1: rack; zona 2: edificio; zona 3: región) en dos columnas: MÁQUINAS (ícono de VM → conjunto de disponibilidad / zonas de disponibilidad / otra región) y DATOS (íconos de imagen, Files, logs y VHD → LRS / ZRS / GRS·GZRS); al pie, "imagen · archivos · logs · VHD = DATOS", "BD Azure SQL: redundancia propia" y "escalar up/out = MÁS capacidad · zonas y conjuntos = SOBREVIVIR". Los íconos son `<g data-icono="<carpeta>/<archivo>" data-x data-y data-s>`: en el HTML, un cuadrito con sigla; `tools/drawio-svg.js` los cambia por el ícono oficial de `img/lib/azure2/`.
- 3 dic 2026: en la VM de base de datos, "VM = MÁQUINA (CPU + RAM, corre) · discos = DATOS (VHD) → LRS/ZRS"; Azure Backup suma "almacén: LRS/ZRS/GRS · GRS → otra región" y Discos administrados "solo LRS o ZRS, sin GRS (AZ-104)".

# Póster del laboratorio de conectividad (`.drawio`)

`az900/cap06-lab-conectividad.html` arma su SVG como texto (sin `.el`): cada caja lleva `data-n` (nodo) o `data-v` (VNet o recuadro). `tools/poster-conectividad.js` deja todo conectado (S2S + P2S, tránsito de gateway, los 3 peerings, web ↔ dr directo, firewall en el hub y private endpoint), resalta el camino Oficina → stprod, quita las cajas apagadas (los gateways del VNet-to-VNet), pone la leyenda bajo vnet-dr y abajo la tabla "Los 3 tramos". Arma `POR_ID` (geometría) e `ICONOS_PAGINA` para `drawio-svg.js`, que pasa las curvas (`C`) como conectores `curved=1`.

1. `python tools/poster-pagina.py az900/cap06-lab-conectividad.html tools/poster-conectividad.js,tools/drawio-svg.js az900/_poster.html 'iniciarQuiz("peering");'`
2. `chrome --headless --virtual-time-budget=8000 --window-size=1372,970 --dump-dom http://localhost:8000/az900/_poster.html > dom.html`
3. `python tools/poster-svg.py dom.html <temp>/conectividad.drawio dioout`
4. `draw.io.exe -x -f png -b 30 -s 5 -o docs/conectividad-A2.png <temp>/conectividad.drawio` (único archivo).
5. Borrar `az900/_poster.html`.

- Primera versión: 27 nov 2026; el mismo día se rehízo con la red de `arquitectura.html` (Red 1 hub, Red 2 con subredes, SQL + Storage) y la leyenda sobre la Red DR.

# Póster de gobierno y NSG (sobre la arquitectura)

Es el MISMO póster de la arquitectura con `tools/poster-gobierno.js` cargado después de `poster-arquitectura.js` (y antes de `drawio-svg.js`): marca en el mapa los ámbitos 1–4 (grupo de administración, suscripción, rg-web, un recurso = Key Vault) y los NSG A–C de snet-web, snet-app y snet-datos; a la derecha, las reglas de entrada y salida de cada NSG, las predeterminadas (65000/65001/65500) y "Cómo se evalúa un NSG"; abajo, la tabla de qué se asigna en cada ámbito (Policy, RBAC, bloqueo, etiquetas y si se hereda), las 4 preguntas en orden (Entra ID → RBAC → Policy → bloqueo) y las trampas del examen. La hoja crece en proporción A2 a 1852×1309; el mapa queda igual.

**Salida única: `docs/gobierno-nsg-drawio-A2.png`.**

1. `python tools/poster-pagina.py arquitectura.html tools/poster-arquitectura.js,tools/poster-gobierno.js,tools/drawio-svg.js _poster.html`
2. `chrome --headless --user-data-dir=<carpeta-limpia> --window-size=1852,1309 --virtual-time-budget=8000 --dump-dom http://localhost:8000/_poster.html > dom.html` y `python tools/poster-svg.py dom.html <temp>/gobierno-nsg.drawio dioout`
3. `draw.io.exe -x -f png -s 3.6 -o docs/gobierno-nsg-drawio-A2.png <temp>/gobierno-nsg.drawio` (con más de ~3.7 pasa el límite de ~33,5 Mpx). Borrar `_poster.html`.

- Si cambia la arquitectura, regenerar también este póster. Primera versión: 17 dic 2026 (pedido tras la pregunta 31 del examen 6: en el póster de la arquitectura no se veía dónde se aplica Policy).

# Póster Entra Connect vs. Entra Domain Services (sobre la arquitectura)

`tools/poster-entra-ds.js` se carga después de `poster-arquitectura.js` (y antes de `drawio-svg.js`): identidad en modo `eds` con el recorrido de identidad encendido, AD DS local y Entra Connect tachados ("✗ se retira"), la flecha Entra DS → VMs app ("LDAP · Kerberos · GPO"), pasos 1–4 en rojo y abajo las dos cadenas (híbrida vs. solo nube) con una tabla comparativa. Hoja 1698×1200 (A2), mapa centrado. Viene de la pregunta "GPO y LDAP, todo en la nube, mínimo esfuerzo" (fallada 4 veces).

**Salida única: `docs/entra-connect-vs-entra-ds-drawio-A2.png`** — mismos pasos que el de gobierno y NSG, con `tools/poster-entra-ds.js`, `--window-size=1698,1200` y `-s 4`. Primera versión: 17 dic 2026.
