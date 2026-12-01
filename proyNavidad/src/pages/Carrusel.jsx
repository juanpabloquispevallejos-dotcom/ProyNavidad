function Carrusel() {
  return (
    <div>
      <h3 class="text-danger mb-3">Postales Navideñas</h3>
      <div id="carouselExample" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner rounded">
          <div class="carousel-item active">
            <img
              src="./1.webp"
              class="d-block w-100"
              style={{ height: '320px' }}
              alt="Navidad 1"
            />
          </div>
          <div class="carousel-item">
            <img
              src="./2.avif"
              class="d-block w-100"
              style={{ height: '320px' }}
              alt="Navidad 2"
            />
          </div>
          <div class="carousel-item">
            <img
              src="./3.webp"
              class="d-block w-100"
              style={{ height: '320px' }}
              alt="Navidad 3"
            />
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Carrusel;