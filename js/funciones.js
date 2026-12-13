// ===== DATOS =====
// c = categoría, p = precio en balboas, o = % de oferta (0 = sin oferta), d = descripción
const categorias = {
  computacion: ["Computación", "💻"], moviles: ["Móviles", "📱"], audio: ["Audio", "🎧"],
  perifericos: ["Periféricos", "⌨️"], componentes: ["Componentes", "🧩"]
};
const productos = [
  {id:1,n:"Laptop Lenovo IdeaPad 3",c:"computacion",p:580,o:10,d:"Portátil para estudio y trabajo"},
  {id:2,n:"Laptop HP 15",c:"computacion",p:620,o:0,d:"Laptop moderna para uso académico"},
  {id:3,n:"Laptop Dell Inspiron 15",c:"computacion",p:680,o:0,d:"Rendimiento para multitarea"},
  {id:4,n:"Laptop ASUS VivoBook",c:"computacion",p:560,o:0,d:"Ligera y con pantalla Full HD"},
  {id:5,n:"MacBook Air M1",c:"computacion",p:750,o:0,d:"Portátil delgada y silenciosa"},
  {id:6,n:"PC de Escritorio Core i5",c:"computacion",p:520,o:0,d:"Computadora para oficina y hogar"},
  {id:7,n:"All-in-One HP 24\"",c:"computacion",p:850,o:0,d:"Todo en uno con pantalla de 24 pulgadas"},
  {id:8,n:"Mini PC Intel NUC",c:"computacion",p:380,o:0,d:"Equipo compacto de bajo consumo"},
  {id:9,n:"Chromebook Acer",c:"computacion",p:230,o:7,d:"Económica y rápida para clases"},
  {id:10,n:"Tablet Samsung Tab A9",c:"computacion",p:170,o:0,d:"Tablet de 8.7 pulgadas"},
  {id:11,n:"Samsung Galaxy A55",c:"moviles",p:310,o:7,d:"Smartphone con excelente pantalla"},
  {id:12,n:"iPhone 15",c:"moviles",p:650,o:15,d:"Smartphone de alto rendimiento"},
  {id:13,n:"Xiaomi Redmi Note 13",c:"moviles",p:190,o:0,d:"Smartphone económico y funcional"},
  {id:14,n:"Motorola Moto G54",c:"moviles",p:160,o:0,d:"Batería de larga duración"},
  {id:15,n:"Honor X7b",c:"moviles",p:170,o:0,d:"Pantalla grande y buena cámara"},
  {id:16,n:"Funda protectora",c:"moviles",p:8,o:0,d:"Protege tu celular de golpes"},
  {id:17,n:"Cargador rápido 25W",c:"moviles",p:15,o:0,d:"Carga rápida con cable incluido"},
  {id:18,n:"Cable USB-C",c:"moviles",p:6,o:0,d:"Cable resistente de 1 metro"},
  {id:19,n:"Protector de pantalla",c:"moviles",p:5,o:0,d:"Vidrio templado"},
  {id:20,n:"Power bank 10000mAh",c:"moviles",p:20,o:0,d:"Batería externa portátil"},
  {id:21,n:"Audífonos Bluetooth JBL Tune 510BT",c:"audio",p:35,o:0,d:"Audífonos inalámbricos"},
  {id:22,n:"Parlante Bluetooth JBL Flip 6",c:"audio",p:99,o:20,d:"Sonido portátil de alta calidad"},
  {id:23,n:"Micrófono USB Fifine K669B",c:"audio",p:28,o:0,d:"Ideal para clases y grabaciones"},
  {id:24,n:"Audífonos Gamer Redragon Zeus H510",c:"audio",p:55,o:0,d:"Con micrófono integrado"},
  {id:25,n:"Audífonos con cable Sony MDR-ZX110",c:"audio",p:9,o:0,d:"Conexión de 3.5 mm"},
  {id:26,n:"Barra de sonido JBL Cinema SB170",c:"audio",p:99,o:0,d:"Mejora el sonido de tu TV"},
  {id:27,n:"Parlantes 2.1 Logitech Z313",c:"audio",p:45,o:0,d:"Con subwoofer incluido"},
  {id:28,n:"Audífonos in-ear JBL Tune 110",c:"audio",p:15,o:0,d:"Pequeños y cómodos"},
  {id:29,n:"Micrófono de solapa Boya BY-M1",c:"audio",p:15,o:0,d:"Para videos y presentaciones"},
  {id:30,n:"Interfaz de audio Focusrite Scarlett 2i2",c:"audio",p:179,o:0,d:"Para grabar voz e instrumentos"},
  {id:31,n:"Teclado mecánico Redragon Kumara K552 RGB",c:"perifericos",p:45,o:0,d:"Teclado para trabajo y videojuegos"},
  {id:32,n:"Mouse inalámbrico Logitech M170",c:"perifericos",p:15,o:0,d:"Mouse ergonómico y práctico"},
  {id:33,n:"Mouse gamer Redragon Cobra M711 RGB",c:"perifericos",p:30,o:0,d:"Mouse diseñado para gaming"},
  {id:34,n:"Monitor Samsung T350 de 24\"",c:"perifericos",p:140,o:10,d:"Pantalla Full HD de 24 pulgadas"},
  {id:35,n:"Webcam Logitech C920 HD Pro",c:"perifericos",p:65,o:0,d:"Para videollamadas y clases"},
  {id:36,n:"Impresora multifuncional Epson EcoTank L3250",c:"perifericos",p:195,o:0,d:"Imprime, copia y escanea"},
  {id:37,n:"Control inalámbrico Sony DualSense",c:"perifericos",p:69,o:0,d:"Control para videojuegos"},
  {id:38,n:"Mousepad XL Redragon Flick L",c:"perifericos",p:10,o:0,d:"Superficie amplia y antideslizante"},
  {id:39,n:"Hub USB 4 puertos TP-Link UH400",c:"perifericos",p:15,o:0,d:"Amplía tus puertos USB"},
  {id:40,n:"Teclado inalámbrico Logitech K230",c:"perifericos",p:22,o:0,d:"Teclado compacto y práctico"},
  {id:41,n:"Memoria RAM Kingston Fury Beast 8GB DDR4",c:"componentes",p:45,o:0,d:"Mejora la velocidad de tu PC"},
  {id:42,n:"SSD Lexar NS100 512GB",c:"componentes",p:55,o:25,d:"Almacenamiento sólido y rápido"},
  {id:43,n:"Disco duro Seagate Barracuda 1TB",c:"componentes",p:55,o:0,d:"Gran capacidad de almacenamiento"},
  {id:44,n:"Procesador AMD Ryzen 5 3600",c:"componentes",p:95,o:7,d:"Procesador de 6 núcleos"},
  {id:45,n:"Tarjeta de video ASUS Phoenix GTX 1650",c:"componentes",p:160,o:0,d:"Gráficos para juegos y diseño"},
  {id:46,n:"Placa madre MSI B450 Tomahawk Max II",c:"componentes",p:105,o:0,d:"Compatible con Ryzen"},
  {id:47,n:"Fuente de poder EVGA 600 W1",c:"componentes",p:50,o:0,d:"Energía estable para tu PC"},
  {id:48,n:"Gabinete Cooler Master MasterBox MB520",c:"componentes",p:80,o:0,d:"Con ventilación frontal"},
  {id:49,n:"Memoria USB SanDisk Ultra Flair 128GB",c:"componentes",p:15,o:0,d:"Almacenamiento portátil"},
  {id:50,n:"Enfriador para CPU Cooler Master Hyper H212",c:"componentes",p:32,o:0,d:"Mantiene tu procesador fresco"}
];

