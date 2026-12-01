function Galeria() {
  return (
    <div>
      <h3 class="text-success mb-3">Galería de Imágenes Navideñas</h3>
      <div class="row g-3">
        <div class="col-md-4">
          <img src="./n.jpg" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 1" />
        </div>
        <div class="col-md-4">
          <img src="./c.webp" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 2" />
        </div>
        <div class="col-md-4">
          <img src="./1.webp" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 3" />
        </div>
        <div class="col-md-4">
          <img src="./4.jpg" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 4" />
        </div>
        <div class="col-md-4">
          <img src="./2.avif" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 5" />
        </div>
        <div class="col-md-4">
          <img src="./3.webp" class="img-fluid rounded" style={{ height: '150px', width: '100%', objectFit: 'cover' }} alt="Img 6" />
        </div>
      </div>
    </div>
  );
}

export default Galeria;