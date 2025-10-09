import { useState } from "react";
import { Card, ListGroup, Badge, Alert, Button } from "react-bootstrap";
import { useCart } from "../contexts/CartContext";
import CheckoutForm from "../components/CheckoutForm.jsx";
import { createOrder } from "../lib/api";

export default function Checkout() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");

  const total = getTotalPrice();

  const handleConfirm = async (buyer) => {
    setLoading(true);
    try {
      const id = await createOrder({
        buyer,
        items: cart.items,
        total,
      });
      setOrderId(id);
      clearCart();
    } finally {
      setLoading(false);
    }
  };

  if (cart.items.length === 0 && !orderId) {
    return (
      <div className="container py-5" style={{ maxWidth: 900 }}>
        <Alert variant="warning">Tu carrito está vacío.</Alert>
        <Button variant="outline-primary" href="/">Volver al catálogo</Button>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h2 className="mb-4">Checkout</h2>

      {orderId ? (
        <Card className="p-4 shadow-sm">
          <h4>¡Gracias por tu compra! 🎉</h4>
          <p className="mb-1">Este es tu ID de orden:</p>
          <Badge bg="success" className="mb-3">{orderId}</Badge>
          <div>
            <Button variant="primary" href="/">Volver al inicio</Button>
          </div>
        </Card>
      ) : (
        <div className="row g-4">
          <div className="col-md-6">
            <Card className="shadow-sm">
              <Card.Header>Datos del comprador</Card.Header>
              <Card.Body>
                <CheckoutForm onConfirm={handleConfirm} loading={loading} />
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-6">
            <Card className="shadow-sm">
              <Card.Header>Resumen</Card.Header>
              <ListGroup variant="flush">
                {cart.items.map((i) => (
                  <ListGroup.Item key={i.id} className="d-flex justify-content-between">
                    <span>
                      {i.name ?? i.title ?? "Producto"}
                      {" "}
                      <Badge bg="light" text="dark">x{i.quantity}</Badge>
                    </span>
                    <b>₡{(Number(i.price) * Number(i.quantity)).toLocaleString("es-CR")}</b>
                  </ListGroup.Item>
                ))}
                <ListGroup.Item className="d-flex justify-content-between">
                  <span>Total</span>
                  <b>₡{Number(total).toLocaleString("es-CR")}</b>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
