import { useState } from 'react';

function Interactivo() {
  const [contador, setContador] = useState(0);

  const sumar = () => {
    setContador(contador + 1);
  };

  const restar = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  const reiniciar = () => {
    setContador(0);
  };

  return (
    <div>
      <h2 class="text-danger">Contador de Regalos Navideños</h2>
      <h3>Regalos bajo el árbol: {contador}</h3>
      <div class="mt-3">
        <button class="btn btn-success me-2" onClick={sumar}>Agregar regalo</button>
        <button class="btn btn-warning me-2" onClick={restar}>Quitar regalo</button>
        <button class="btn btn-secondary" onClick={reiniciar}>Reiniciar</button>
      </div>
    </div>
  );
}

export default Interactivo;