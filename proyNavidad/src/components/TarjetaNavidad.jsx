function TarjetaNavidad(props) {
  return (
    <div class="card h-100 border-danger">
      <img
        src={props.imagen}
        class="card-img-top"
        alt={props.titulo}
        style={{ height: '180px', objectFit: 'cover' }}
      />
      <div class="card-body">
        <h5 class="card-title text-danger">{props.titulo}</h5>
        <p class="card-text">{props.descripcion}</p>
      </div>
    </div>
  );
}

export default TarjetaNavidad;