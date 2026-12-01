import TarjetaNavidad from '../components/TarjetaNavidad.jsx';

function Inicio() {
  return (
    <div>
      <h2 class="text-success">¡Bienvenido a nuestro sitio navideño!</h2>
      <p>Celebra la magia de la Navidad con tradiciones, música y alegría en familia.</p>

      <div class="row g-3 mt-2">
        <div class="col-md-6">
          <TarjetaNavidad
            titulo="Árbol de Navidad"
            descripcion="Decorado con luces, esferas rojas y la estrella en la cima."
            imagen="./n.jpg"
          />
        </div>
        <div class="col-md-6">
          <TarjetaNavidad
            titulo="Cena de Nochebuena"
            descripcion="Platos tradicionales, chocolate caliente y panetón para compartir el 24 de diciembre."
            imagen="./c.webp"
          />
        </div>
      </div>
    </div>
  );
}

export default Inicio;