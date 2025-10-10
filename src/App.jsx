import './App.css'
import Navbar from './components/Navbar.jsx'
import { CartProvider } from './contexts/CartContext'

// CONTENEDORES //
import ItemListContainer from './components/ItemListContainer.jsx'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary.jsx'

// PÁGINA: Checkout
import Checkout from './pages/Checkout.jsx'
import Cart from './pages/Cart.jsx'

function App() {
  return (
    <CartProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={<ItemListContainer texto="Bienvenido a la tienda del bicho: Siuuuu!!!" />}
            />
            <Route path="/category/:categoryId" element={<ItemListContainer />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/cart" element={<Cart />} />
            <Route
              path="*"
              element={
                <div className="main container text-center">
                  <h2>404 — Página no encontrada</h2>
                  <p className="text-muted">Revisa el enlace o vuelve al catálogo.</p>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>
    </CartProvider>
  )
}

export default App
