import { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";

export default function CheckoutForm({ onConfirm, loading }) {
  const [values, setValues] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValues(v => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, phone } = values;
    if (!name || !email || !phone) {
      setError("Completá todos los campos.");
      return;
    }
    // validación simple de email
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Email inválido.");
      return;
    }
    try {
      await onConfirm(values);
    } catch (err) {
      setError(err.message || "Error al procesar la orden");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          name="name"
          placeholder="Tu nombre"
          value={values.name}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          name="email"
          type="email"
            placeholder="tu@correo.com"
          value={values.email}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Teléfono</Form.Label>
        <Form.Control
          name="phone"
          placeholder="+506 8888 8888"
          value={values.phone}
          onChange={handleChange}
        />
      </Form.Group>

      <div className="d-flex justify-content-end">
        <Button type="submit" variant="success" disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : "Confirmar compra"}
        </Button>
      </div>
    </Form>
  );
}
