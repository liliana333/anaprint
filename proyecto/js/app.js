document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  initLeerMas();
  initLike();
  initWhats();
  initCompartir();
  initZoom();

});


/* =========================
   CARRUSEL
========================= */
function initCarousel() {

  document.querySelectorAll('.carousel').forEach(car => {

    const source = car.querySelector('.post-images-source');
    const visual = car.querySelector('.visual-carousel');
    const indicators = car.querySelector('.carousel-indicators');
    const carId = car.id;

    if (!source || !visual) return;

    const imgs = source.querySelectorAll('img');

    if (imgs.length === 0) return;

    visual.innerHTML = '';
    if (indicators) indicators.innerHTML = '';

    imgs.forEach((img, i) => {

      visual.innerHTML += `
        <div class="carousel-item ${i === 0 ? 'active' : ''}">
          <img src="${img.src}" class="d-block w-100">
        </div>
      `;

      if (indicators) {
        indicators.innerHTML += `
          <button data-bs-target="#${carId}" data-bs-slide-to="${i}" class="${i === 0 ? 'active' : ''}"></button>
        `;
      }

    });

  });

}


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


/* =========================
   COMPARTIR
========================= */
function initCompartir() {

  document.querySelectorAll('.compartir-btn').forEach(btn => {

    btn.addEventListener('click', () => {

      const title = btn.dataset.title || "Producto Demo";
      const url = btn.dataset.url || window.location.href;

      if (navigator.share) {

        navigator.share({
          title: 'ANAPRINT - ' + title,
          url: url
        }).catch(() => {});

      } else {

        const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        window.open(fb, '_blank', 'width=600,height=400');

      }

    });

  });

}


/* =========================
   ZOOM
========================= */
function initZoom() {

  document.querySelectorAll('.zoom-img').forEach(img => {

    img.addEventListener('click', (e) => {

      e.stopPropagation(); // 🔥 evita conflicto con slider

      // quitar zoom de otras imágenes
      document.querySelectorAll('.zoom-img.zoom-activo').forEach(i => {
        if (i !== img) i.classList.remove('zoom-activo');
      });

      img.classList.toggle('zoom-activo');

    });

  });

  // cerrar zoom si tocas fuera
  document.addEventListener('click', () => {
    document.querySelectorAll('.zoom-img.zoom-activo').forEach(i => {
      i.classList.remove('zoom-activo');
    });
  });

}