// Especificaciones de cada producto (id: características separadas por " | ")
const especificaciones = {
  1:"Pantalla 15.6 pulg. Full HD | Procesador Ryzen 5 | 8 GB de RAM | SSD de 256 GB | Windows 11",
  2:"Pantalla 15.6 pulg. HD | Intel Core i5 | 8 GB de RAM | SSD de 512 GB | Windows 11",
  3:"Pantalla 15.6 pulg. Full HD | Intel Core i5 | 16 GB de RAM | SSD de 512 GB | Teclado numérico",
  4:"Pantalla 15.6 pulg. Full HD | Ryzen 5 | 8 GB de RAM | SSD de 512 GB | Peso 1.7 kg",
  5:"Pantalla Retina 13.3 pulg. | Chip Apple M1 | 8 GB de memoria | SSD de 256 GB | Hasta 15 h de batería",
  6:"Intel Core i5 | 8 GB de RAM | SSD de 256 GB | Windows 11 | Puertos USB 3.0 y HDMI",
  7:"Pantalla 24 pulg. Full HD | Intel Core i5 | 8 GB de RAM | SSD de 512 GB | Cámara web integrada",
  8:"Intel Core i3 | 8 GB de RAM | SSD de 256 GB | Tamaño ultracompacto | Wi-Fi y Bluetooth",
  9:"Pantalla 14 pulg. HD | 4 GB de RAM | 64 GB eMMC | ChromeOS | Hasta 10 h de batería",
  10:"Pantalla 8.7 pulg. | 4 GB de RAM | 64 GB de almacenamiento | Cámara de 8 MP | Batería de 5100 mAh",
  11:"Pantalla 6.6 pulg. Super AMOLED 120 Hz | 8 GB de RAM | 128 GB | Cámara de 50 MP | Batería de 5000 mAh",
  12:"Pantalla 6.1 pulg. Super Retina XDR | Chip A16 Bionic | 128 GB | Cámara de 48 MP | Puerto USB-C",
  13:"Pantalla 6.67 pulg. AMOLED 120 Hz | 8 GB de RAM | 128 GB | Cámara de 108 MP | Batería de 5000 mAh",
  14:"Pantalla 6.5 pulg. 120 Hz | Conexión 5G | 8 GB de RAM | 256 GB | Batería de 6000 mAh",
  15:"Pantalla 6.8 pulg. 90 Hz | 8 GB de RAM | 128 GB | Cámara de 108 MP | Batería de 6000 mAh",
  16:"Material TPU flexible | Bordes elevados | Superficie antideslizante | Varios modelos",
  17:"Potencia de 25 W | Carga rápida | Puerto USB-C | Protección contra sobrecalentamiento",
  18:"Longitud de 1 metro | Carga y datos | Cubierta trenzada | Compatible con celulares y tablets",
  19:"Vidrio templado 9H | Resistente a rayones | Instalación fácil | Bordes 2.5D",
  20:"Capacidad de 10000 mAh | 2 salidas USB | Entrada USB-C | Indicador de carga",
  21:"Marca JBL | Bluetooth 5.0 | Autonomía de hasta 40 horas | Micrófono integrado | Diseño plegable",
  22:"Marca JBL | Bluetooth 5.1 | Potencia de 30 W | Autonomía de hasta 12 horas | Resistente al agua y polvo IP67",
  23:"Marca Fifine | Conexión USB plug and play | Patrón cardioide | Control de ganancia | Base de mesa incluida",
  24:"Marca Redragon | Sonido envolvente 7.1 virtual | Micrófono ajustable | Almohadillas acolchadas | Conexión USB con luces RGB",
  25:"Marca Sony | Conector de 3.5 mm | Cable de 1.2 m | Drivers de 30 mm | Diseño plegable",
  26:"Marca JBL | Sistema 2.1 con subwoofer integrado | Potencia de 110 W | Bluetooth y HDMI ARC | Control remoto",
  27:"Marca Logitech | Sistema 2.1 con subwoofer | Potencia de 50 W (25 W RMS) | Entrada de 3.5 mm | Control de volumen",
  28:"Marca JBL | Conector de 3.5 mm | Micrófono y control en el cable | Cable plano antienredos | Livianos",
  29:"Marca Boya | Conector de 3.5 mm | Cable de 6 m | Micrófono omnidireccional | Clip de sujeción para celulares y cámaras",
  30:"Marca Focusrite | 2 entradas combo XLR/TRS | Alimentación fantasma 48 V | Salida para audífonos | Conexión USB",
  31:"Marca Redragon | Switches mecánicos Outemu | Retroiluminación RGB | Formato compacto de 87 teclas | Conexión USB",
  32:"Marca Logitech | Conexión inalámbrica de 2.4 GHz | 1000 DPI | Diseño compacto | Funciona con 1 pila AA",
  33:"Marca Redragon | Hasta 10000 DPI | Iluminación RGB | 7 botones programables | Sensor óptico",
  34:"Marca Samsung | Pantalla 24 pulg. Full HD | Panel IPS | 75 Hz | Entradas HDMI y VGA",
  35:"Marca Logitech | Resolución 1080p | Micrófonos estéreo integrados | Enfoque automático | Conexión USB",
  36:"Marca Epson | Imprime, copia y escanea | Wi-Fi | Sistema de tanque de tinta | Hasta 5760 x 1440 dpi",
  37:"Marca Sony | Conexión Bluetooth y USB-C | Vibración háptica | Compatible con PS5 y PC | Batería recargable",
  38:"Marca Redragon | Tamaño de 90 x 40 cm | Base antideslizante | Superficie suave | Bordes cosidos",
  39:"Marca TP-Link | 4 puertos USB 3.0 | Cable de 60 cm | Plug and play | Diseño compacto",
  40:"Marca Logitech | Conexión inalámbrica de 2.4 GHz | Diseño compacto | Batería de hasta 24 meses | Distribución en español",
  41:"Marca Kingston | Capacidad de 8 GB | DDR4 a 3200 MHz | Formato DIMM para PC | Compatible con Intel y AMD",
  42:"Marca Lexar | Capacidad de 512 GB | Interfaz SATA III | Lectura de hasta 550 MB/s | Formato de 2.5 pulg.",
  43:"Marca Seagate | Capacidad de 1 TB | 7200 RPM | Interfaz SATA III | Formato de 3.5 pulg.",
  44:"Marca AMD | 6 núcleos y 12 hilos | Hasta 4.2 GHz | Socket AM4 | Incluye enfriador Wraith Stealth",
  45:"Marca ASUS | Chip NVIDIA GeForce GTX 1650 | Memoria de 4 GB GDDR6 | Salidas HDMI, DisplayPort y DVI | Conector PCIe x16",
  46:"Marca MSI | Socket AM4 | Formato ATX | 4 ranuras DDR4 | Soporte para SSD M.2",
  47:"Marca EVGA | Potencia de 600 W | Certificación 80 Plus | Ventilador de 120 mm | Conectores SATA y PCIe",
  48:"Marca Cooler Master | Formato ATX Mid Tower | Panel lateral de vidrio templado | 3 ventiladores frontales ARGB | USB 3.0 en el frente",
  49:"Marca SanDisk | Capacidad de 128 GB | USB 3.0 | Lectura de hasta 150 MB/s | Carcasa metálica",
  50:"Marca Cooler Master | Compatible con AM4 e Intel | Ventilador de 120 mm | Heatpipes de cobre | Bajo ruido"
};

