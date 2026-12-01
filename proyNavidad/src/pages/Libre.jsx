function Libre() {
  return (
    <div>
      <h3 class="text-success mb-3">Villancicos Clásicos</h3>
      <div class="accordion" id="accordionExample">
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
              Noche de Paz
            </button>
          </h2>
          <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
            <div class="accordion-body">
              <strong>Noche de paz, noche de amor:</strong> Villancico austriaco compuesto en 1818, declarado Patrimonio Cultural Inmaterial de la Humanidad.
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
              Campana sobre Campana
            </button>
          </h2>
          <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
            <div class="accordion-body">
              <strong>Villancico tradicional andaluz:</strong> Uno de los cantos navideños más populares en todo el mundo hispano.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Libre;