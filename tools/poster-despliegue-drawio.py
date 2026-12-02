# Póster "Flujo de despliegue": del código a los recursos de Azure (IaC). Genera un .drawio A2 horizontal.
# Despliega los mismos recursos de arquitectura.html (Contoso, suscripción Producción, rg-web, Brazil South).
# Uso: python tools/poster-despliegue-drawio.py docs/flujo-despliegue.drawio
import sys
from html import escape

W, H = 1684, 1190
AZ, ROJO, NAVY, GRIS = "#0a5fb4", "#d92b2b", "#0b2a5b", "#3b4a5a"
EX = {"AZ-900": "#1f8a4c", "AZ-104": "#0a5fb4", "AZ-400": "#7a4fc4", "No es de Microsoft": "#6b7785"}
ICO = dict(code="general/Code", repo="general/TFS_VC_Repository", devops="devops/Azure_DevOps",
           tpl="general/Templates", sub="general/Subscriptions", rg="general/Resource_Groups",
           mi="identity/Managed_Identities", users="identity/Users", policy="management_governance/Policy",
           vnet="networking/Virtual_Networks", vmss="compute/VM_Scale_Sets", sql="databases/SQL_Database",
           st="storage/Storage_Accounts", kv="security/Key_Vaults", app="app_services/App_Services",
           vm="compute/Virtual_Machine")
celdas = []


def caja(x, y, w, h, html="", tam=12, color="#14212e", fondo="none", borde="none", alin="left", valin="top",
         ancho=1.2, redondo=6, rayas=False, pad=6, forma="rounded=1", fuente="Segoe UI"):
    st = (f"{forma};arcSize={redondo};whiteSpace=wrap;html=1;fontFamily={fuente};fontSize={tam};align={alin};"
          f"verticalAlign={valin};spacingLeft={pad};spacingRight={pad};spacingTop=2;spacingBottom=2;"
          f"fillColor={fondo};strokeColor={borde};strokeWidth={ancho};fontColor={color};")
    if rayas:
        st += "dashed=1;dashPattern=6 4;"
    celdas.append(f'<mxCell id="c{len(celdas)}" value="{escape(html)}" style="{st}" vertex="1" parent="1">'
                  f'<mxGeometry x="{x}" y="{y}" width="{w}" height="{h}" as="geometry"/></mxCell>')


def icono(x, y, n, t=40):
    st = f"image;aspect=fixed;html=1;points=[];image=img/lib/azure2/{ICO[n]}.svg;"
    celdas.append(f'<mxCell id="c{len(celdas)}" value="" style="{st}" vertex="1" parent="1">'
                  f'<mxGeometry x="{x}" y="{y}" width="{t}" height="{t}" as="geometry"/></mxCell>')


def flecha(x1, y1, x2, y2, color, ancho=2.4, rayas=False):
    st = f"endArrow=block;endFill=1;endSize=4;html=1;strokeWidth={ancho};strokeColor={color};"
    if rayas:
        st += "dashed=1;dashPattern=6 4;"
    celdas.append(f'<mxCell id="c{len(celdas)}" value="" style="{st}" edge="1" parent="1"><mxGeometry relative="1" '
                  f'as="geometry"><mxPoint x="{x1}" y="{y1}" as="sourcePoint"/><mxPoint x="{x2}" y="{y2}" '
                  f'as="targetPoint"/></mxGeometry></mxCell>')


def li(*items, col=None):
    return "<br>".join(f"<span style='color:{col or AZ}'>•</span> {t}" for t in items)


def codigo(x, y, w, h, lineas, tam=10.5):
    caja(x, y, w, h, "<br>".join(escape(l).replace(" ", "&nbsp;") for l in lineas), tam=tam, color="#e8eef5",
         fondo="#1e2a38", borde="#1e2a38", redondo=3, pad=6, fuente="Consolas", valin="middle")


