document.addEventListener("DOMContentLoaded", () => {
  initCompartir();
});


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

