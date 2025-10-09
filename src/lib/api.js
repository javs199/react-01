// src/lib/api.js
import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
  limit as qLimit,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/db.js";

/**
 * Obtiene productos desde Firestore.
 * - Colección: "items"
 * - Campos esperados: { name, image, description, category, price, stock? }
 * - Si se pasa `category`, no aplicamos orderBy para evitar índice compuesto.
 */
export async function getProducts({ category, limit: lim = 20 } = {}) {
  const colRef = collection(db, "items");

  let qRef;
  if (category) {
    qRef = query(colRef, where("category", "==", String(category)));
  } else {
    qRef = query(colRef, orderBy("name"), qLimit(lim));
  }

  const snap = await getDocs(qRef);
  const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

  // Si había category + limit, aplicamos el límite en cliente
  return { data: category && lim ? data.slice(0, lim) : data };
}

/** Obtiene un producto por id (doc id en "items"). */
export async function getProductById(id) {
  const ref = doc(db, "items", id);
  const d = await getDoc(ref);
  return d.exists() ? { id: d.id, ...d.data() } : null;
}

/** Devuelve categorías únicas a partir de los items. Formato: [{ name, slug }] */
export async function getCategories() {
  const colRef = collection(db, "items");
  const snap = await getDocs(colRef);

  const set = new Set();
  snap.docs.forEach((d) => {
    const data = d.data();
    if (data?.category) set.add(String(data.category));
  });

  return Array.from(set).map((name) => ({ name, slug: name }));
}

/** Crea una orden de compra en "orders". */
export async function createOrder({ buyer, items, total }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("El carrito está vacío");
  }
  const payload = {
    buyer,
    items: items.map((i) => ({
      id: i.id,
      name: i.name ?? i.title ?? "Producto",
      price: Number(i.price) || 0,
      quantity: Number(i.quantity) || 1,
    })),
    total: Number(total) || 0,
    date: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, "orders"), payload);
  return ref.id;
}
