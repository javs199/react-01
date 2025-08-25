import React from 'react';
import './Navbar.css';

function CartWidget() {
  return (
    <div className="CartWidget">
      <span className="cart-bubble">3</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
        <path d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 6H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 15H4a.5.5 0 0 1-.491-.408L1.01 2H.5a.5.5 0 0 1-.5-.5zm3.14 5l1.25 6.5h7.22l1.25-6.5H3.14z"/>
      </svg>
    </div>
  );
}

function Navbar() {
  return (
    <nav className='navbar'>
      <div className="brandname">
        <h2>Mi landing page XD</h2>
      </div>
      <div className="categorias">
        <a href="#">Niño</a>
        <a href="#">Mujer</a>
        <a href="#">Hombre</a>
      </div>
      <CartWidget />
    </nav>
  );
}

export default Navbar;