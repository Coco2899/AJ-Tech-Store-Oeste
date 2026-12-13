// ===== PANEL DEL ADMINISTRADOR =====
// Agrega o elimina del catálogo los productos sugeridos, sube su imagen y elige su oferta.
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("panelAdmin")) return;
  if (!esAdmin()) { location.replace("acceso.html?next=admin.html"); return; }
  pintarAdmin();
});

function pintarAdmin() {
  const st = estadoAdmin(), imgs = imagenesAdmin();
  const enCatalogo = SUGERIDOS.filter(s => st[s.id] && st[s.id].incluido).length;
  const secciones = Object.keys(categorias).map(k => {
    const items = SUGERIDOS.filter(s => s.c === k);
    if (!items.length) return "";
    return `<section class="adm-cat"><h2>${categorias[k][1]} ${categorias[k][0]}</h2>${items.map(s => tarjetaAdmin(s, st[s.id] || {}, imgs[s.id])).join("")}</section>`;
  }).join("");
  document.getElementById("panelAdmin").innerHTML = `
    <h1>Panel del administrador</h1>
    <div class="adm-resumen">
      <div><b>${SUGERIDOS.length}</b><span>productos sugeridos</span></div>
      <div><b>${enCatalogo}</b><span>en el catálogo</span></div>
      <div><b>${SUGERIDOS.length - enCatalogo}</b><span>pendientes</span></div>
      <a class="boton" href="productos.html">Ver catálogo</a>
    </div>
    <p class="adm-ayuda"><b>Cómo funciona:</b> 1) revisa la imagen de cada producto (puedes cambiarla con <i>Subir imagen</i>), 2) elige una oferta si quieres, 3) presiona <i>Agregar al catálogo</i>. Mientras no lo agregues, el producto no aparece en la tienda. Con <i>Eliminar del catálogo</i> desaparece de nuevo.</p>
    ${secciones}`;
}

let editandoId = null;   // producto que se está editando en este momento

function tarjetaAdmin(sg, e, img) {
  const s = datosSugerido(sg);
  img = img || "imágenes/producto" + s.id + ".jpg";   // la subida por el administrador o la incluida en la carpeta
  const incl = !!e.incluido, o = e.o || 0;
  const chips = [0].concat(DESCUENTOS_ADMIN).map(v => `
      <label class="chip-oferta${v === o ? " sel" : ""}"><input type="radio" name="of${s.id}" value="${v}" ${v === o ? "checked" : ""} onchange="adminOferta(${s.id}, ${v})">${v ? "-" + v + "%" : "Sin descuento"}</label>`).join("");
  const pf = o ? s.p * (1 - o / 100) : s.p;
  const editando = editandoId === s.id;
  const specs = s.esp.split("|").map(x => `<li>${x.trim()}</li>`).join("");
  const vista = `
      <h3>${s.n} <span class="adm-estado ${incl ? "ok" : ""}">${incl ? "✔ En el catálogo" : "Pendiente"}</span>${s.editado ? ` <span class="adm-estado edit">Editado</span>` : ""}</h3>
      <p>${s.d}</p>
      <ul class="adm-specs">${specs}</ul>
      <p class="adm-precio">Precio: ${o ? `<s>${dinero(s.p)}</s> ` : ""}<b>${dinero(pf)}</b>${o ? ` <span class="desc-fac">(-${o}%)</span>` : ""}</p>
      <div class="adm-ofertas"><span>Oferta:</span>${chips}</div>
      <div class="adm-acciones">
        <button class="boton sec" onclick="adminEditar(${s.id})">✏️ Editar producto</button>
        <label class="boton sec">📷 Cambiar imagen<input type="file" accept="image/*" hidden onchange="adminSubir(${s.id}, this)"></label>
        ${incl
          ? `<button class="boton rojo" onclick="adminQuitar(${s.id})">Eliminar del catálogo</button>`
          : `<button class="boton verde" onclick="adminAgregar(${s.id})">Agregar al catálogo</button>`}
      </div>
      <p class="adm-aviso" id="aviso${s.id}">${incl ? "" : "Revisa la imagen y la oferta; luego presiona «Agregar al catálogo»."}</p>`;
  const formulario = `
      <h3>Editar producto${sg.n === s.n ? "" : ` <span class="adm-estado">Original: ${sg.n}</span>`}</h3>
      <form class="adm-form" onsubmit="adminGuardarEdicion(event, ${s.id})">
        <label for="edNom${s.id}">Nombre del producto</label>
        <input id="edNom${s.id}" value="${s.n}" maxlength="80" required>
        <label for="edPre${s.id}">Precio (B/.)</label>
        <input id="edPre${s.id}" type="number" min="0.01" max="99999" step="0.01" value="${s.p}" required>
        <label for="edEsp${s.id}">Especificaciones <small>(una por línea)</small></label>
        <textarea id="edEsp${s.id}" rows="${Math.max(5, s.esp.split("|").length + 1)}" required>${s.esp.split("|").map(x => x.trim()).join("\n")}</textarea>
        <p class="adm-aviso error" id="aviso${s.id}"></p>
        <div class="adm-acciones">
          <button class="boton verde">💾 Guardar cambios</button>
          <button type="button" class="boton sec" onclick="adminCancelarEdicion()">Cancelar</button>
          ${s.editado ? `<button type="button" class="boton rojo" onclick="adminRestaurar(${s.id})">Restaurar original</button>` : ""}
        </div>
      </form>`;
  return `<article class="adm-card${incl ? " incluido" : ""}${editando ? " editando" : ""}" id="adm${s.id}">
    <div class="adm-foto">
      <img src="${img}" alt="${s.n}" onclick="adminAmpliar(${s.id})" title="Clic para ampliar">
    </div>
    <div class="adm-info">${editando ? formulario : vista}</div></article>`;
}

