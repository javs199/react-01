import { useState } from 'react'
import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import { useCart } from '../contexts/CartContext'
import CartModal from './CartModal'

function CartWidget() {
  const { getTotalItems } = useCart()
  const [showCart, setShowCart] = useState(false)
  const totalItems = getTotalItems()

  return (
    <>
      <Button 
        variant="light" 
        className="position-relative"
        onClick={() => setShowCart(true)}
      >
        <img src="../src/assets/carrito.ico" alt="Carrito" style={{ width: '30px', height: '30px' }} />
        {totalItems > 0 && (
          <Badge 
            bg="danger" 
            className="position-absolute top-0 start-100 translate-middle rounded-pill"
            style={{ fontSize: '0.75rem' }}
          >
            {totalItems}
          </Badge>
        )}
      </Button>
      
      <CartModal 
        show={showCart} 
        onHide={() => setShowCart(false)} 
      />
    </>
  )
}

export default CartWidget