// src/lib/api.js
const API = 'https://dummyjson.com';

async function http(path, params) {
  const url = new URL(path, API);
  if (params?.query) {
    Object.entries(params.query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });
  }
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    // DummyJSON devuelve JSON en error, pero por si acaso:
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `HTTP ${res.status} on ${url}`);
  }
  return res.json();
}

// Categorías: slug y name
export const getCategories = () => http('/products/categories');

// Catálogo general (con o sin categoría)
export async function getProducts({ category, limit = 12, skip = 0 } = {}) {
  if (category) {
    const json = await http(`/products/category/${category}`);
    // /products/category/:slug → { products, total, limit, skip }
    return { data: json.products, total: json.total, limit: json.limit, skip: json.skip };
  }
  const json = await http('/products', { query: { limit, skip } });
  // /products → { products, total, limit, skip }
  return { data: json.products, total: json.total, limit: json.limit, skip: json.skip };
}

// Detalle por ID
export const getProductById = (id) => http(`/products/${id}`);
