document.addEventListener("DOMContentLoaded", () => {
  initProducto();
});

/* =========================
   INIT PRODUCTO
========================= */
function initProducto() {

  const data = document.querySelector('.producto-data');
  if (!data) return;

  window.currentProd = {
    pBase: parseFloat(data.dataset.precio || 0),
    mayoreo: data.dataset.mayoreo || "",
    tallas: data.dataset.tallas || "",
    colores: data.dataset.colores || "",
    perso: data.dataset.personalizado === "true"
  };

  llenarSelect('prodTalla', 'contTalla', currentProd.tallas);
  llenarSelect('prodColor', 'contColor', currentProd.colores);

  const perso = document.getElementById('seccionPersonalizacion');
  if (perso) perso.style.display = currentProd.perso ? 'block' : 'none';

  const cant = document.getElementById('form-cantidad');
  if (cant) {
    cant.addEventListener('input', calc);
  }

  const nombre = document.getElementById('custName');
  if (nombre) {
    nombre.addEventListener('input', validarBotones);
  }

  calc();
  validarBotones();
}

/* =========================
   SELECTS DINÁMICOS
========================= */
function llenarSelect(id, contId, datos) {

  const el = document.getElementById(id);
  const cont = document.getElementById(contId);

  if (!el || !cont || !datos) return;

  el.innerHTML = datos.split(',')
    .map(v => `<option value="${v.trim()}">${v.trim()}</option>`)
    .join('');

  cont.style.display = 'block';
}

/* =========================
   CALCULAR PRECIO
========================= */
function calc() {

  const c = window.currentProd;

  const input = document.getElementById('form-cantidad');
  const precio = document.getElementById('precio-principal');
  const total = document.getElementById('totalDisplay');
  const badge = document.getElementById('badge-mayoreo');

  if (!c || !input || !precio) return;

  let cant = parseInt(input.value) || 1;
  let pFinal = c.pBase;

  // 🔥 CALCULAR MAYOREO
  if (c.mayoreo) {

    const reglas = c.mayoreo.split(',')
      .map(r => {
        const [u, p] = r.split(':');
        return { u: parseInt(u), p: parseFloat(p) };
      })
      .sort((a, b) => b.u - a.u);

    for (let r of reglas) {
      if (cant >= r.u) {
        pFinal = r.p;
        break;
      }
    }
  }

  // 💰 ACTUALIZAR PRECIO
  precio.innerText = pFinal.toFixed(2);

  if (total) {
    total.innerText = `$ ${(pFinal * cant).toFixed(2)}`;
  }

  // 🔥 BADGE MAYOREO (AQUÍ VA)
  if (badge) {
    if (pFinal < c.pBase) {
      badge.classList.remove('d-none');
    } else {
      badge.classList.add('d-none');
    }
  }

}

/* =========================
   VALIDAR BOTONES
========================= */
function validarBotones() {

  const nombre = document.getElementById('custName')?.value.trim();
  const btnWa = document.getElementById('btn-whatsapp');
  const btnMail = document.getElementById('btn-email');

  if (!btnWa || !btnMail) return;

  const activo = nombre && nombre.length > 2;

  btnWa.classList.toggle('disabled', !activo);
  btnMail.classList.toggle('disabled', !activo);

  btnWa.style.pointerEvents = activo ? 'auto' : 'none';
  btnMail.style.pointerEvents = activo ? 'auto' : 'none';
}

/* =========================
   CANTIDAD (+ -)
========================= */
function updateQty(n) {

  const i = document.getElementById('form-cantidad');
  if (!i) return;

  let v = parseInt(i.value) || 1;
  v += n;

  i.value = v < 1 ? 1 : v;

  calc();
  const tCantidad = document.getElementById('t-cantidad');
const tTotal = document.getElementById('t-total');

if (tCantidad) tCantidad.innerText = cant;
if (tTotal) tTotal.innerText = `$ ${(pFinal * cant).toFixed(2)}`;
}

const talla = document.getElementById('prodTalla');
const color = document.getElementById('prodColor');

if (talla && talla.value) {
  document.getElementById('t-talla').innerText = talla.value;
  document.getElementById('talla-line').style.display = 'flex';
}

if (color && color.value) {
  document.getElementById('t-color').innerText = color.value;
  document.getElementById('color-line').style.display = 'flex';
}

function copiarPedido() {

  const producto = document.querySelector('h4')?.innerText || "Producto";
  const cantidad = document.getElementById('t-cantidad')?.innerText || "1";
  const total = document.getElementById('t-total')?.innerText || "$0";

  const talla = document.getElementById('t-talla')?.innerText || "";
  const color = document.getElementById('t-color')?.innerText || "";

  let texto = `🧾 *PEDIDO ANAPRINT*\n\n`;

  texto += `📦 Producto: ${producto}\n`;
  texto += `🔢 Cantidad: ${cantidad}\n`;

  if (talla) texto += `📏 Talla: ${talla}\n`;
  if (color) texto += `🎨 Color: ${color}\n`;

  texto += `💰 Total: ${total}\n`;

  // copiar al portapapeles
  navigator.clipboard.writeText(texto).then(() => {

    const btn = event.target;
btn.innerText = "✅ Copiado";

setTimeout(() => {
  btn.innerText = "📋 Copiar pedido";
}, 1500);

}
/* =========================
   ENVIAR PEDIDO
========================= */
function enviarPedido(tipo) {

  const c = window.currentProd;

  const nombre = document.getElementById('custName').value;
  const cant = document.getElementById('form-cantidad').value;
  const total = document.getElementById('totalDisplay').innerText;
  const titulo = document.querySelector('h1')?.innerText || "Producto";

  let msg = `*PEDIDO ANAPRINT*\n`;
  msg += `*Producto:* ${titulo}\n`;
  msg += `*Cantidad:* ${cant}\n`;

  if (c.tallas) msg += `*Talla:* ${document.getElementById('prodTalla').value}\n`;
  if (c.colores) msg += `*Color:* ${document.getElementById('prodColor').value}\n`;

  if (c.perso) {
    msg += `*Logo:* ${document.getElementById('linkLogo')?.value || 'No'}\n`;
    msg += `*Notas:* ${document.getElementById('notes')?.value || 'Ninguna'}\n`;
  }

  msg += `*Total:* ${total}\n`;
  msg += `*Cliente:* ${nombre}\n`;
  msg += `*Link:* ${window.location.href}`;

  if (tipo === 'wa') {
    window.open(`https://wa.me/529991753439?text=${encodeURIComponent(msg)}`, '_blank');
  } else {
    window.location.href = `mailto:anaprint33@hotmail.com?subject=Pedido: ${titulo}&body=${encodeURIComponent(msg)}`;
  }
}