def examen(x, y, *nombres):
    for n in nombres:
        w = 14 + len(n) * 6.6
        caja(x, y, w, 20, f"<b>{n}</b>", tam=10.5, color="#ffffff", fondo=EX[n], alin="center", valin="middle",
             redondo=50, pad=0)
        x += w + 5


def seccion(x, y, w, h, letra, titulo, borde, fondo):
    caja(x, y, w, h, fondo=fondo, borde=borde, ancho=1.6, redondo=2)
    caja(x + 8, y + 6, 30, 30, f"<b>{letra}</b>", tam=16, color="#ffffff", fondo=ROJO, alin="center", valin="middle",
         forma="ellipse", pad=0)
    caja(x + 44, y + 5, w - 54, 30, f"<b>{titulo}</b>", tam=17, color=AZ, valin="middle")


# ── Encabezado ──
caja(0, 0, W, 84, fondo=NAVY, redondo=0)
icono(22, 12, "devops", 60)
caja(96, 6, 1150, 44, "<b>Flujo de despliegue · <span style='color:#4fc3f7'>del código a los recursos de Azure</span></b>",
     tam=30, color="#ffffff", valin="middle")
caja(96, 50, 1150, 26, "Infraestructura como código (IaC): git → repositorio → pipeline → Bicep/ARM o Terraform → "
     "Azure Resource Manager → los recursos de Contoso (rg-web, Brazil South)", tam=14.5, color="#e3f2fd", valin="middle")
caja(1262, 8, 412, 68, f"<b style='color:{AZ}'>¿Qué examen pregunta cada parte?</b><br>"
     f"<b style='color:{EX['AZ-900']}'>AZ-900</b> Resource Manager y plantillas ARM = IaC<br>"
     f"<b style='color:{EX['AZ-104']}'>AZ-104</b> Bicep y despliegue de plantillas · "
     f"<b style='color:{EX['AZ-400']}'>AZ-400</b> repos y pipelines", tam=11.5, fondo="#ffffff", borde="#ffffff",
     redondo=8, valin="middle")

# ── Las 6 etapas ──
ETAPAS = [("1", "Escribes el código", "#455a64", "code", "Tú · VS Code"),
          ("2", "Git y repositorio", "#e2552f", "repo", "Azure Repos o GitHub"),
          ("3", "Pipeline CI/CD", "#0078d4", "devops", "Azure Pipelines o<br>GitHub Actions"),
          ("4", "Herramienta IaC", "#7b3fb0", "tpl", "Bicep / plantilla ARM<br>o Terraform"),
          ("5", "Azure Resource Manager", "#00796b", "sub", "La única puerta<br>de entrada a Azure"),
          ("6", "Recursos en Azure", "#2e7d32", "rg", "Suscripción Producción<br>→ rg-web")]
Y0, HC, WC, PASO = 96, 470, 258, 280
for i, (n, tit, col, ic, sub) in enumerate(ETAPAS):
    x = 12 + i * PASO
    caja(x, Y0, WC, HC, fondo="#ffffff", borde=col, ancho=2, redondo=3)
    caja(x, Y0, WC, 40, fondo=col, borde=col, redondo=6)
    caja(x + 8, Y0 + 6, 28, 28, f"<b>{n}</b>", tam=15, color=col, fondo="#ffffff", alin="center", valin="middle",
         forma="ellipse", pad=0)
    caja(x + 40, Y0 + 4, WC - 44, 32, f"<b>{tit}</b>", tam=15, color="#ffffff", valin="middle", pad=2)
    icono(x + 10, Y0 + 50, ic, 38)
    caja(x + 54, Y0 + 48, WC - 60, 42, f"<b>{sub}</b>", tam=12, color=col, valin="middle", pad=2)
    if i < 5:
        flecha(x + WC + 2, Y0 + 69, x + PASO - 2, Y0 + 69, "#14212e", ancho=3)