// ===== PRODUCTOS SUGERIDOS (solo aparecen en el catálogo cuando el administrador los agrega) =====
const SUGERIDOS = [
  {id:51,n:"Laptop gamer ASUS TUF Gaming F15",c:"computacion",p:899,o:0,d:"Laptop gamer con gráficos dedicados",
   esp:"Marca ASUS | Pantalla de 15.6 pulg. Full HD de 144 Hz | Procesador Intel Core i5 | 16 GB de RAM y SSD de 512 GB | Tarjeta gráfica NVIDIA GeForce dedicada | Teclado retroiluminado"},
  {id:52,n:"Smartphone Samsung Galaxy S26 Ultra",c:"moviles",p:1349,o:0,d:"El móvil más potente de Samsung",
   esp:"Marca Samsung | Pantalla de 6.9 pulg. AMOLED de 120 Hz con modo de privacidad | Procesador Snapdragon 8 Elite Gen 5 | 12 GB de RAM y 256 GB de almacenamiento | Cámara principal de 200 MP con zoom óptico de 5x | Batería de 5000 mAh con carga rápida de 60 W | Resistencia al agua y al polvo IP68 | Incluye S Pen"},
  {id:53,n:"Audífonos inalámbricos Anker Soundcore Life P3",c:"audio",p:45,o:0,d:"Earbuds con cancelación de ruido",
   esp:"Marca Anker Soundcore | Conexión Bluetooth 5.2 | Cancelación activa de ruido | Hasta 35 horas con el estuche de carga | Resistencia al agua IPX5"},
  {id:54,n:"Disco duro externo WD Elements 1TB",c:"perifericos",p:65,o:0,d:"Respaldo portátil para tus archivos",
   esp:"Marca Western Digital | Capacidad de 1 TB | Conexión USB 3.0 | Formato portátil de 2.5 pulg. | Compatible con Windows"},
  {id:55,n:"SSD NVMe Kingston NV2 1TB",c:"componentes",p:95,o:0,d:"Almacenamiento NVMe de alta velocidad",
   esp:"Marca Kingston | Capacidad de 1 TB | Interfaz NVMe PCIe 4.0 | Formato M.2 2280 | Lectura de hasta 3500 MB/s"}
];
const DESCUENTOS_ADMIN = [7, 10, 15, 25];         // los tipos de oferta que puede elegir el administrador
const ADMIN_USUARIO = "admin", ADMIN_CLAVE = "12345678";

// Estado del catálogo del administrador: { "51": { incluido: true, o: 15 }, ... } e imágenes subidas
function estadoAdmin() { try { return JSON.parse(localStorage.getItem("adminCatalogo")) || {}; } catch (e) { return {}; } }
function guardarEstadoAdmin(o) { localStorage.setItem("adminCatalogo", JSON.stringify(o)); aplicarCatalogoAdmin(); }
function imagenesAdmin() { try { return JSON.parse(localStorage.getItem("adminImagenes")) || {}; } catch (e) { return {}; } }
function guardarImagenAdmin(id, dataUrl) {
  const im = imagenesAdmin(); im[id] = dataUrl;
  try { localStorage.setItem("adminImagenes", JSON.stringify(im)); return true; } catch (e) { return false; }
}
// Datos vigentes de un producto sugerido (original o editado por el administrador)
function datosSugerido(sg) {
  const ed = (estadoAdmin()[sg.id] || {}).edit || {};
  return { id: sg.id, c: sg.c, d: sg.d, n: ed.n || sg.n, p: ed.p > 0 ? ed.p : sg.p, esp: ed.esp || sg.esp, editado: !!(ed.n || ed.p || ed.esp) };
}
function aplicarCatalogoAdmin() {
  for (let i = productos.length - 1; i >= 0; i--) if (productos[i].id > 50) productos.splice(i, 1);
  const st = estadoAdmin();
  SUGERIDOS.forEach(sg => {
    const d = datosSugerido(sg);
    especificaciones[sg.id] = d.esp;
    if (st[sg.id] && st[sg.id].incluido) productos.push({ id: sg.id, n: d.n, c: d.c, p: d.p, o: st[sg.id].o || 0, d: sg.d });
  });
}
aplicarCatalogoAdmin();
function srcFoto(p) { return imagenesAdmin()[p.id] || "imágenes/producto" + p.id + ".jpg"; }

