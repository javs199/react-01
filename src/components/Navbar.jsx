import React from 'react';
import carritoIcon from '../assets/carrito.ico';

function Navbar() {
  return (
    <nav className='navbar'>
      {/* Brandname */}
      <div className="brandname">
        <h2>Mi Landing Page</h2>
      </div>
      {/* Categorias */}
      <div className="categorias" style={{ display: 'flex', gap: '1rem' }}>
        <a href="#">Niño</a>
        <a href="#">Mujer</a>
        <a href="#">Hombre</a>
      </div>
      {/* CartWidget */}
      <div className="CartWidget">
        <img src={carritoIcon} alt="Carrito" style={{ width: '32px', height: '32px' }} />
      </div>
    </nav>
  );
}

export default Navbar;