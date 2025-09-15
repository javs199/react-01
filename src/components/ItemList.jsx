import { Container, Card, Badge, Button, Spinner, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function ItemList({ items, texto, loading, error }) {
  const currency = new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC' })
  const { addToCart } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product)
    // Opcional: mostrar una notificación o toast
    console.log(`Agregado al carrito: ${product.title}`)
  }

  if (loading) {
    return (
      <Container className="d-flex justify-content-center py-5">
        <Spinner animation="border" role="status" />
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-4" style={{ marginTop: '96px' }}>
        <Alert variant="danger" className="mb-0">Error: {error}</Alert>
      </Container>
    )
  }

  return (
    <div className="py-4" style={{ marginTop: '96px', maxWidth: 'var(--container)', margin: '96px auto 56px', padding: '0 16px' }}>
      {texto && <h2 className="mb-4 text-center">{texto}</h2>}

      {items.length ? (
        <div className="d-flex flex-wrap justify-content-center gap-3" style={{ maxWidth: '100%' }}>
          {items.map(p => (
            <div key={p.id} style={{ width: '280px', maxWidth: '100%' }} className="d-flex">
              <Card className="h-100 product-card w-100">
                <Card.Img
                  variant="top"
                  src={p.thumbnail}
                  alt={p.title}
                  className="product-img"
                />
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex align-items-start justify-content-between">
                    <Card.Title className="h6 mb-1">{p.title}</Card.Title>
                    <Badge bg="secondary" className="badge-cat">{p.category}</Badge>
                  </div>
                  <Card.Text className="mt-2 mb-3 text-muted small">
                    {p.description ? `${p.description.slice(0, 70)}${p.description.length > 70 ? '…' : ''}` : '—'}
                  </Card.Text>
                  <div className="mt-auto d-flex align-items-center justify-content-between">
                    <span className="price">{currency.format(p.price)}</span>
                    <Button 
                      size="sm" 
                      variant="success" 
                      className="d-flex align-items-center gap-1"
                      onClick={() => handleAddToCart(p)}
                    >
                      <i className="bi bi-cart-plus"></i>
                      Agregar
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty text-center py-5">No hay productos para esta categoría.</p>
      )}
    </div>
  )
}

