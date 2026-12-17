// Póster "Gobierno y NSG": el MISMO póster de la arquitectura (se carga después de poster-arquitectura.js
// y antes de drawio-svg.js) con los ámbitos ①–④ marcados en los marcos, los NSG A–C marcados en sus subredes,
// una columna a la derecha con las reglas de entrada y salida de cada NSG y, abajo, dónde se asigna
// Policy / RBAC / bloqueo / etiquetas, el orden de los controles y las trampas del examen.
// La hoja crece en proporción A2 (1852×1309); el mapa queda del mismo tamaño y en el mismo lugar.
const posterBaseGob=poster;
poster=function(){
  posterBaseGob();
  const NS="http://www.w3.org/2000/svg",s=document.querySelector("body>svg");
  const W0=1372,W=1852,H=1309,DX=66,DY=72;
  const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim();
  const fD='font-family:Archivo,"Segoe UI",sans-serif',fB='font-family:"IBM Plex Sans","Segoe UI",sans-serif',fM='font-family:"IBM Plex Mono",Consolas,monospace';
  const INK=v("--ink"),MUT=v("--muted"),RED=v("--a1"),GOB=v("--a5"),OK="#1f8a4c",NO="#d92b2b",LINEA="#d5d9e0";
  const mk=(tag,at,st,txt,padre)=>{const e=document.createElementNS(NS,tag);Object.entries(at).forEach(([a,b])=>e.setAttribute(a,b));if(st)e.setAttribute("style",st);if(txt!=null)e.textContent=txt;(padre||s).appendChild(e);return e};
  const T=(x,y,txt,st,p)=>mk("text",{x,y},st,txt,p);
  const R=(x,y,w,h,st,rx=0,p)=>mk("rect",{x,y,width:w,height:h,rx},st,null,p);
  const C=(x,y,r,col,txt,p)=>{mk("circle",{cx:x,cy:y,r},`fill:${col};stroke:#ffffff;stroke-width:1.5`,null,p);T(x,y+r*.42,txt,`${fD};font-size:${r*1.15}px;font-weight:800;fill:#ffffff;text-anchor:middle`,p)};
  // Texto en varias líneas (un <text> por línea, para que drawio-svg.js las convierta); devuelve la y siguiente
  const P=(x,y,max,txt,st,lh=13)=>{let lin="",t=T(x,y,"",st);
    txt.split(" ").forEach(p=>{const pr=lin?lin+" "+p:p;t.textContent=pr;
      if(t.getComputedTextLength()>max&&lin){t.textContent=lin;y+=lh;t=T(x,y,p,st);lin=p}else lin=pr});
    return y+lh};
  // Hoja más grande: fondo y lo de la derecha del encabezado se corren
  s.setAttribute("viewBox",`0 0 ${W} ${H}`);s.setAttribute("width",W);s.setAttribute("height",H);
  for(const e of [...s.children]){
    const tag=e.tagName.toLowerCase();
    if(tag==="rect"&&+e.getAttribute("width")===W0){e.setAttribute("width",W);e.setAttribute("height",H);continue}
    if((tag==="text"||tag==="rect")&&+e.getAttribute("y")<40&&+e.getAttribute("x")>W0/2)e.setAttribute("x",+e.getAttribute("x")+W-W0);
  }
  [...s.querySelectorAll(":scope>text")].forEach(t=>{
    if(t.textContent.startsWith("AZ-900 · MICROSOFT"))t.textContent="AZ-900 · MICROSOFT AZURE FUNDAMENTALS · GOBIERNO Y SEGURIDAD DE RED SOBRE LA ARQUITECTURA";
    if(t.textContent.startsWith("Arquitectura de referencia"))t.textContent="Dónde se aplica cada regla: ámbitos de Policy y RBAC, y las reglas de los NSG";
  });

  // ── Marcas sobre el mapa (coordenadas del mapa) ──
  const g=s.querySelector(":scope>g");
  const finTitulo=ini=>{const t=[...g.querySelectorAll("text")].find(t=>t.textContent.startsWith(ini));if(!t)return null;const b=t.getBBox();return [b.x+b.width,b.y+b.height/2]};
  [["Grupo de administración","1"],["Suscripción · Producción","2"]].forEach(([ini,n])=>{const p=finTitulo(ini);if(p)C(p[0]+13,p[1],8.5,GOB,n,g)});
  C(286,258,8,GOB,"3",g);   // rg-web: en la esquina (al final del título están las etiquetas)
  C(562,700,8.5,GOB,"4",g);   // un recurso: Key Vault (esquina)
  [["A",442],["B",554],["C",658]].forEach(([l,y])=>C(491,y+7,8.5,RED,l,g));

  // ── Columna derecha: reglas de los NSG ──
  const X=DX+1240+26,CW=W-DX-X;
  T(X,DY+10,"REGLAS DE LOS NSG · RED 2 (LA APP)",`${fM};font-size:10.5px;letter-spacing:.06em;fill:${RED}`);
  T(X,DY+30,"Qué entra y qué sale de cada subred",`${fD};font-size:16px;font-weight:800;fill:${INK}`);
  let y=DY+48;
  const COL=[0,40,92,170,CW-58];   // prior. · dirección · puerto · origen → destino · acción
  const tabla=(letra,titulo,filas,nota,col)=>{
    R(X,y,CW,22,`fill:${col};opacity:.12`,5);
    if(letra)C(X+12,y+11,8.5,col,letra);
    T(X+(letra?26:8),y+15.5,titulo,`${fD};font-size:12.5px;font-weight:700;fill:${INK}`);
    y+=36;
    ["Prior.","Dir.","Puerto","Origen → destino","Acción"].forEach((h,i)=>T(X+COL[i]+4,y,h,`${fM};font-size:9px;fill:${MUT}`));
    y+=4;mk("path",{d:`M${X},${y}L${X+CW},${y}`},`stroke:${LINEA};stroke-width:1;fill:none`);
    filas.forEach(f=>{
      y+=14;
      f.forEach((c,i)=>{
        const acc=i===4,st=acc?`${fB};font-size:10px;font-weight:600;fill:${c==="Permitir"?OK:NO}`:`${i===0?fM:fB};font-size:10px;fill:${INK}`;
        T(X+COL[i]+4,y,c,st);
      });
    });
    y+=6;mk("path",{d:`M${X},${y}L${X+CW},${y}`},`stroke:${LINEA};stroke-width:1;fill:none`);
    y=P(X+4,y+14,CW-8,nota,`${fB};font-size:10px;fill:${MUT}`,12.5)+8;
  };
  tabla("A","NSG de snet-web · 10.1.1.0/24",[
    ["100","Entrada","443","AzureFrontDoor.Backend → snet-web","Permitir"],
    ["110","Entrada","65200-65535","GatewayManager → snet-web","Permitir"],
    ["4000","Entrada","cualquiera","Internet → cualquiera","Denegar"]],
    "Solo entra el HTTPS que viene de Front Door (etiqueta de servicio). La 110 la exige el App Gateway v2 (AZ-104). La 4000 es explícita: la 65500 ya lo negaba.",RED);
  tabla("B","NSG de snet-app · 10.1.2.0/24",[
    ["100","Entrada","443","10.1.1.0/24 (snet-web) → snet-app","Permitir"],
    ["110","Entrada","3389 RDP","192.168.0.0/16 (oficina, VPN) → snet-app","Permitir"],
    ["4000","Entrada","cualquiera","VirtualNetwork → cualquiera","Denegar"],
    ["100","Salida","443","snet-app → AzureKeyVault","Permitir"],
    ["4000","Salida","cualquiera","cualquiera → Internet","Denegar"]],
    "Sin la 4000 de entrada, la 65000 dejaría entrar a toda la VNet, a la Red 1 por peering y a la oficina. Las sondas del Load Balancer entran por la 65001. De salida: solo Key Vault; nada más a Internet.",RED);
  tabla("C","NSG de snet-datos · endpoint privado 10.1.3.4",[
    ["100","Entrada","1433, 443","10.1.2.0/24 (snet-app) → 10.1.3.4","Permitir"],
    ["110","Entrada","1433","192.168.0.0/16 (oficina, VPN) → 10.1.3.4","Permitir"],
    ["4000","Entrada","cualquiera","VirtualNetwork → cualquiera","Denegar"]],
    "SQL (1433) y Storage (443) solo para la capa app y la oficina, que llega por la VPN a la IP privada (con service endpoint no podría). Para que el NSG filtre al endpoint privado se activan las directivas de red de la subred (AZ-104).",RED);
  tabla(null,"Predeterminadas · en todo NSG · no se borran",[
    ["65000","Entrada","cualquiera","VirtualNetwork → VirtualNetwork","Permitir"],
    ["65001","Entrada","cualquiera","AzureLoadBalancer → cualquiera","Permitir"],
    ["65500","Entrada","cualquiera","cualquiera → cualquiera","Denegar"],
    ["65000","Salida","cualquiera","VirtualNetwork → VirtualNetwork","Permitir"],
    ["65001","Salida","cualquiera","cualquiera → Internet","Permitir"],
    ["65500","Salida","cualquiera","cualquiera → cualquiera","Denegar"]],
    "Se les gana con un número menor. VirtualNetwork = la VNet + las unidas por peering + la oficina conectada por VPN o ExpressRoute.",MUT);
  // Cómo se evalúa
  R(X,y,CW,22,`fill:${RED};opacity:.12`,5);
  T(X+8,y+15.5,"Cómo se evalúa un NSG",`${fD};font-size:12.5px;font-weight:700;fill:${INK}`);
  y+=36;
  [["Número menor = va primero.","Las tuyas, de 100 a 4096; las predeterminadas, 65000 y más."],
   ["La primera regla que coincide decide.","Las de abajo ya no se miran."],
   ["Con estado.","Si la entrada se permite, la respuesta sale sola (no pide regla de salida)."],
   ["Subred o NIC, nunca la VNet.","Si hay dos, los dos deben permitir. No va en la GatewaySubnet."],
   ["Capa 3–4: IP, puerto, protocolo.","Filtrar URL o FQDN es de Azure Firewall; ataques web, del WAF."]].forEach(([a,b],i)=>{
    C(X+9,y-4,7.5,RED,String(i+1));
    const t=T(X+24,y,a,`${fB};font-size:10.5px;font-weight:600;fill:${INK}`);
    y=P(X+24+t.getComputedTextLength()+5,y,CW-34-t.getComputedTextLength(),b,`${fB};font-size:10.5px;fill:${MUT}`,12.5)+3;
  });

  // ── Abajo: ámbitos, orden de los controles y trampas ──
  const Y0=DY+860+48,BW=W-2*DX,GAP=22,W1=560,W2=560,W3=BW-W1-W2-2*GAP;
  const caja=(x,w,titulo,sub)=>{
    T(x,Y0,sub,`${fM};font-size:10.5px;letter-spacing:.06em;fill:${GOB}`);
    T(x,Y0+20,titulo,`${fD};font-size:16px;font-weight:800;fill:${INK}`);
    return Y0+38;
  };
  // 1. Ámbitos
  {let x=DX,yy=caja(x,W1,"Qué se asigna en cada ámbito","ÁMBITOS 1 A 4 (MARCADOS EN EL MAPA)");
    const CX=[0,200,290,380,470],H1=["Ámbito","Azure Policy","RBAC","Bloqueo","Etiquetas"];
    R(x,yy,W1,22,`fill:${GOB};opacity:.12`,5);
    H1.forEach((h,i)=>T(x+CX[i]+8,yy+15.5,h,`${fD};font-size:12px;font-weight:700;fill:${INK}`));
    yy+=22;
    const F=[["1","Grupo de administración",["✓","✓","✗","✗"]],["2","Suscripción",["✓","✓","✓","✓"]],["3","Grupo de recursos",["✓","✓","✓","✓"]],["4","Recurso",["—¹","✓","✓","✓"]]];
    F.forEach(([n,nom,vals])=>{
      yy+=22;C(x+16,yy-4,8,GOB,n);T(x+30,yy,nom,`${fB};font-size:11.5px;fill:${INK}`);
      vals.forEach((c,i)=>T(x+CX[i+1]+30,yy,c,`${fB};font-size:13px;font-weight:700;fill:${c==="✓"?OK:c==="✗"?NO:MUT};text-anchor:middle`));
      mk("path",{d:`M${x},${yy+7}L${x+W1},${yy+7}`},`stroke:${LINEA};stroke-width:1;fill:none`);
    });
    yy+=24;T(x+8,yy,"¿Se hereda hacia abajo?",`${fB};font-size:11.5px;font-weight:600;fill:${INK}`);
    [["Sí ↓",OK],["Sí ↓ (se suman)",OK],["Sí ↓",OK],["No",NO]].forEach(([c,k],i)=>T(x+CX[i+1]+30,yy,c,`${fB};font-size:11px;font-weight:700;fill:${k};text-anchor:middle`));
    yy+=22;
    yy=P(x,yy,W1,"¹ Policy se asigna en ①, ② o ③ y baja a todo lo de adentro; a un recurso puntual se lo deja afuera con una exclusión. En el mapa: Policy en ①, presupuesto en ②, y RBAC, bloqueo y etiquetas en ③ (rg-web). El bloqueo no existe en el grupo de administración.",`${fB};font-size:10.5px;fill:${MUT}`,13);
  }
  // 2. Orden de los controles
  {let x=DX+W1+GAP,yy=caja(x,W2,"Cuatro preguntas, en este orden","AL CREAR O CAMBIAR ALGO");
    [["Entra ID","¿Quién eres?","Autenticación: contraseña, MFA y acceso condicional."],
     ["RBAC","¿Puedes hacerlo?","Un rol (Lector, Colaborador, Propietario) en un ámbito."],
     ["Azure Policy","¿Está permitido así?","Deny bloquea · Audit solo marca · Modify corrige."],
     ["Bloqueo","¿Se puede borrar o cambiar?","CanNotDelete impide borrar; ReadOnly, también modificar."]].forEach(([a,b,c],i)=>{
      R(x,yy,W2,30,`fill:#ffffff;stroke:${LINEA};stroke-width:1`,5);R(x,yy,4,30,`fill:${i?GOB:v("--a0")}`,0);
      C(x+20,yy+15,9,i?GOB:v("--a0"),String(i+1));
      const t=T(x+36,yy+19.5,a,`${fD};font-size:12.5px;font-weight:700;fill:${INK}`);
      const u=T(x+44+t.getComputedTextLength(),yy+19.5,b,`${fB};font-size:11.5px;font-weight:600;fill:${GOB}`);
      T(x+52+t.getComputedTextLength()+u.getComputedTextLength(),yy+19.5,c,`${fB};font-size:10.5px;fill:${MUT}`);
      yy+=35;
    });
    yy+=10;
    yy=P(x,yy,W2,"Ejemplo: Ana es Propietaria de la suscripción Producción y crea una VM en East US. Entra ID ✓ · RBAC ✓ · Policy ✗ (ubicaciones permitidas: Brazil South y South Central US) → no se crea. Policy y el bloqueo le ganan incluso al Propietario.",`${fB};font-size:11px;fill:${INK}`,14);
  }
  // 3. Trampas
  {let x=DX+W1+W2+2*GAP,yy=caja(x,W3,"Trampas del examen","LO QUE MÁS SE CONFUNDE")+8;
    ["Policy no mira quién eres, sino qué se crea. Quién puede crear es RBAC; si puedes entrar, el acceso condicional.",
     "Roles de Entra ID (Administrador global, de usuarios) ≠ roles de Azure RBAC (Propietario, Colaborador, Lector).",
     "Las etiquetas no se heredan del grupo de recursos: Policy puede exigirlas o copiarlas (Modify).",
     "Azure Blueprints se retira (julio 2026): hoy, Policy + plantillas ARM o Bicep.",
     "El NSG se asocia a una subred o a una NIC, no a la VNet. VirtualNetwork incluye la oficina por VPN."].forEach(b=>{
      C(x+5,yy-4,3,GOB,"");
      yy=P(x+14,yy,W3-14,b,`${fB};font-size:11px;fill:${INK}`,14)+5;
    });
  }
  const ta=document.getElementById("svgout");
  if(ta){const ser=new XMLSerializer().serializeToString(s);ta.value=ser;ta.textContent=ser}
};