# 1 · Código
x = 12
caja(x + 4, 196, WC - 8, 112, li("Describes la infraestructura en archivos: <b>main.bicep</b>, plantilla ARM (JSON) o "
     "<b>main.tf</b>.", "<b>Declarativo</b>: dices <b>qué</b> quieres, no los pasos.",
     "Mismo código = mismo resultado (<b>idempotente</b>).", col="#455a64"), tam=11.5)
caja(x + 6, 300, WC - 12, 18, "<b>main.bicep</b> (la cuenta de Storage del póster)", tam=10.5, color=GRIS, pad=0)
codigo(x + 6, 322, WC - 12, 150, ["resource st 'Microsoft.Storage/", "  storageAccounts@2023-05-01' = {",
                                   "  name: 'stcontosoweb'", "  location: 'brazilsouth'",
                                   "  sku: { name: 'Standard_GRS' }", "  kind: 'StorageV2'", "}"])
caja(x + 6, 480, WC - 12, 48, "Standard_GRS: Premium <b>no</b> admitiría GRS (solo LRS o ZRS).", tam=10.5,
     color="#6a3fc0", fondo="#f3eefc", borde="#d6c6f2", valin="middle", redondo=6)
examen(x + 8, 538, "AZ-104")

# 2 · Repositorio
x = 12 + PASO
caja(x + 4, 196, WC - 8, 150, li("Trabajas en una <b>rama</b> y haces <b>commit</b>.",
     "<b>Pull request</b>: otra persona revisa y aprueba.", "<b>Merge</b> a main: eso dispara el pipeline.",
     "Historial: quién cambió qué y cuándo.", "No es un recurso de tu suscripción.", col="#e2552f"), tam=11.5)
codigo(x + 6, 352, WC - 12, 92, ["git checkout -b storage-grs", "git add main.bicep",
                                  "git commit -m \"Storage GRS\"", "git push   → pull request"])
caja(x + 6, 450, WC - 12, 80, "🔑 Las contraseñas <b>nunca</b> van al repositorio: van a <b>Key Vault</b> y la "
     "plantilla las lee desde ahí.", tam=10.5, color="#8a4b00", fondo="#fff6e5", borde="#f0cf8a", valin="middle")
examen(x + 8, 538, "AZ-400")

# 3 · Pipeline (pasos en vertical)
x = 12 + 2 * PASO
PASOS = [("Disparador", "merge a main"), ("Validar", "bicep build · what-if<br>terraform plan"),
         ("Aprobación", "entorno Producción"), ("Desplegar", "az deployment group create<br>terraform apply")]
for j, (a, b) in enumerate(PASOS):
    yy = 198 + j * 64
    caja(x + 10, yy, WC - 20, 48, f"<b>{a}</b><br><span style='color:{GRIS}'>{b}</span>", tam=11, fondo="#e8f2fc",
         borde="#9cc6ee", alin="center", valin="middle", redondo=8, pad=2)
    if j < 3:
        flecha(x + WC / 2, yy + 49, x + WC / 2, yy + 63, "#0078d4", ancho=2)
caja(x + 4, 456, WC - 8, 76, li("Entra a Azure con una <b>service connection</b>: una identidad administrada o "
     "service principal con <b>RBAC Colaborador</b> en rg-web.", col="#0078d4"), tam=11)
examen(x + 8, 538, "AZ-400")

# 4 · Herramienta IaC
x = 12 + 3 * PASO
caja(x + 8, 196, WC - 16, 160, "", fondo="#f3eefc", borde="#cbb8ef", redondo=4)
caja(x + 12, 198, WC - 24, 156, f"<b style='color:#7b3fb0'>Bicep o plantilla ARM</b> (Microsoft)<br>"
     + li("Bicep se <b>convierte</b> en el JSON de una plantilla ARM.",
          "Envía la plantilla <b>completa</b> a Resource Manager.",
          "El estado lo guarda Azure (historial de despliegues del grupo).", col="#7b3fb0"), tam=11)