// ===== SESIÓN (cliente o administrador) =====
function sesion() { try { return JSON.parse(localStorage.getItem("sesion")); } catch (e) { return null; } }
function esAdmin() { const s = sesion(); return !!s && s.rol === "admin"; }
function cerrarSesion() { localStorage.removeItem("sesion"); location.href = "index.html"; }

// ===== UTILIDADES =====
function precioFinal(p) { return p.o ? p.p * (1 - p.o / 100) : p.p; }
function dinero(n) { return "B/. " + n.toFixed(2); }
function normalizar(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

// ===== LOGOS DE MEDIOS DE PAGO =====
// Si colocas el logo oficial en imágenes/pagos/<id>.svg se usa ese; si no, se muestra una insignia genérica.
const GLIFOS_PAGO = {
  tarjeta: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  banco: '<path d="M3 9.5L12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18"/>',
  efectivo: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>'
};
const MEDIOS_PAGO = [
  { id: "yappy", nombre: "Yappy", glifo: "celular", color: "#0A6CFF", opcion: "Yappy" },
  { id: "nequi", nombre: "Nequi", glifo: "celular", color: "#DA0081", opcion: "Nequi" },
  { id: "visa", nombre: "Visa", glifo: "tarjeta", color: "#1A1F71", opcion: "Tarjeta Visa (crédito o débito)" },
  { id: "mastercard", nombre: "Mastercard", glifo: "tarjeta", color: "#EB001B", opcion: "Tarjeta Mastercard (crédito o débito)" },
  { id: "clave", nombre: "Clave", glifo: "tarjeta", color: "#00875A", opcion: "Tarjeta Clave" },
  { id: "ach", nombre: "ACH", glifo: "banco", color: "#0B6E99", opcion: "Transferencia bancaria (ACH)" },
  { id: "efectivo", nombre: "Efectivo", glifo: "efectivo", color: "#2E9E55", opcion: "Efectivo contra entrega" }
];
function logoPago(id) {
  const m = MEDIOS_PAGO.find(x => x.id === id);
  return `<span class="pago" title="${m.nombre}" style="--c:${m.color}"><img src="imágenes/pagos/${m.id}.svg" alt="${m.nombre}" onerror="this.remove()"><i class="pago-fb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${GLIFOS_PAGO[m.glifo]}</svg><b>${m.nombre}</b></i></span>`;
}
// Fila de logos clicables bajo el selector de método de pago (el selector sigue funcionando igual)
function pintarOpcionesPago() {
  const sel = document.getElementById("metodo");
  if (!sel) return;
  const cont = document.createElement("div");
  cont.id = "opcionesPago";
  cont.innerHTML = MEDIOS_PAGO.map(m => `<button type="button" class="opcion-pago" data-id="${m.id}" style="--c:${m.color}" aria-label="${m.nombre}">${logoPago(m.id)}</button>`).join("");
  sel.insertAdjacentElement("afterend", cont);
  const marcar = () => cont.querySelectorAll(".opcion-pago").forEach(b => {
    const m = MEDIOS_PAGO.find(x => x.id === b.dataset.id);
    b.classList.toggle("elegida", m.opcion === sel.value);
  });
  cont.addEventListener("click", e => {
    const b = e.target.closest(".opcion-pago"); if (!b) return;
    sel.value = MEDIOS_PAGO.find(x => x.id === b.dataset.id).opcion;
    sel.dispatchEvent(new Event("change"));
  });
  sel.addEventListener("change", marcar);
  marcar();
}

// ===== ENCABEZADO Y PIE (se repiten en todas las páginas) =====
function pintarEncabezado() {
  const opciones = Object.keys(categorias).map(k => `<option value="${k}">${categorias[k][0]}</option>`).join("");
  const pagina = location.pathname.split("/").pop() || "index.html";
  const enlaces = [["index.html", "Inicio"], ["productos.html", "Catálogo"], ["index.html#ofertas", "Ofertas"], ["contacto.html", "Contacto"]];
  if (esAdmin()) enlaces.push(["admin.html", "⚙️ Administrador"]);
  const ses = sesion();
  const cuenta = ses
    ? `<span class="cuenta">${ses.rol === "admin" ? "🛡️ Administrador" : "👤 Cliente"}</span><a href="#" class="salir" onclick="cerrarSesion(); return false;">Cerrar sesión</a>`
    : `<a href="acceso.html" class="entrar">🔑 Iniciar sesión</a>`;
  const menu = enlaces.map(e => `<a href="${e[0]}"${e[0] === pagina ? ' class="activo"' : ""}>${e[1]}</a>`).join("");
  const iconos = ["💻", "📱", "🎧", "⌨️", "🧩", "🖥️", "🔌", "💾"];
  const cinta = iconos.concat(iconos, iconos, iconos).map(i => `<span>${i}</span>`).join("");
  document.getElementById("encabezado").innerHTML = `
    <div class="banner">
      <div class="cinta" aria-hidden="true">${cinta}${cinta}</div>
      <div class="banner-contenido">
        <a href="index.html" class="marca">
          <img src="imágenes/logo.svg" alt="Logo de AJ Tech Store Oeste">
          <span><b>AJ Tech Store Oeste</b><small>Tecnología en Panamá Oeste</small></span>
        </a>
        <form class="busqueda" onsubmit="buscarGlobal(event)">
          <select id="selCat" onchange="ejecutarBusqueda()"><option value="">Categorías</option><option value="todos">Todos</option>${opciones}</select>
          <input id="textoBusqueda" placeholder="Buscar productos" oninput="buscarEnVivo()" autocomplete="off">
          <button aria-label="Buscar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
        </form>
        <div class="contacto-banner"><div class="sesion-banner">${cuenta}</div>📞 Contáctanos: <b>+(507) 340-0100</b><br>✉ info@ajtechstore.com</div>
      </div>
    </div>
    <nav class="barra-nav">
      <div class="enlaces">${menu}</div>
      <div class="nav-der"><a href="carrito.html" class="carrito-btn">🛒 Carrito <span id="contadorCarrito">0</span></a></div>
    </nav>`;
  document.getElementById("pie").innerHTML = `
    <div class="pie-pagos"><span>Medios de pago:</span>${MEDIOS_PAGO.map(m => logoPago(m.id)).join("")}</div>
    <p>&copy; 2026 AJ Tech Store Oeste. Todos los derechos reservados.</p>`;
}
// Buscador del encabezado: en productos.html filtra al instante; en otras páginas lleva al catálogo
function buscarGlobal(e) { e.preventDefault(); ejecutarBusqueda(); }
function buscarEnVivo() { if (document.getElementById("listaProductos")) ejecutarBusqueda(); }
function ejecutarBusqueda() {
  const t = document.getElementById("textoBusqueda").value;
  const c = document.getElementById("selCat").value === "todos" ? "" : document.getElementById("selCat").value;   // "Todos" = sin filtro de categoría
  if (document.getElementById("listaProductos")) { filtroTexto = t; filtroCat = c; aplicarFiltros(); }
  else location.href = "productos.html?q=" + encodeURIComponent(t) + "&cat=" + c;
}

// ===== TARJETAS DE PRODUCTO =====
function tarjeta(p) {
  const icono = categorias[p.c][1];
  return `<div class="tarjeta" onclick="abrirProducto(${p.id})">
    ${p.o ? `<span class="etiqueta">-${p.o}%</span>` : ""}
    <div class="foto"><img src="${srcFoto(p)}" alt="${p.n}" onerror="this.replaceWith('${icono}')"></div>
    <small>${categorias[p.c][0]}</small><h3>${p.n}</h3><p>${p.d}</p>
    <strong class="precio">${p.o ? `<s>${dinero(p.p)}</s>` : ""}${dinero(precioFinal(p))}</strong>
    <button onclick="event.stopPropagation(); agregarCarrito(${p.id})">Agregar al carrito</button>
  </div>`;
}
function mostrarLista(lista, idContenedor) {
  document.getElementById(idContenedor).innerHTML =
    lista.length ? lista.map(tarjeta).join("") : "<p>No se encontraron productos.</p>";
}

// ===== OFERTAS Y DESCUENTOS (con filtro por porcentaje: 7%, 10%, 15%...) =====
let filtroOferta = 0;
function pintarOfertas() {
  const ofertas = productos.filter(p => p.o > 0);
  const niveles = [...new Set(ofertas.map(p => p.o))].sort((a, b) => a - b);
  if (!niveles.includes(filtroOferta)) filtroOferta = 0;
  const chips = document.getElementById("chipsOfertas");
  if (chips) chips.innerHTML = [0].concat(niveles).map(n =>
    `<button type="button" class="chip-desc${n === filtroOferta ? " sel" : ""}" onclick="filtrarOfertas(${n})">${n ? "-" + n + "%" : "Todas"}</button>`).join("");
  mostrarLista(ofertas.filter(p => !filtroOferta || p.o === filtroOferta), "listaOfertas");
}
function filtrarOfertas(n) { filtroOferta = n; pintarOfertas(); }

// ===== INICIO =====
function iniciarInicio() {
  if (!document.getElementById("listaOfertas")) return;
  pintarOfertas();
  mostrarLista(productos.filter(p => [1, 11, 21, 31, 41].includes(p.id)), "listaDestacados");
}

// ===== FILTROS, BUSCADOR Y ORDEN =====
let filtroCat = "", filtroTexto = "", orden = "";
function aplicarFiltros() {
  const t = normalizar(filtroTexto);
  const lista = productos.filter(p =>
    (!filtroCat || p.c === filtroCat) &&
    normalizar(p.n + " " + p.d + " " + categorias[p.c][0]).includes(t));
  if (orden === "asc") lista.sort((a, b) => precioFinal(a) - precioFinal(b));
  if (orden === "desc") lista.sort((a, b) => precioFinal(b) - precioFinal(a));
  mostrarLista(lista, "listaProductos");
  document.getElementById("conteo").textContent = lista.length + " productos";
  document.querySelectorAll("#menuCategorias button").forEach(b =>
    b.classList.toggle("activa", b.dataset.cat === filtroCat));
}
function filtrarCategoria(c) {
  filtroCat = c;
  document.getElementById("selCat").value = c || "todos";
  aplicarFiltros();
}
function cambiarOrden() { orden = document.getElementById("orden").value; aplicarFiltros(); }
function iniciarProductos() {
  if (!document.getElementById("listaProductos")) return;
  const q = new URLSearchParams(location.search);
  filtroCat = q.get("cat") || "";
  filtroTexto = q.get("q") || "";
  document.getElementById("selCat").value = filtroCat || (q.has("cat") ? "todos" : "");
  document.getElementById("textoBusqueda").value = filtroTexto;
  aplicarFiltros();
}

// ===== CARRITO (LocalStorage) =====
function obtenerCarrito() {
  try { return (JSON.parse(localStorage.getItem("carrito")) || []).filter(x => productos.some(p => p.id === x.id)); } catch (e) { return []; }
}
function guardarCarrito(c) { localStorage.setItem("carrito", JSON.stringify(c)); }
function agregarCarrito(id) {
  const p = productos.find(x => x.id === id);
  const c = obtenerCarrito();
  const item = c.find(x => x.id === id);
  if ((item ? item.cantidad : 0) + 1 > disponibles(p)) {
    alert("Solo hay " + disponibles(p) + " unidades disponibles de " + p.n + ".");
    return;
  }
  if (item) item.cantidad++; else c.push({ id: id, cantidad: 1 });
  guardarCarrito(c);
  actualizarContador();
  alert(p.n + " fue agregado al carrito.");
}
function actualizarContador() {
  const el = document.getElementById("contadorCarrito");
  if (el) el.textContent = obtenerCarrito().reduce((s, x) => s + x.cantidad, 0);
}
function calcularTotal() {
  return obtenerCarrito().reduce((s, x) => s + precioFinal(productos.find(p => p.id === x.id)) * x.cantidad, 0);
}
function mostrarCarrito() {
  const cont = document.getElementById("carritoContenido");
  if (!cont) return;
  const c = obtenerCarrito();
  const sec = document.getElementById("seccionCompra");
  if (sec) sec.style.display = c.length ? "" : "none";
  if (c.length === 0) {
    cont.innerHTML = `<div class="item"><h3>El carrito está vacío.</h3><a href="productos.html" class="boton">Ver productos</a></div>`;
  } else {
    cont.innerHTML = c.map(x => {
      const p = productos.find(q => q.id === x.id), pf = precioFinal(p);
      return `<div class="item">
        <div><h3>${p.n}</h3><p>Precio: ${dinero(pf)}</p><p>Subtotal: <b>${dinero(pf * x.cantidad)}</b></p></div>
        <div class="cantidad">
          <button onclick="cambiarCantidad(${p.id}, -1)">-</button><strong>${x.cantidad}</strong>
          <button onclick="cambiarCantidad(${p.id}, 1)">+</button>
        </div>
        <button class="boton rojo" onclick="eliminarProducto(${p.id})">Eliminar</button>
      </div>`;
    }).join("");
  }
  document.getElementById("totalCarrito").textContent = calcularTotal().toFixed(2);
}
function cambiarCantidad(id, cambio) {
  let c = obtenerCarrito();
  const item = c.find(x => x.id === id);
  if (!item) return;
  if (cambio > 0 && item.cantidad + cambio > disponibles(productos.find(p => p.id === id))) {
    alert("No hay más unidades disponibles de este producto.");
    return;
  }
  item.cantidad += cambio;
  if (item.cantidad <= 0) c = c.filter(x => x.id !== id);
  guardarCarrito(c); mostrarCarrito(); actualizarContador();
}
function eliminarProducto(id) {
  if (!confirm("¿Desea eliminar este producto del carrito?")) return;
  guardarCarrito(obtenerCarrito().filter(x => x.id !== id));
  mostrarCarrito(); actualizarContador();
}
function vaciarCarrito() {
  if (obtenerCarrito().length === 0) { alert("El carrito ya está vacío."); return; }
  if (confirm("¿Está seguro de vaciar el carrito?")) {
    localStorage.removeItem("carrito"); mostrarCarrito(); actualizarContador();
  }
}

// ===== EXISTENCIAS Y VENTANA DE PRODUCTO =====
function stockDe(p) { return (p.id * 7) % 25 + 5; } // existencias iniciales ficticias (5 a 29)
function vendidos() {
  try { return JSON.parse(localStorage.getItem("vendidos")) || {}; } catch (e) { return {}; }
}
function disponibles(p) { return Math.max(0, stockDe(p) - (vendidos()[p.id] || 0)); }
function abrirProducto(id) {
  cerrarModal();
  const p = productos.find(q => q.id === id), disp = disponibles(p);
  const specs = (especificaciones[id] || "").split(" | ").map(s => `<li>${s}</li>`).join("");
  const m = document.createElement("div");
  m.className = "modal"; m.id = "modalProducto";
  m.onclick = e => { if (e.target === m) cerrarModal(); };
  m.innerHTML = `<div class="modal-caja">
    <button class="cerrar" onclick="cerrarModal()" aria-label="Cerrar">✕</button>
    <div class="modal-foto"><img src="${srcFoto(p)}" alt="${p.n}" onerror="this.replaceWith('${categorias[p.c][1]}')"></div>
    <div class="modal-info"><small>${categorias[p.c][0]}</small><h2>${p.n}</h2><p>${p.d}</p>
      <strong class="precio">${p.o ? `<s>${dinero(p.p)}</s>` : ""}${dinero(precioFinal(p))}</strong>
      <p class="disp${disp < 10 ? " bajo" : ""}">${disp > 0 ? "Disponibles: " + disp + " unidades" : "Agotado"}</p>
      <h4>Especificaciones</h4><ul>${specs}</ul>
      <button class="boton" ${disp ? "" : "disabled"} onclick="agregarCarrito(${id})">Agregar al carrito</button>
    </div></div>`;
  document.body.appendChild(m);
}
function cerrarModal() { const m = document.getElementById("modalProducto"); if (m) m.remove(); }
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarModal(); });

