import { useState } from "react";
import { Button } from "react-bootstrap";

export default function ItemCount({ stock, onAdd }) {
  const [count, setCount] = useState(1);

  const increment = () => setCount((c) => (c < stock ? c + 1 : c));
  const decrement = () => setCount((c) => (c > 1 ? c - 1 : c));

  return (
    <div className="d-flex align-items-center gap-2">
      <Button variant="outline-secondary" onClick={decrement}>-</Button>
      <span style={{ minWidth: "2rem", textAlign: "center" }}>{count}</span>
      <Button variant="outline-secondary" onClick={increment}>+</Button>
      <Button
        variant="success"
        className="ms-2"
        onClick={() => onAdd(count)}
        disabled={stock <= 0}
      >
        Agregar
      </Button>
    </div>
  );
}
