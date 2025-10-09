import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../lib/api";
import ItemDetail from "./ItemDetail.jsx";

export default function ItemDetailContainer() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then((data) => setItem(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center py-5">Cargando detalle…</p>;
  if (error) return <p className="text-danger text-center py-5">Error: {error}</p>;
  if (!item) return <p className="text-center py-5">Producto no encontrado.</p>;

  return <ItemDetail item={item} />;
}