// ===== DATOS DEL MÉTODO DE PAGO =====
const CAMPOS_TARJETA = [
    { id: "pgNum", label: "Número de tarjeta", ph: "0000 0000 0000 0000", tipo: "text", re: /^\d{16}$/, lim: true, err: "Tarjeta: número de 16 dígitos." },
    { id: "pgNom", label: "Nombre del titular", ph: "Como aparece en la tarjeta", tipo: "text", re: /^[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,}$/, err: "Tarjeta: nombre del titular (solo letras)." },
    { id: "pgVen", label: "Fecha de vencimiento", ph: "MM/AA", tipo: "text", re: /^(0[1-9]|1[0-2])\/\d{2}$/, err: "Tarjeta: vencimiento en formato MM/AA." },
    { id: "pgCvv", label: "Código de seguridad (CVV)", ph: "3 dígitos", tipo: "password", re: /^\d{3,4}$/, err: "Tarjeta: CVV de 3 o 4 dígitos." }
];
const CAMPOS_PAGO = {
  "Yappy": [
    { id: "pgTel", label: "Número de celular Yappy", ph: "6000-0000", tipo: "tel", re: /^\d{8}$/, lim: true, err: "Yappy: número de celular de 8 dígitos." },
    { id: "pgCod", label: "Código de verificación", ph: "6 dígitos", tipo: "password", re: /^\d{6}$/, err: "Yappy: código de 6 dígitos." }
  ],
  "Nequi": [
    { id: "pgTel", label: "Número de celular Nequi", ph: "6000-0000", tipo: "tel", re: /^\d{8}$/, lim: true, err: "Nequi: número de celular de 8 dígitos." },
    { id: "pgCod", label: "Código de verificación", ph: "6 dígitos", tipo: "password", re: /^\d{6}$/, err: "Nequi: código de 6 dígitos." }
  ],
  "Tarjeta Visa (crédito o débito)": CAMPOS_TARJETA,
  "Tarjeta Mastercard (crédito o débito)": CAMPOS_TARJETA,
  "Tarjeta Clave": [
    { id: "pgNum", label: "Número de tarjeta Clave", ph: "0000 0000 0000 0000", tipo: "text", re: /^\d{16}$/, lim: true, err: "Clave: número de 16 dígitos." },
    { id: "pgPin", label: "PIN", ph: "4 dígitos", tipo: "password", re: /^\d{4}$/, err: "Clave: PIN de 4 dígitos." }
  ],
  "Transferencia bancaria (ACH)": [
    { id: "pgBanco", label: "Banco", ph: "Nombre del banco", tipo: "text", re: /^.{3,}$/, err: "ACH: indica el banco." },
    { id: "pgNom", label: "Titular de la cuenta", ph: "Nombre del titular", tipo: "text", re: /^[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,}$/, err: "ACH: nombre del titular (solo letras)." },
    { id: "pgNum", label: "Número de cuenta", ph: "Número de cuenta", tipo: "text", re: /^\d{8,15}$/, lim: true, err: "ACH: número de cuenta de 8 a 15 dígitos." }
  ],
  "Efectivo contra entrega": []
};
function dibujarCamposPago() {
  const cont = document.getElementById("datosPago");
  const sel = document.getElementById("metodo");
  if (!cont || !sel) return;
  const campos = CAMPOS_PAGO[sel.value] || [];
  cont.innerHTML = campos.map(c => `<label for="${c.id}">${c.label}</label><input type="${c.tipo}" id="${c.id}" placeholder="${c.ph}" autocomplete="off" required>`).join("");
}
function validarPago(metodo) {
  const errs = [];
  (CAMPOS_PAGO[metodo] || []).forEach(c => {
    const el = document.getElementById(c.id);
    let val = el ? el.value.trim() : "";
    if (c.lim) val = val.replace(/[-\s]/g, "");
    if (!c.re.test(val)) errs.push(c.err);
  });
  return errs;
}
function resumenPago(metodo) {
  const campos = CAMPOS_PAGO[metodo] || [];
  const ref = campos.find(c => c.lim);
  if (!ref) return metodo;
  const val = document.getElementById(ref.id).value.replace(/[-\s]/g, "");
  return metodo + " (•••• " + val.slice(-4) + ")";
}

