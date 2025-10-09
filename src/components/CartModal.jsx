import {
  Modal,
  Button,
  ListGroup,
  Badge,
  Image,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

function CartModal({ show, onHide }) {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } =
    useCart();
  const currency = new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
  });

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="bi bi-cart3 me-2"></i>
          Carrito de Compras
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {cart.items.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-cart-x display-1 text-muted"></i>
            <p className="text-muted mt-3">Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <ListGroup variant="flush">
              {cart.items.map((item) => (
                <ListGroup.Item key={item.id} className="d-flex align-items-center">
                  <Image
                    src={
                      item.image ??
                      item.imageUrl ??
                      item.img ??
                      item.thumbnail ??
                      "https://via.placeholder.com/120x120?text=Sin+img"
                    }
                    alt={item.name ?? item.title ?? "Producto"}
                    style={{ width: "60px", height: "60px", objectFit: "cover" }}
                    rounded
                    className="me-3"
                  />
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.name ?? item.title ?? "Producto"}</h6>
                    <small className="text-muted">
                      {item.category ?? item.categoria ?? item.type ?? "—"}
                    </small>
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
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <Badge bg="secondary" className="mx-2 px-2 py-1">
                      {item.quantity}
                    </Badge>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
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
            </ListGroup>
          </>
        )}
      </Modal.Body>

      {cart.items.length > 0 && (
        <Modal.Footer className="d-flex justify-content-between align-items-center">
          <div>
            <Button variant="outline-danger" size="sm" onClick={clearCart}>
              <i className="bi bi-trash me-1"></i>
              Vaciar Carrito
            </Button>
          </div>
          <div className="text-end">
            <h5 className="mb-0">
              Total:{" "}
              <span className="text-primary">
                {currency.format(getTotalPrice())}
              </span>
            </h5>
            {/* Cambio: navegar al checkout */}
            <Button
              as={Link}
              to="/checkout"
              variant="success"
              size="lg"
              className="mt-2"
              onClick={onHide}
            >
              <i className="bi bi-credit-card me-2"></i>
              Proceder al Pago
            </Button>
          </div>
        </Modal.Footer>
      )}
    </Modal>
  );
}

export default CartModal;
