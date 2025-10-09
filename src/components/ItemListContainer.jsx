// src/components/ItemListContainer.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../lib/api";
import ItemList from "./ItemList.jsx";

export default function ItemListContainer({ texto }) {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;
    setLoading(true); setError(null);
    getProducts({ category: categoryId, limit: 12 })
      .then(({ data }) => { if (!cancel) setItems(data); })
      .catch((e) => { if (!cancel) setError(e.message); })
      .finally(() => { if (!cancel) setLoading(false); });
    return () => { cancel = true; };
  }, [categoryId]);

  return <ItemList items={items} texto={texto} loading={loading} error={error} />;
}