examen(x + 14, 330, "AZ-900", "AZ-104")
caja(x + 8, 364, WC - 16, 166, "", fondo="#f2f4f7", borde="#c3cad5", redondo=4)
caja(x + 12, 366, WC - 24, 136, f"<b style='color:#4a5866'>Terraform</b> (HashiCorp, multinube)<br>"
     + li("Llama a la API de Resource Manager <b>recurso por recurso</b>.",
          "Anota lo creado en su archivo de <b>estado</b> (state), guardado en un blob de una Storage Account.",
          col="#6b7785"), tam=11)
examen(x + 14, 504, "No es de Microsoft")

# 5 · Azure Resource Manager (los 4 controles, en orden)
x = 12 + 4 * PASO
CTRL = [("mi", "① Entra ID", "¿quién eres? · 1.º autenticación"),
        ("users", "② RBAC", "¿puedes? Colaborador · 2.º autorización"),
        ("policy", "③ Azure Policy", "¿está permitido? (ubicaciones permitidas)"),
        (None, "④ Bloqueo", "CanNotDelete: no se puede borrar")]
for j, (ic, a, b) in enumerate(CTRL):
    yy = 196 + j * 56
    caja(x + 8, yy, WC - 16, 50, "", fondo="#e6f4f1", borde="#8fcfc2", redondo=8)
    if ic:
        icono(x + 14, yy + 9, ic, 30)
    else:
        caja(x + 12, yy + 8, 34, 34, "🔒", tam=20, alin="center", valin="middle", pad=0)
    caja(x + 50, yy + 2, WC - 62, 46, f"<b>{a}</b><br><span style='color:{GRIS}'>{b}</span>", tam=10.8,
         valin="middle", pad=2)
flecha(x + WC / 2, 420, x + WC / 2, 434, "#00796b", ancho=2)
caja(x + 8, 436, WC - 16, 96, li("Si uno falla, el despliegue <b>falla</b> (aunque tengas RBAC, la Policy puede "
     "negar).", "Portal, CLI, PowerShell y plantillas entran por la <b>misma puerta</b>.", col="#00796b"), tam=11)
examen(x + 8, 538, "AZ-900")

