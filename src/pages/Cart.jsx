import { useCart } from "../contexts/CartContext";
import { Card, ListGroup, Badge, Button, Alert, Image } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const currency = new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC" });

  if (cart.items.length === 0) {
    return (
      <div className="container py-5" style={{ maxWidth: 900 }}>
        <Alert variant="warning">Tu carrito está vacío.</Alert>
        <Button as={Link} to="/" variant="outline-primary">Volver al catálogo</Button>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h2 className="mb-4">Carrito</h2>
      <Card className="shadow-sm">
        <ListGroup variant="flush">
          {cart.items.map((item) => (
            <ListGroup.Item key={item.id} className="d-flex align-items-center">
              <Image
                src={item.image ?? item.imageUrl ?? item.img ?? item.thumbnail ?? "https://via.placeholder.com/120x120?text=Sin+img"}
                alt={item.name ?? item.title ?? "Producto"}
                style={{ width: 60, height: 60, objectFit: "cover" }}
                rounded
                className="me-3"
              />
              <div className="flex-grow-1">
                <h6 className="mb-1">{item.name ?? item.title ?? "Producto"}</h6>
                <small className="text-muted">{item.category ?? "—"}</small>
                <div className="d-flex align-items-center mt-2">
                  <span className="fw-bold text-primary">
                    {currency.format(Number(item.price) || 0)}
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </Button>
                <Badge bg="secondary" className="mx-2 px-2 py-1">{item.quantity}</Badge>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="ms-2"
                  onClick={() => removeFromCart(item.id)}
                >
                  <i className="bi bi-trash"></i>
                </Button>
              </div>
            </ListGroup.Item>
          ))}
          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <div>
              <Button variant="outline-danger" size="sm" onClick={clearCart}>
                <i className="bi bi-trash me-1"></i> Vaciar carrito
              </Button>
            </div>
            <div className="text-end">
              <h5 className="mb-0">Total: <span className="text-primary">{currency.format(getTotalPrice())}</span></h5>
              <Button as={Link} to="/checkout" variant="success" size="lg" className="mt-2">
                Proceder al pago
              </Button>
            </div>
          </ListGroup.Item>
        </ListGroup>
      </Card>
    </div>
  );
}
