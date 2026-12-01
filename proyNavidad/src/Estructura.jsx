import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inicio from './pages/Inicio.jsx';
import Carrusel from './pages/Carrusel.jsx';
import Galeria from './pages/Galeria.jsx';
import Interactivo from './pages/Interactivo.jsx';
import Libre from './pages/Libre.jsx';

function Estructura() {
  return (
    <BrowserRouter>
      <div class="container my-3 border border-dark bg-white">
        <div class="row bg-danger text-white text-center py-3 border-bottom border-dark">
          <div class="col">
            <h1> Navidad 2026 </h1>
          </div>
        </div>

        <div class="row bg-success py-2 border-bottom border-dark">
          <div class="col d-flex justify-content-around flex-wrap gap-1">
            <Link class="btn btn-light btn-sm" to="/">Inicio</Link>
            <Link class="btn btn-light btn-sm" to="/carrusel">Carrusel</Link>
            <Link class="btn btn-light btn-sm" to="/galeria">Galería</Link>
            <Link class="btn btn-light btn-sm" to="/estados">Contador de Regalos</Link>
            <Link class="btn btn-light btn-sm" to="/villancicos">Villancicos</Link>
          </div>
        </div>

        <div class="row" style={{ minHeight: '400px' }}>
          <div class="col-md-9 p-4 border-end border-dark">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<Carrusel />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/estados" element={<Interactivo />} />
              <Route path="/villancicos" element={<Libre />} />
            </Routes>
          </div>

          <div class="col-md-3 p-3 bg-light">
            <h5>Redes Sociales</h5>
            <ul class="list-unstyled mt-3">
              <li class="mb-2"><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li class="mb-2"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li class="mb-2"><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div class="row bg-dark text-white text-center py-2 border-top border-dark">
          <div class="col">
            <small>Juan Pablo Quispe Vallejos — 2026</small>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default Estructura;