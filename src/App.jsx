import './App.css'
import Navbar from './components/Navbar.jsx'
import { CartProvider } from './contexts/CartContext'

// CONTENEDORES //
import ItemListContainer from './components/ItemListContainer.jsx'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ItemListContainer texto="Bienvenido a la tienda del bicho: Siuuuu!!!" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="*" element={
            <div className="main container text-center">
              <h2>404 — Página no encontrada</h2>
              <p className="text-muted">Revisa el enlace o vuelve al catálogo.</p>
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