// ----- Editar nombre, especificaciones y precio -----
function adminEditar(id) { editandoId = id; pintarAdmin(); document.getElementById("edNom" + id).focus(); }
function adminCancelarEdicion() { editandoId = null; pintarAdmin(); }
function adminGuardarEdicion(ev, id) {
  ev.preventDefault();
  const nom = document.getElementById("edNom" + id).value.trim().replace(/\s+/g, " ");
  const pre = Math.round(parseFloat(document.getElementById("edPre" + id).value) * 100) / 100;
  const lineas = document.getElementById("edEsp" + id).value.split("\n").map(x => x.replace(/\|/g, "/").trim()).filter(Boolean);
  const malo = /[<>"]/;
  if (nom.length < 3) return avisoAdmin(id, "El nombre debe tener al menos 3 caracteres.", true);
  if (!(pre > 0) || pre > 99999) return avisoAdmin(id, "Escribe un precio válido (mayor que 0).", true);
  if (!lineas.length) return avisoAdmin(id, "Escribe al menos una especificación.", true);
  if (malo.test(nom) || lineas.some(l => malo.test(l))) return avisoAdmin(id, "No uses los caracteres < > \" en el texto.", true);
  const sg = SUGERIDOS.find(x => x.id === id), esp = lineas.join(" | ");
  const ed = {};
  if (nom !== sg.n) ed.n = nom;
  if (pre !== sg.p) ed.p = pre;
  if (esp !== sg.esp) ed.esp = esp;
  const st = estadoAdmin(); st[id] = Object.assign({ incluido: false, o: 0 }, st[id], { edit: ed });
  guardarEstadoAdmin(st); editandoId = null; actualizarContador(); pintarAdmin();
  avisoAdmin(id, "✔ Cambios guardados." + (st[id].incluido ? " Ya se ven en el catálogo." : ""));
}
function adminRestaurar(id) {
  if (!confirm("¿Restaurar el nombre, el precio y las especificaciones originales?")) return;
  const st = estadoAdmin(); st[id] = Object.assign({ incluido: false, o: 0 }, st[id], { edit: {} });
  guardarEstadoAdmin(st); editandoId = null; actualizarContador(); pintarAdmin();
  avisoAdmin(id, "Se restauraron los datos originales.");
}

function avisoAdmin(id, txt, error) {
  const el = document.getElementById("aviso" + id);
  if (el) { el.textContent = txt; el.className = "adm-aviso" + (error ? " error" : " ok"); }
}

// Redimensiona la foto: recorta los márgenes blancos y la centra en un cuadro blanco de 640 px (igual que las demás)
function procesarImagen(archivo) {
  return new Promise((ok, fallo) => {
    const url = URL.createObjectURL(archivo), im = new Image();
    im.onerror = () => { URL.revokeObjectURL(url); fallo(new Error("No se pudo leer la imagen.")); };
    im.onload = () => {
      URL.revokeObjectURL(url);
      const m = Math.min(1, 900 / Math.max(im.width, im.height));
      const w = Math.max(1, Math.round(im.width * m)), h = Math.max(1, Math.round(im.height * m));
      const c1 = document.createElement("canvas"); c1.width = w; c1.height = h;
      const x1 = c1.getContext("2d"); x1.fillStyle = "#fff"; x1.fillRect(0, 0, w, h); x1.drawImage(im, 0, 0, w, h);
      const d = x1.getImageData(0, 0, w, h).data;
      let x0 = w, y0 = h, xf = -1, yf = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (d[i] < 238 || d[i + 1] < 238 || d[i + 2] < 238) { if (x < x0) x0 = x; if (x > xf) xf = x; if (y < y0) y0 = y; if (y > yf) yf = y; }
      }
      if (xf < 0) { x0 = 0; y0 = 0; xf = w - 1; yf = h - 1; }
      const cw = xf - x0 + 1, ch = yf - y0 + 1, S = 640, area = S * 0.82, r = Math.min(area / cw, area / ch);
      const c2 = document.createElement("canvas"); c2.width = S; c2.height = S;
      const x2 = c2.getContext("2d"); x2.fillStyle = "#fff"; x2.fillRect(0, 0, S, S);
      x2.imageSmoothingQuality = "high";
      x2.drawImage(c1, x0, y0, cw, ch, (S - cw * r) / 2, (S - ch * r) / 2, cw * r, ch * r);
      ok(c2.toDataURL("image/jpeg", 0.9));
    };
    im.src = url;
  });
}

