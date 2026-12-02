// BORRADOR: póster de la arquitectura de Storage con el estilo del póster de la arquitectura
// (se carga después de poster-storage.js y antes de drawio-svg.js). Las piezas no se mueven:
// cajas blancas con borde gris y franja de color a la izquierda, título oscuro, subtítulo mono gris,
// marcos grises punteados con título mono (las regiones y zonas conservan su color).
const posterStorageBase=poster;
poster=function(){
  const st=document.createElement("style");
  st.textContent=`
    .el.caja>rect.caja{fill:var(--surface);stroke:var(--line);stroke-width:1.2}
    .el.caja text.t{fill:var(--ink);font-family:var(--f-body);font-weight:600;font-size:12.5px}
    .el text.s{font-family:var(--f-mono);font-size:10px;fill:var(--muted)}
    .el.marco>rect.caja{fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 4}
    .el.marco text.t{fill:var(--ink);font-family:var(--f-body);font-weight:600;font-size:14px}
    .el text.q{display:none}`;
  document.head.appendChild(st);
  // Franja de color a la izquierda de cada caja (como los nodos de la arquitectura)
  svg.querySelectorAll(".el.caja").forEach(g=>{
    const r=g.querySelector("rect.caja"),c=getComputedStyle(g).getPropertyValue("--c").trim();
    const f=document.createElementNS("http://www.w3.org/2000/svg","rect");
    ["x","y","height"].forEach(a=>f.setAttribute(a,r.getAttribute(a)));f.setAttribute("width",5);f.setAttribute("rx",2);
    f.setAttribute("style",`fill:${c}`);r.after(f);
  });
  // La etiqueta AZ-104 del scale set queda tachada por el borde de la VM 3: va arriba a la derecha
  const tag=svg.querySelector('[data-id="vmss"] text.tag');if(tag)tag.setAttribute("y",POR_ID.vmss.y+18);
  posterStorageBase();
};
