/* =========================
   DATA DEL PEDIDO
========================= */
function getPedidoData() {

  const producto = document.querySelector('.producto-nombre')?.innerText || "Producto";
  const cantidad = document.getElementById('form-cantidad')?.value || "1";
  const total = document.getElementById('totalDisplay')?.innerText || "$0";

  const talla = document.getElementById('prodTalla')?.value || "";
  const color = document.getElementById('prodColor')?.value || "";
  const nombre = document.getElementById('custName')?.value || "";

  const link = window.location.href;

  return {
    producto,
    cantidad,
    total,
    talla,
    color,
    nombre,
    link
  };
}


/* =========================
   TEXTO DEL PEDIDO
========================= */
function generarTextoPedido() {

  const p = getPedidoData();

  let texto = `🧾 PEDIDO ANAPRINT\n\n`;

  texto += `Producto: ${p.producto}\n`;
  texto += `Cantidad: ${p.cantidad}\n`;

  if (p.talla) texto += `Talla: ${p.talla}\n`;
  if (p.color) texto += `Color: ${p.color}\n`;

  texto += `Total: ${p.total}\n`;

  if (p.nombre) texto += `Cliente: ${p.nombre}\n`;

  texto += `Link: ${p.link}\n`;

  return texto;
}


/* =========================
   ACTUALIZAR TICKET
========================= */
function actualizarTicket() {

  const p = getPedidoData();

  const tProducto = document.getElementById('t-producto');
  const tCantidad = document.getElementById('t-cantidad');
  const tTotal = document.getElementById('t-total');

  const tTalla = document.getElementById('t-talla');
  const tColor = document.getElementById('t-color');

  const lineaTalla = document.getElementById('talla-line');
  const lineaColor = document.getElementById('color-line');

  if (tProducto) tProducto.innerText = p.producto;
  if (tCantidad) tCantidad.innerText = p.cantidad;
  if (tTotal) tTotal.innerText = p.total;

  // talla
  if (p.talla) {
    tTalla.innerText = p.talla;
    lineaTalla.style.display = 'flex';
  } else {
    lineaTalla.style.display = 'none';
  }

  // color
  if (p.color) {
    tColor.innerText = p.color;
    lineaColor.style.display = 'flex';
  } else {
    lineaColor.style.display = 'none';
  }
}


/* =========================
   ENVIAR PEDIDO
========================= */
function enviarPedido(tipo) {

  const p = getPedidoData();

  // 🔥 validación
  if (!p.nombre || p.nombre.length < 3) {
    alert("Por favor escribe tu nombre");
    return;
  }

  const texto = generarTextoPedido();

  if (tipo === 'wa') {

    const url = `https://wa.me/529991753439?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');

  } else {

    const asunto = "Pedido ANAPRINT";

    window.location.href =
      `mailto:tuemail@ejemplo.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
  }
}


/* =========================
   COPIAR PEDIDO
========================= */
function copiarPedido(btn) {

  const texto = generarTextoPedido();

  navigator.clipboard.writeText(texto).then(() => {
    if (btn) {
      btn.innerText = "✅ Copiado";
      setTimeout(() => {
        btn.innerText = "📋 Copiar pedido";
      }, 1500);
    }
  });
}


/* =========================
   EVENTOS (CLAVE)
========================= */
document.addEventListener("DOMContentLoaded", () => {

  const cantidad = document.getElementById('form-cantidad');
  const talla = document.getElementById('prodTalla');
  const color = document.getElementById('prodColor');

  if (cantidad) cantidad.addEventListener('input', actualizarTicket);
  if (talla) talla.addEventListener('change', actualizarTicket);
  if (color) color.addEventListener('change', actualizarTicket);

  actualizarTicket(); // inicial

});