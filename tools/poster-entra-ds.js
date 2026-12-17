// Póster "Entra Connect vs. Entra Domain Services": el MISMO póster de la arquitectura (se carga después de
// poster-arquitectura.js y antes de drawio-svg.js) con la identidad en modo Entra DS y su recorrido encendido.
// Marca en rojo lo que se retira (AD DS local y Entra Connect), dibuja la flecha VMs ↔ Entra DS (LDAP · Kerberos · GPO),
// numera los pasos y abajo compara cómo se comunica cada uno.
// La hoja crece en proporción A2 (1698×1200) y el mapa queda centrado, del mismo tamaño.
ident="eds";flujo="identidad";
ID_FLUJO.eds.ids=ID_FLUJO.eds.ids.filter(i=>!["connect","e_con_entra","adds","e_ad_con"].includes(i));
const posterBaseEds=poster;
poster=function(){
  posterBaseEds();
  const NS="http://www.w3.org/2000/svg",s=document.querySelector("body>svg");
  const W0=1372,H0=970,W=1698,H=1200,DXN=(W-1240)/2,DY=72,SX=DXN-66;
  const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim();
  const fD='font-family:Archivo,"Segoe UI",sans-serif',fB='font-family:"IBM Plex Sans","Segoe UI",sans-serif',fM='font-family:"IBM Plex Mono",Consolas,monospace';
  const INK=v("--ink"),MUT=v("--muted"),AZ=v("--a0"),NO="#d92b2b",OK="#1f8a4c",LINEA="#d5d9e0";
  const mk=(tag,at,st,txt,padre)=>{const e=document.createElementNS(NS,tag);Object.entries(at).forEach(([a,b])=>e.setAttribute(a,b));if(st)e.setAttribute("style",st);if(txt!=null)e.textContent=txt;(padre||s).appendChild(e);return e};
  const T=(x,y,txt,st,p)=>mk("text",{x,y},st,txt,p);
  const R=(x,y,w,h,st,rx=0,p)=>mk("rect",{x,y,width:w,height:h,rx},st,null,p);
  const C=(x,y,r,col,txt,p)=>{mk("circle",{cx:x,cy:y,r},`fill:${col};stroke:#ffffff;stroke-width:1.5`,null,p);if(txt)T(x,y+r*.42,txt,`${fD};font-size:${r*1.15}px;font-weight:800;fill:#ffffff;text-anchor:middle`,p)};
  const P=(x,y,max,txt,st,lh=13)=>{let lin="",t=T(x,y,"",st);
    txt.split(" ").forEach(p=>{const pr=lin?lin+" "+p:p;t.textContent=pr;
      if(t.getComputedTextLength()>max&&lin){t.textContent=lin;y+=lh;t=T(x,y,p,st);lin=p}else lin=pr});
    return y+lh};
  // Hoja más grande: el mapa se centra; títulos y leyenda se corren
  s.setAttribute("viewBox",`0 0 ${W} ${H}`);s.setAttribute("width",W);s.setAttribute("height",H);
  for(const e of [...s.children]){
    const tag=e.tagName.toLowerCase();
    if(tag==="g"){e.setAttribute("transform",`translate(${DXN},${DY})`);continue}
    if(tag==="rect"&&+e.getAttribute("width")===W0){e.setAttribute("width",W);e.setAttribute("height",H);continue}
    if(tag!=="text"&&tag!=="rect")continue;
    e.setAttribute("x",+e.getAttribute("x")+(+e.getAttribute("y")<40&&+e.getAttribute("x")>W0/2?W-W0:SX));
  }
  [...s.querySelectorAll(":scope>text")].forEach(t=>{
    if(t.textContent.startsWith("AZ-900 · MICROSOFT"))t.textContent="AZ-900 · MICROSOFT AZURE FUNDAMENTALS · IDENTIDAD SOBRE LA ARQUITECTURA";
    if(t.textContent.startsWith("Arquitectura de referencia"))t.textContent="Todo en la nube con GPO y LDAP: Entra Connect vs. Entra Domain Services";
  });
  // ── Sobre el mapa ──
  const g=s.querySelector(":scope>g");
  // Lo que se retira: AD DS local y Entra Connect
  [["connect",24,228],["adds",24,296]].forEach(([id,x,y])=>{
    R(x+128,y+14,64,18,`fill:#ffffff;stroke:${NO};stroke-width:1.4`,9,g);
    T(x+160,y+27,"✗ se retira",`${fB};font-size:10px;font-weight:700;fill:${NO};text-anchor:middle`,g);
  });
  ["M24,251L222,251","M24,319L222,319"].forEach(d=>mk("path",{d},`stroke:${NO};stroke-width:2;fill:none;opacity:.7`,null,g));
  // VMs de la app ↔ Entra DS
  const e=POR_ID.eds,x0=e.x+e.w,y0=e.y+e.h/2;
  mk("path",{d:`M${x0},${y0}L421,${y0}L421,466L604,466L604,500`},`stroke:${AZ};stroke-width:2;fill:none;stroke-dasharray:5 3`,null,g);
  mk("path",{d:`M598,492L604,501L610,492`},`stroke:${AZ};stroke-width:2;fill:none`,null,g);
  T(612,462,"LDAP · Kerberos · GPO (las VMs se unen al dominio)",`${fB};font-size:10px;font-weight:600;fill:${AZ};paint-order:stroke;stroke:#ffffff;stroke-width:3`,g);
  // Pasos numerados
  const ROJO="#d92b2b";
  [[22,38],[330,300],[e.x,e.y],[564,502]].forEach(([x,y],i)=>C(x,y,10,ROJO,String(i+1),g));
  // ── Abajo: cómo se comunica cada uno ──
  const Y0=DY+860+48,X0=DXN,BW=1240;
  T(X0,Y0,"CÓMO SE COMUNICA CADA UNO",`${fM};font-size:10.5px;letter-spacing:.06em;fill:${AZ}`);
  T(X0,Y0+20,"Entra Connect copia cuentas hacia la nube · Entra DS baja las cuentas a un dominio clásico en tu VNet",`${fD};font-size:16px;font-weight:800;fill:${INK}`);
  // Dos cadenas
  const caja=(x,y,w,t1,t2,col,tachada)=>{
    R(x,y,w,40,`fill:#ffffff;stroke:${LINEA};stroke-width:1`,5);R(x,y,4,40,`fill:${col}`);
    T(x+12,y+17,t1,`${fD};font-size:12.5px;font-weight:700;fill:${tachada?MUT:INK}`);
    T(x+12,y+32,t2,`${fM};font-size:9.5px;fill:${MUT}`);
    if(tachada){mk("path",{d:`M${x+8},${y+13}L${x+w-8},${y+13}`},`stroke:${NO};stroke-width:1.6;fill:none`)}
  };
  const flecha=(x1,x2,y,lab,col)=>{
    mk("path",{d:`M${x1},${y}L${x2-2},${y}`},`stroke:${col};stroke-width:2;fill:none`);
    mk("path",{d:`M${x2-8},${y-5}L${x2-1},${y}L${x2-8},${y+5}`},`stroke:${col};stroke-width:2;fill:none`);
    T((x1+x2)/2,y-6,lab,`${fB};font-size:9.5px;font-weight:600;fill:${col};text-anchor:middle`);
  };
  let y=Y0+42;const BXW=140,GAPF=130;
  [["HÍBRIDA · ENTRA CONNECT","Necesita servidores en la oficina: no sirve si retiras todo lo local.",NO,[
     ["AD DS local","oficina · Kerberos · LDAP",true],["Entra ID","nube · OAuth · SAML",false],["Apps web y SaaS","SSO",false]],
     ["Entra Connect sincroniza","inicio de sesión"]],
   ["SOLO NUBE · ENTRA DOMAIN SERVICES","Nada local; Microsoft administra los controladores de dominio.",OK,[
     ["Entra ID","nube · las cuentas",false],["Entra DS","subred de la VNet · PaaS",false],["VMs de la app","unidas al dominio",false]],
     ["sincroniza 1 vía","LDAP · Kerberos · GPO"]]].forEach(([tit,nota,col,cajas,labs])=>{
    T(X0,y+2,tit,`${fM};font-size:10px;letter-spacing:.05em;font-weight:600;fill:${col}`);
    let x=X0;y+=10;
    cajas.forEach(([a,b,tach],i)=>{
      caja(x,y,BXW,a,b,i===0&&tit.startsWith("HÍB")?NO:AZ,tach);
      if(i<cajas.length-1)flecha(x+BXW+4,x+BXW+GAPF-4,y+20,labs[i],i===1&&tit.startsWith("HÍB")?MUT:AZ);
      x+=BXW+GAPF;
    });
    T(X0,y+58,nota,`${fB};font-size:11px;font-weight:600;fill:${col}`);
    y+=80;
  });
  // Tabla comparativa
  const TX=X0+3*BXW+2*GAPF+40,TW=X0+BW-TX,CX=[0,130,TW/2+60];
  let ty=Y0+42;
  R(TX,ty-14,TW,22,`fill:${AZ};opacity:.12`,5);
  ["","Entra Connect","Entra Domain Services"].forEach((h,i)=>T(TX+CX[i]+8,ty+1.5,h,`${fD};font-size:12px;font-weight:700;fill:${INK}`));
  ty+=10;
  [["Qué es","herramienta de sincronización","dominio AD administrado"],
   ["Dónde vive","servidor de la oficina","su subred en la VNet de Azure"],
   ["Dirección","AD local → Entra ID (sube)","Entra ID → Entra DS (baja, 1 vía)"],
   ["Da a la app","nada: solo copia cuentas","LDAP · Kerberos · NTLM · GPO"],
   ["¿Algo local?","sí ✗","no ✓"],
   ["Quién lo administra","tú","Microsoft (sin parches)"],
   ["Dominio","el actual","uno nuevo (nombre único)"]].forEach(([a,b,c])=>{
    ty+=19;
    T(TX+CX[0]+8,ty,a,`${fB};font-size:10.5px;font-weight:600;fill:${INK}`);
    T(TX+CX[1]+8,ty,b,`${fB};font-size:10.5px;fill:${/✗/.test(b)?NO:INK}`);
    T(TX+CX[2]+8,ty,c,`${fB};font-size:10.5px;fill:${/✓/.test(c)?OK:INK}`);
    mk("path",{d:`M${TX},${ty+6}L${TX+TW},${ty+6}`},`stroke:${LINEA};stroke-width:1;fill:none`);
  });
  P(TX,ty+24,TW,"Entra ID por sí solo no habla LDAP ni aplica GPO: Entra DS le da a las VMs un dominio clásico con esas mismas cuentas. Si piden conservar el dominio ACTUAL, la respuesta es un DC en una VM.",`${fB};font-size:10.5px;fill:${MUT}`,13);
  const ta=document.getElementById("svgout");
  if(ta){const ser=new XMLSerializer().serializeToString(s);ta.value=ser;ta.textContent=ser}
};
