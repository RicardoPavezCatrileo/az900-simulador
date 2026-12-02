// Póster "Despliegue con IaC": el MISMO póster de la arquitectura (se carga después de poster-arquitectura.js
// y antes de drawio-svg.js), con el recorrido iac encendido (repositorio y pipeline visibles, lo demás atenuado),
// los pasos numerados en rojo sobre las piezas y la lista de pasos abajo.
// Para que quepa la lista, la hoja crece en la misma proporción A2 (1550×1096) y el mapa queda del mismo tamaño
// (sin scale(): drawio-svg.js solo entiende translate).
flujo="iac";
const posterBase=poster;
poster=function(){
  posterBase();
  const NS="http://www.w3.org/2000/svg",s=document.querySelector("body>svg");
  const W0=1372,H0=970,W=1550,H=1096,DXN=(W-1240)/2,DY=72,SX=DXN-66,SY=H-H0;
  const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim();
  const fD='font-family:Archivo,"Segoe UI",sans-serif',fB='font-family:"IBM Plex Sans","Segoe UI",sans-serif';
  const mk=(tag,at,st,txt,padre)=>{const e=document.createElementNS(NS,tag);Object.entries(at).forEach(([a,b])=>e.setAttribute(a,b));if(st)e.setAttribute("style",st);if(txt!=null)e.textContent=txt;(padre||s).appendChild(e);return e};
  s.setAttribute("viewBox",`0 0 ${W} ${H}`);s.setAttribute("width",W);s.setAttribute("height",H);
  // Hoja más grande: fondo, títulos y leyenda se corren; el mapa queda centrado
  for(const e of [...s.children]){
    const tag=e.tagName.toLowerCase();
    if(tag==="g"){e.setAttribute("transform",`translate(${DXN},${DY})`);continue}
    if(tag==="rect"&&+e.getAttribute("width")===W0){e.setAttribute("width",W);e.setAttribute("height",H);continue}
    if(tag!=="text"&&tag!=="rect")continue;
    const y=+e.getAttribute("y");
    e.setAttribute("x",+e.getAttribute("x")+SX);
    if(y>DY+860)e.setAttribute("y",y+SY);
  }
  // Títulos
  [...s.querySelectorAll(":scope>text")].forEach(t=>{
    if(t.textContent.startsWith("AZ-900 · MICROSOFT"))t.textContent="AZ-900 · MICROSOFT AZURE FUNDAMENTALS · RECORRIDO SOBRE LA ARQUITECTURA";
    if(t.textContent.startsWith("Arquitectura de referencia"))t.textContent="Despliegue con IaC: del repositorio a los recursos de rg-web";
  });
  // Pasos numerados sobre las piezas (coordenadas del mapa: esquina de cada pieza)
  const g=s.querySelector(":scope>g"),ROJO="#d92b2b";
  const P=[[894,158],[1064,158],[22,82],[1112,38],[634,259],[1206,211],[876,263],[286,258]];
  P.forEach(([x,y],i)=>{
    mk("circle",{cx:x,cy:y,r:10.5},`fill:${ROJO};stroke:#ffffff;stroke-width:2`,null,g);
    mk("text",{x:x,y:y+4.2},`${fD};font-size:12px;font-weight:800;fill:#ffffff;text-anchor:middle`,String(i+1),g);
  });
  // Lista de pasos: 2 filas × 4, debajo del mapa
  const PASOS=[
    ["Repositorio git","Escribes la infraestructura (main.bicep, plantilla ARM o Terraform); cada cambio entra por pull request."],
    ["Pipeline CI/CD","Al aprobar el PR en main: valida (what-if · terraform plan) y despliega. Azure DevOps o GitHub Actions."],
    ["Entra ID","El pipeline inicia sesión con su identidad (service connection): 1.º autenticación."],
    ["ARM / Bicep → Resource Manager","La misma puerta del Portal, la CLI y PowerShell recibe la plantilla."],
    ["RBAC · Colaborador en rg-web","¿La identidad puede desplegar? 2.º autorización. Sin el rol, se rechaza."],
    ["Azure Policy","¿Está permitido? (ubicaciones permitidas → Deny). Si niega, falla aunque tenga RBAC."],
    ["Bloqueo · CanNotDelete","El despliegue no puede borrar lo que está bloqueado."],
    ["rg-web","Crea o actualiza los recursos en Brazil South (la copia GRS va a South Central US). Idempotente."]];
  const X0=DXN,Y0=DY+860+18,CW=1240/4,RH=50;
  PASOS.forEach(([a,b],i)=>{
    const x=X0+(i%4)*CW,y=Y0+Math.floor(i/4)*RH;
    mk("circle",{cx:x+10,cy:y+10,r:10},`fill:${ROJO}`);
    mk("text",{x:x+10,y:y+14.2},`${fD};font-size:12px;font-weight:800;fill:#ffffff;text-anchor:middle`,String(i+1));
    mk("text",{x:x+27,y:y+14.5},`${fB};font-size:12.5px;font-weight:600;fill:${v("--ink")}`,a);
    // Descripción en líneas (un <text> por línea, para que drawio-svg.js las convierta)
    const max=CW-40,st=`${fB};font-size:10.5px;fill:${v("--muted")}`;let ly=y+29,lin="";
    let t=mk("text",{x:x+27,y:ly},st,"");
    b.split(" ").forEach(p=>{
      const prueba=lin?lin+" "+p:p;t.textContent=prueba;
      if(t.getComputedTextLength()>max&&lin){t.textContent=lin;ly+=13;t=mk("text",{x:x+27,y:ly},st,p);lin=p}else lin=prueba;
    });
  });
  const ta=document.getElementById("svgout");
  if(ta){const ser=new XMLSerializer().serializeToString(s);ta.value=ser;ta.textContent=ser}
};
