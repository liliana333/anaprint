document.addEventListener("DOMContentLoaded", () => { 
  initCarousel();
});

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
          <img src="${img.src}" class="d-block w-100 zoom-img">
        </div>
      `;

      if (indicators) {
        indicators.innerHTML += `
          <button data-bs-target="#${carId}" data-bs-slide-to="${i}" class="${i === 0 ? 'active' : ''}"></button>
        `;
      }

    });

  });

  // 🔥 REINICIAR BOOTSTRAP
  document.querySelectorAll('.carousel').forEach(car => {
    new bootstrap.Carousel(car);
  });

  // 🔥 ZOOM
  initZoom();
}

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