# 6 · Recursos
x = 12 + 5 * PASO
caja(x + 8, 196, WC - 16, 216, "", borde="#7a4fc4", ancho=1.6, redondo=3, rayas=True)
caja(x + 12, 200, WC - 24, 18, "<b>Suscripción · Producción</b>", tam=10.5, color="#7a4fc4", pad=2)
caja(x + 16, 224, WC - 32, 182, "", borde="#5a6b7c", ancho=1.2, redondo=3, rayas=True)
caja(x + 20, 228, WC - 40, 18, "<b>Grupo de recursos · rg-web</b>", tam=10.5, color="#5a6b7c", pad=2)
RES = [("vnet", "VNet 10.1.0.0/16"), ("vmss", "VMs web y app"), ("sql", "Azure SQL"), ("st", "Storage GRS")]
for j, (ic, t) in enumerate(RES):
    xx, yy = x + 24 + (j % 2) * 108, 252 + (j // 2) * 76
    icono(xx + 36, yy, ic, 34)
    caja(xx, yy + 36, 106, 34, f"<b>{t}</b>", tam=10.5, alin="center", valin="top", pad=0)
caja(x + 4, 418, WC - 8, 114, li("Se crean, cambian o quedan igual: volver a desplegar <b>no duplica</b>.",
     "Modo <b>incremental</b> (por defecto): no borra lo que falta en la plantilla. Modo <b>completo</b>: sí lo borra.",
     col="#2e7d32"), tam=11)
examen(x + 8, 538, "AZ-104")

# ── A · Bicep vs ARM vs Terraform ──
seccion(12, 578, 640, 446, "A", "Bicep, plantilla ARM o Terraform", "#9cc6ee", "#f7fbff")
COLS = [150, 158, 158, 158]
CAB = ["", "Bicep", "Plantilla ARM", "Terraform"]
FIL = [["Quién lo hace", "Microsoft", "Microsoft", "HashiCorp"],
       ["Formato", "lenguaje .bicep<br>(corto, legible)", "JSON<br>(largo)", "HCL .tf"],
       ["Cómo llega<br>a Azure", "se convierte en<br>plantilla ARM", "directo a<br>Resource Manager", "API de ARM,<br>recurso por recurso"],
       ["Dónde queda<br>el estado", "en Azure", "en Azure", "archivo state<br>(tú lo guardas)"],
       ["Vista previa", "what-if", "what-if", "terraform plan"],
       ["Otras nubes", "✗ solo Azure", "✗ solo Azure", "✓ AWS, GCP…"],
       ["Examen", f"<b style='color:{EX['AZ-104']}'>AZ-104</b>",
        f"<b style='color:{EX['AZ-900']}'>AZ-900</b> · <b style='color:{EX['AZ-104']}'>AZ-104</b>",
        f"<b style='color:{EX['No es de Microsoft']}'>ninguno</b>"]]
xs = [22]
for a in COLS:
    xs.append(xs[-1] + a)
for i, t in enumerate(CAB):
    caja(xs[i], 620, COLS[i], 30, f"<b>{t}</b>", tam=12, fondo="#dbe8f7" if i else "none", borde="#b9c8d8" if i else "none",
         alin="center", valin="middle", redondo=0, color=NAVY, pad=2)
for r, fila in enumerate(FIL):
    yy = 650 + r * 50
    for i, t in enumerate(fila):
        caja(xs[i], yy, COLS[i], 50, f"<b>{t}</b>" if i == 0 else t, tam=11, alin="center", valin="middle", redondo=0,
             fondo="#eef4fb" if i == 0 else ("#ffffff" if r % 2 == 0 else "#f6f9fc"), borde="#c9d6e3", pad=2)
caja(22, 1004 - 4, 620, 18, "Las tres son <b>declarativas</b> e <b>idempotentes</b>; Azure Blueprints está retirado (julio 2026).",
     tam=10.5, color=GRIS, alin="center", valin="middle", pad=0)

# ── B · Camino del código de la aplicación ──
seccion(664, 578, 600, 446, "B", "¿Y el código de la aplicación?", "#9fd8b5", "#f6fcf8")
caja(674, 620, 580, 40, "La infraestructura dice <b>dónde</b> corre la app; el código de la app dice <b>qué</b> hace. "
     "Suelen ir en pipelines distintos.", tam=11.5, color=GRIS, valin="middle")
APP = [("code", "Código de la app", "C#, Node, Python…"), ("repo", "Repositorio", "pull request a main"),
       ("devops", "Build (CI)", "compila · pruebas<br>→ artefacto .zip"), ("app", "Deploy (CD)", "a App Service o<br>a las VMs web")]
for j, (ic, a, b) in enumerate(APP):
    xx = 680 + j * 144
    caja(xx, 672, 126, 128, "", fondo="#ffffff", borde="#9fd8b5", redondo=6)
    icono(xx + 45, 680, ic, 36)
    caja(xx + 2, 720, 122, 78, f"<b>{a}</b><br><span style='color:{GRIS}'>{b}</span>", tam=11, alin="center",
         valin="top", pad=2)
    if j < 3:
        flecha(xx + 128, 736, xx + 142, 736, "#2e7d32", ancho=2.4)
caja(674, 812, 580, 200, li("<b>CI</b> (integración continua): cada cambio se compila y se prueba solo.",
     "<b>CD</b> (entrega continua): lo aprobado se despliega solo, primero a Test y luego a Producción.",
     "Si la app corre en <b>App Service</b> (PaaS), el pipeline sube el .zip; si corre en las <b>VMs web</b> (IaaS), "
     "lo instala en cada VM o en la imagen del scale set.",
     "Los ambientes Test y Desarrollo del póster de arquitectura son <b>otras suscripciones</b>: el mismo código, "
     "otros parámetros.", col="#2e7d32"), tam=11.5)
examen(678, 994, "AZ-400")

# ── C · Puntos clave y errores comunes ──
caja(1276, 578, 396, 446, fondo="#fff1f1", borde="#f0a0a0", ancho=1.6, redondo=2)
caja(1284, 584, 30, 30, "<b>✕</b>", tam=17, color="#ffffff", fondo=ROJO, alin="center", valin="middle", forma="ellipse", pad=0)
caja(1320, 582, 346, 34, "<b>Puntos clave y errores comunes</b>", tam=15, color=ROJO, valin="middle")
ERR = ["<b>Resource Manager</b> es la capa de despliegue y administración de Azure: no se instala ni se paga.",
       "<b>Plantilla ARM</b> = JSON declarativo = infraestructura como código.",
       "<b>Bicep</b> no reemplaza a ARM: se convierte en una plantilla ARM.",
       "Repositorio y pipeline <b>no</b> viven en tu suscripción ni en un grupo de recursos.",
       "Con <b>RBAC Colaborador</b> igual falla si la <b>Policy</b> lo niega.",
       "Un bloqueo <b>CanNotDelete</b> impide borrar incluso al Propietario.",
       "Modo <b>completo</b> borra lo que no está en la plantilla; incremental no.",
       "Contraseñas → <b>Key Vault</b>, nunca en el repositorio.",
       "El <b>state</b> de Terraform puede tener secretos: guardarlo en Storage privado."]
caja(1284, 620, 382, 398, "<br>".join(f"<span style='color:{ROJO}'><b>✖</b></span> {t}" for t in ERR), tam=11.6,
     valin="top", pad=4)

# ── Pie: leyenda de exámenes y relación con el póster de arquitectura ──
caja(12, 1036, 1660, 140, fondo="#f2f6fb", borde="#c9d6e3", redondo=2)
caja(22, 1044, 160, 24, "<b>Examen que lo pregunta</b>", tam=12, color=NAVY, valin="middle", pad=0)
examen(190, 1046, "AZ-900", "AZ-104", "AZ-400", "No es de Microsoft")
caja(22, 1074, 1640, 96, li("En el <b>póster de arquitectura</b> esto es la píldora <b>ARM / Bicep · plantillas IaC</b> "
     "(Herramientas de administración) y la flecha \"despliega el grupo de recursos\" hacia rg-web; en arquitectura.html "
     "está el recorrido <b>Despliegue con IaC</b>.",
     "Del PDF de AZ-900 solo entran <b>Resource Manager</b> y las <b>plantillas ARM</b>; AZ-104 suma Bicep (págs. 131–135). "
     "Repositorio, pipelines y Terraform <b>no están en los PDF</b> (sí en Microsoft Learn).",
     "Orden para recordarlo: <b>código → git → pipeline → plantilla → Resource Manager (Entra ID → RBAC → Policy → "
     "bloqueo) → recursos</b>."), tam=12, valin="top")

xml = (f'<mxfile host="az900-simulador" agent="tools/poster-despliegue-drawio.py"><diagram name="Flujo de despliegue" '
       f'id="despliegue"><mxGraphModel dx="{W}" dy="{H}" grid="0" gridSize="10" guides="1" tooltips="1" connect="1" '
       f'arrows="1" fold="1" page="1" pageScale="1" pageWidth="{W}" pageHeight="{H}" background="#ffffff" math="0" '
       f'shadow="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/>{"".join(celdas)}</root></mxGraphModel>'
       f'</diagram></mxfile>')
open(sys.argv[1], "w", encoding="utf-8").write(xml)
print(len(celdas), "celdas ->", sys.argv[1])