async function adminSubir(id, input) {
  const f = input.files && input.files[0];
  if (!f) return;
  if (!f.type.startsWith("image/")) { avisoAdmin(id, "El archivo debe ser una imagen (JPG, PNG, WEBP).", true); return; }
  try {
    const data = await procesarImagen(f);
    if (!guardarImagenAdmin(id, data)) { avisoAdmin(id, "No hay espacio para guardar la imagen. Usa una más pequeña.", true); return; }
    pintarAdmin();
    avisoAdmin(id, "Imagen cargada." + (estadoAdmin()[id] && estadoAdmin()[id].incluido ? " Ya se ve en el catálogo." : " Ya puedes agregar el producto al catálogo."));
    aplicarCatalogoAdmin();
  } catch (e) { avisoAdmin(id, e.message, true); }
}
function adminOferta(id, o) {
  const st = estadoAdmin(); st[id] = Object.assign({ incluido: false }, st[id], { o: o });
  guardarEstadoAdmin(st); pintarAdmin();
  avisoAdmin(id, o ? "Oferta del " + o + "% seleccionada." + (st[id].incluido ? " Ya se ve en el catálogo." : "") : "Sin descuento.");
}
function adminAgregar(id) {
  const st = estadoAdmin(); st[id] = Object.assign({ o: 0 }, st[id], { incluido: true });
  guardarEstadoAdmin(st); pintarAdmin();
  avisoAdmin(id, "✔ Producto agregado al catálogo.");
}
function adminQuitar(id) {
  const s = datosSugerido(SUGERIDOS.find(x => x.id === id));
  if (!confirm("¿Eliminar \"" + s.n + "\" del catálogo? Dejará de verse en la tienda.")) return;
  const st = estadoAdmin(); st[id] = Object.assign({ o: 0 }, st[id], { incluido: false });
  guardarEstadoAdmin(st); actualizarContador(); pintarAdmin();
  avisoAdmin(id, "Producto eliminado del catálogo. Puedes agregarlo de nuevo cuando quieras.");
}
function adminAmpliar(id) {
  const z = document.createElement("div");
  z.className = "adm-zoom"; z.onclick = () => z.remove();
  z.innerHTML = `<img src="${imagenesAdmin()[id] || "imágenes/producto" + id + ".jpg"}" alt="Vista ampliada"><button aria-label="Cerrar">✕</button>`;
  document.body.appendChild(z);
}