// ===== FORMULARIO DE COMPRA Y FACTURA DIGITAL =====
let ultimaFactura = null;
function facturaHTML(f) {
  const filas = f.items.map(i => `<tr><td>${i.n}${i.o ? ` <span class="etiqueta-fac">Oferta</span>` : ""}</td><td>${i.cant}</td><td>${dinero(i.pb)}</td><td>${i.o ? `<span class="desc-fac">-${i.o}% (-${dinero((i.pb - i.pu) * i.cant)})</span>` : "—"}</td><td>${dinero(i.pu * i.cant)}</td></tr>`).join("");
  return `<div class="factura"><h2>✅ Compra confirmada</h2>
    <h3>Factura N.º ${f.num}</h3><p>${f.fecha}</p>
    <p><b>Cliente:</b> ${f.cliente} (${f.cedula}) | ${f.telefono} | ${f.correo}</p>
    <p><b>Dirección:</b> ${f.direccion}</p><p><b>Entrega:</b> ${f.entrega} | <b>Pago:</b> ${f.pago}</p>
    <div class="tabla-scroll"><table class="tabla"><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Descuento</th><th>Subtotal</th></tr>${filas}</table></div>
    <p>Subtotal sin descuento: ${dinero(f.bruto)}</p>${f.descuento > 0.004 ? `<p class="desc-fac">Descuento por ofertas: -${dinero(f.descuento)}</p>` : ""}
    <p>Subtotal: ${dinero(f.subtotal)} | Envío: ${dinero(f.envio)}</p><p><b>Total: ${dinero(f.total)}</b></p>
    <button class="boton" onclick="descargarFactura()">Descargar factura (PDF)</button></div>`;
}
function descargarFactura() {
  const f = ultimaFactura;
  if (!f) return;
  if (!window.jspdf) { alert("No se pudo cargar el generador de PDF. Revisa tu conexión a internet."); return; }
  const doc = new window.jspdf.jsPDF();
  let y = 20;
  const linea = (txt, x, tam) => {
    doc.setFontSize(tam || 10);
    doc.splitTextToSize(txt, 180).forEach(l => { doc.text(l, x || 14, y); y += 6; });
  };
  linea("AJ Tech Store Oeste", 14, 16);
  linea("Vista Alegre, Arraiján, Panamá Oeste | +(507) 340-0100 | info@ajtechstore.com");
  y += 4; linea("Factura N.º " + f.num, 14, 13);
  linea("Fecha: " + f.fecha);
  linea("Cliente: " + f.cliente + " (" + f.cedula + ")");
  linea("Teléfono: " + f.telefono + " | Correo: " + f.correo);
  linea("Dirección: " + f.direccion);
  linea("Entrega: " + f.entrega + " | Pago: " + f.pago);
  y += 4;
  doc.text("Producto", 14, y); doc.text("Cant.", 98, y); doc.text("Precio", 114, y); doc.text("Descuento", 136, y); doc.text("Subtotal", 172, y);
  y += 3; doc.line(14, y, 196, y); y += 6;
  f.items.forEach(i => {
    doc.text(i.n.slice(0, 40), 14, y); doc.text(String(i.cant), 98, y);
    doc.text(dinero(i.pb), 114, y);
    doc.text(i.o ? "-" + i.o + "% (-" + dinero((i.pb - i.pu) * i.cant) + ")" : "-", 136, y);
    doc.text(dinero(i.pu * i.cant), 172, y); y += 6;
  });
  y += 2; doc.line(14, y, 196, y); y += 7;
  doc.text("Subtotal sin descuento: " + dinero(f.bruto), 120, y); y += 6;
  if (f.descuento > 0.004) { doc.text("Descuento por ofertas: -" + dinero(f.descuento), 120, y); y += 6; }
  doc.text("Subtotal: " + dinero(f.subtotal), 140, y); y += 6;
  doc.text("Envío: " + dinero(f.envio), 140, y); y += 7;
  doc.setFontSize(12); doc.text("Total: " + dinero(f.total), 140, y);
  doc.save("Factura-" + f.num + ".pdf");
}
function configurarFormulario() {
  const f = document.getElementById("formularioCompra");
  if (!f) return;
  const selPago = document.getElementById("metodo");
  if (selPago) selPago.addEventListener("change", dibujarCamposPago);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    const m = document.getElementById("mensajeCompra");
    const v = id => document.getElementById(id).value.trim();
    const errores = [];
    if (obtenerCarrito().length === 0) errores.push("El carrito está vacío.");
    if (!/^[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,}$/.test(v("nombre"))) errores.push("Nombre: solo letras, mínimo 3.");
    if (!/^\d{1,2}-\d{1,4}-\d{1,6}$/.test(v("cedula"))) errores.push("Cédula: formato 8-123-456.");
    if (!/^\d{7,8}$/.test(v("telefono").replace(/[-\s]/g, ""))) errores.push("Teléfono: 7 u 8 dígitos.");
    if (v("metodo")) errores.push(...validarPago(v("metodo")));
    if (errores.length) { m.className = "error"; m.innerHTML = errores.join("<br>"); return; }
    const carrito = obtenerCarrito();
    const subtotal = calcularTotal();
    const envio = v("entrega") === "Envío a domicilio" ? 5 : 0;
    const ven = vendidos();
    carrito.forEach(x => { ven[x.id] = (ven[x.id] || 0) + x.cantidad; });
    localStorage.setItem("vendidos", JSON.stringify(ven));
    ultimaFactura = {
      num: Math.floor(Math.random() * 90000 + 10000), fecha: new Date().toLocaleString("es-PA"),
      cliente: v("nombre"), cedula: v("cedula"), correo: v("correo"), telefono: v("telefono"),
      direccion: v("direccion") || "No indicada", entrega: v("entrega"), pago: resumenPago(v("metodo")), subtotal, envio, total: subtotal + envio,
      items: carrito.map(x => { const p = productos.find(q => q.id === x.id); return { n: p.n, cant: x.cantidad, pb: p.p, o: p.o, pu: precioFinal(p) }; })
    };
    ultimaFactura.bruto = ultimaFactura.items.reduce((t, i) => t + i.pb * i.cant, 0);
    ultimaFactura.descuento = ultimaFactura.bruto - subtotal;
    m.className = "ok";
    m.innerHTML = facturaHTML(ultimaFactura);
    localStorage.removeItem("carrito");
    actualizarContador();
    f.reset();
    mostrarCarrito();
    if (m.scrollIntoView) m.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== FONDO ANIMADO DEL CATÁLOGO: dispositivos pequeños que suben en una sola dirección =====
function pintarFondoMovil() {
  const cont = document.querySelector(".fondo-movil");
  if (!cont) return;
  const p = (d) => `<path d="${d}"/>`;
  const iconos = [
    // laptop
    p("M5 6h14v9H5zM2.5 18h19l-1.5-3H4z"),
    // monitor / PC
    p("M3 4h18v12H3zM9 20h6M12 16v4"),
    // móvil
    p("M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 19h2"),
    // audífonos
    p("M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z"),
    // parlante
    p("M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3zM12 7.5a1 1 0 1 0 0 .01M12 11.5a3.5 3.5 0 1 0 0 .01"),
    // teclado
    p("M2.5 7h19v10h-19zM6 10.5h.01M9 10.5h.01M12 10.5h.01M15 10.5h.01M18 10.5h.01M7 14h10"),
    // mouse
    p("M12 3a5.5 5.5 0 0 1 5.5 5.5v7a5.5 5.5 0 0 1-11 0v-7A5.5 5.5 0 0 1 12 3zM12 3v6"),
    // micrófono
    p("M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"),
    // chip / componente
    p("M7 7h10v10H7zM10 10h4v4h-4zM9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"),
    // memoria USB
    p("M8 8h8v13H8zM10 3h4v5h-4zM11 5h.01M13 5h.01"),
    // tablet
    p("M5 3h14v18H5zM11 18h2"),
    // webcam
    p("M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM12 7.5a2 2 0 1 0 0 .01M8 21h8M12 15v6")
  ];
    const total = 64;
  let html = "";
  for (let i = 0; i < total; i++) {
    const tam = 44 + Math.round(Math.random() * 32);               // 44–76 px
    const izq = ((i + Math.random() * 0.8) / total) * 100;         // repartidos a lo ancho
    const dur = 20 + Math.round(Math.random() * 20);               // 20–40 s
    const ret = -Math.round(Math.random() * dur);                  // ya están repartidos al cargar
    const rot = Math.round(Math.random() * 40 - 20);
    html += `<svg class="disp-flota" style="left:${izq.toFixed(1)}%;width:${tam}px;height:${tam}px;animation-duration:${dur}s;animation-delay:${ret}s;--rot:${rot}deg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconos[(i * 5 + (i >> 2)) % iconos.length]}</svg>`;
  }
  cont.innerHTML = html;
}

// ===== MENÚ DE CATEGORÍAS CON SUB-MENÚS (5 productos por categoría) =====
const SUBMENU = {
  computacion: [1, 5, 6, 7, 10], moviles: [11, 12, 13, 17, 20], audio: [21, 22, 26, 23, 30],
  perifericos: [31, 34, 35, 36, 37], componentes: [41, 42, 44, 45, 46]
};
function pintarMenuCategorias() {
  const aside = document.querySelector(".menu-cat");
  if (!aside) return;
  const enCatalogo = aside.id === "menuCategorias";          // en productos.html los botones filtran; en inicio son enlaces
  const esc = t => t.replace(/"/g, "&quot;");
  let html = aside.querySelector("h3").outerHTML;
  if (enCatalogo) html += `<button data-cat="" onclick="filtrarCategoria('')">Todos</button>`;
  Object.keys(categorias).forEach(k => {
    const nombre = categorias[k][0], icono = categorias[k][1];
    const principal = enCatalogo
      ? `<button data-cat="${k}" onclick="filtrarCategoria('${k}')">${icono} ${nombre}</button>`
      : `<a href="productos.html?cat=${k}">${icono} ${nombre}</a>`;
    const items = (SUBMENU[k] || []).map(id => productos.find(p => p.id === id)).filter(Boolean).map(p =>
      `<a href="#" onclick="abrirProducto(${p.id}); return false;" title="${esc(p.n)}"><span class="sub-nom">${p.n}</span><span class="sub-prec">${p.o ? `<em>-${p.o}%</em>` : ""}${dinero(precioFinal(p))}</span></a>`).join("");
    const verTodo = enCatalogo
      ? `<a href="#" class="ver-todo" onclick="this.closest('.cat-item').classList.remove('abierto'); filtrarCategoria('${k}'); return false;">Ver toda la categoría →</a>`
      : `<a href="productos.html?cat=${k}" class="ver-todo">Ver toda la categoría →</a>`;
    html += `<div class="cat-item"><div class="cat-fila">${principal}<span class="cat-flecha" role="button" tabindex="0" aria-label="Ver productos de ${nombre}">›</span></div>
      <div class="submenu"><div class="sub-panel"><h4>${icono} ${nombre}</h4>${items}${verTodo}</div></div></div>`;
  });
  aside.innerHTML = html;
  // En celulares el sub-menú se abre al tocar la flecha
  aside.addEventListener("click", e => {
    const f = e.target.closest(".cat-flecha"); if (!f) return;
    const it = f.closest(".cat-item"), estabaAbierto = it.classList.contains("abierto");
    aside.querySelectorAll(".cat-item.abierto").forEach(x => x.classList.remove("abierto"));
    if (!estabaAbierto) it.classList.add("abierto");
  });
  aside.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("cat-flecha")) { e.preventDefault(); e.target.click(); }
  });
}

// ===== INICIO DE CADA PÁGINA =====
document.addEventListener("DOMContentLoaded", function () {
  pintarEncabezado(); pintarMenuCategorias(); actualizarContador(); iniciarInicio();
  iniciarProductos(); mostrarCarrito(); configurarFormulario(); pintarOpcionesPago(); pintarFondoMovil();
});
