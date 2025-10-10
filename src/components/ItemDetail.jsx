// src/components/ItemDetail.jsx
import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount.jsx";
import { useCart } from "../contexts/CartContext";

export default function ItemDetail({ item }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (qty) => {
    addToCart(item, qty);
    setAdded(true);
  };

  // Normalizamos campos (igual que en ItemList)
  const name =
    item.name ?? item.title ?? item.Nombre ?? item.producto ?? "Producto";

  const image =
    item.image ??
    item.imageUrl ??
    item.img ??
    item.thumbnail ??
    item.picture ??
    item.foto ??
    "https://via.placeholder.com/600x400?text=Sin+imagen";

  const category =
    item.category ??
    item.categoria ??
    item.Category ??
    item.Categoria ??
    "—";

  const price = Number(item.price ?? item.precio ?? 0);
  const desc =
    item.description ?? item.desc ?? item.detalle ?? item.details ?? "";

  return (
    <div className="container py-5" style={{ maxWidth: "900px" }}>
      <Card className="shadow-sm p-4">
        <div className="row g-4 align-items-center">
          {/* Imagen del producto */}
          <div className="col-md-6 text-center">
            <img
              src={image}
              alt={name}
              className="img-fluid rounded"
              style={{ maxHeight: "320px", objectFit: "contain" }}
            />
          </div>

          {/* Detalle de producto */}
          <div className="col-md-6">
            <h2>{name}</h2>
            <Badge bg="secondary" className="mb-2">
              {category}
            </Badge>
            <p className="text-muted">{desc}</p>
            <h4 className="text-success mb-3">
              ₡{price.toLocaleString("es-CR")}
            </h4>

            {!added ? (
              <ItemCount stock={item.stock ?? 10} onAdd={handleAdd} />
            ) : (
              <Button as={Link} to="/cart" variant="outline-primary">
                Ir al carrito 🛒
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
