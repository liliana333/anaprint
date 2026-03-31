document.addEventListener("DOMContentLoaded", () => {
  initLeerMas();
  initLike();
  initWhats();

});



/* =========================
   LEER MÁS (tipo Facebook)
========================= */
function initLeerMas() {

  document.querySelectorAll('.contenedor-texto').forEach(box => {

    const texto = box.querySelector('.texto-preview');
    const btn = box.querySelector('.leer-mas');

    if (!texto || !btn) return;

    const textoOriginal = texto.innerText.trim();
    const limite = 120;

    if (textoOriginal.length <= limite) {
      btn.style.display = "none";
      return;
    }

    const textoCorto = textoOriginal.substring(0, limite);

    // estado inicial
    texto.innerText = textoCorto;

    btn.addEventListener('click', () => {

      const activo = btn.classList.toggle('activo');

      if (activo) {
        texto.innerText = textoOriginal;
        btn.innerText = " ver menos";
      } else {
        texto.innerText = textoCorto;
        btn.innerText = " ver más";
      }

    });

  });

}


/* =========================
   LIKE ❤️
========================= */
function initLike() {
  document.querySelectorAll('.like-icon').forEach(icon => {

    icon.addEventListener('click', () => {

      icon.classList.toggle('bi-heart');
      icon.classList.toggle('bi-heart-fill');
      icon.classList.toggle('active');

    });

  });
}



/* =========================
   WHATSAPP
========================= */
function initWhats() {

  document.querySelectorAll('.whatsapp-btn').forEach(btn => {

    btn.addEventListener('click', () => {

      const title = btn.dataset.title;
      const url = btn.dataset.url;

      const msg = `Hola, me interesa:\n${title}\n${url}`;

      const wa = `https://wa.me/529991753439?text=${encodeURIComponent(msg)}`;

      window.open(wa, '_blank');

    });

  });

}