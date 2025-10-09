// src/components/ItemList.jsx
import { Container, Card, Badge, Button, Spinner, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function ItemList({ items, texto, loading, error }) {
  const currency = new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC' })
  const { addToCart } = useCart()

  // --- utilidades de normalización ---
  const normalizeKey = (k) =>
    String(k).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim()

  // busca una propiedad en obj tolerando mayúsculas, acentos y espacios
  const pickSmart = (obj, ...aliases) => {
    if (!obj || typeof obj !== 'object') return undefined
    const table = Object.keys(obj).reduce((acc, k) => {
      acc[normalizeKey(k)] = k
      return acc
    }, {})
    for (const alias of aliases) {
      const norm = normalizeKey(alias)
      if (table[norm] !== undefined) return obj[table[norm]]
    }
    // fallback directo en caso de coincidencia exacta
    for (const alias of aliases) if (obj[alias] !== undefined) return obj[alias]
    return undefined
  }

  const handleAddToCart = (rawProduct) => {
    // Normaliza antes de agregar
    const product = {
      ...rawProduct,
      name:
        pickSmart(rawProduct, 'name', 'title', 'Nombre', 'producto', 'productName') ??
        'Producto',
      image:
        pickSmart(rawProduct, 'image', 'imageUrl', 'img', 'thumbnail', 'picture', 'foto') ??
        'https://via.placeholder.com/600x400?text=Sin+imagen',
      category:
        pickSmart(
          rawProduct,
          'category',
          'categoria',
          'categoría',
          'Category',
          'Categoria',
          'Categoría',
          'type',
          'tag',
          'genre',
          'cat'
        ) ?? '—',
      price: Number(pickSmart(rawProduct, 'price', 'precio', 'amount', 'cost')) || 0,
      description: pickSmart(rawProduct, 'description', 'desc', 'detalle', 'details') ?? '',
    }

    addToCart(product)
  }

  if (loading) {
    return (
      <Container className="d-flex justify-content-center py-5">
        <Spinner animation="border" role="status" />
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-4" style={{ marginTop: '96px' }}>
        <Alert variant="danger" className="mb-0">Error: {error}</Alert>
      </Container>
    )
  }

  return (
    <div
      className="py-4"
      style={{
        marginTop: '96px',
        maxWidth: 'var(--container)',
        margin: '96px auto 56px',
        padding: '0 16px',
      }}
    >
      {texto && <h2 className="mb-4 text-center">{texto}</h2>}

      {items.length ? (
        <div className="d-flex flex-wrap justify-content-center gap-3" style={{ maxWidth: '100%' }}>
          {items.map((p) => {
            // ---- normalización por tarjeta ----
            const name = String(
              pickSmart(p, 'name', 'title', 'Nombre', 'producto', 'productName') ?? 'Producto'
            ).trim()

            const image =
              pickSmart(p, 'image', 'imageUrl', 'img', 'thumbnail', 'picture', 'foto') ??
              'https://via.placeholder.com/600x400?text=Sin+imagen'

            let rawCategory = pickSmart(
              p,
              'category',
              'categoria',
              'categoría',
              'Category',
              'Categoria',
              'Categoría',
              'type',
              'tag',
              'genre',
              'cat'
            )

            // si viene como array/obj, lo convertimos a string amigable
            if (Array.isArray(rawCategory)) rawCategory = rawCategory.join(', ')
            if (rawCategory && typeof rawCategory === 'object') {
              rawCategory = rawCategory.name ?? rawCategory.label ?? JSON.stringify(rawCategory)
            }

            const category = (rawCategory ? String(rawCategory).trim() : '—') || '—'

            const price = Number(pickSmart(p, 'price', 'precio', 'amount', 'cost')) || 0
            const desc = String(pickSmart(p, 'description', 'desc', 'detalle', 'details') ?? '').trim()

            return (
              <div key={p.id} style={{ width: '280px', maxWidth: '100%' }} className="d-flex">
                <Card className="h-100 product-card w-100">
                  {/* Imagen enlazada al detalle */}
                  <Link to={`/item/${p.id}`}>
                    <Card.Img variant="top" src={image} alt={name} className="product-img" />
                  </Link>

                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex align-items-start justify-content-between">
                      {/* Título enlazado al detalle */}
                      <Card.Title className="h6 mb-1">
                        <Link to={`/item/${p.id}`} className="text-decoration-none text-dark">
                          {name}
                        </Link>
                      </Card.Title>
                      <Badge bg="secondary" className="badge-cat">{category || '—'}</Badge>
                    </div>

                    <Card.Text className="mt-2 mb-3 text-muted small">
                      {desc ? `${desc.slice(0, 70)}${desc.length > 70 ? '…' : ''}` : '—'}
                    </Card.Text>

                    <div className="mt-auto d-flex align-items-center justify-content-between">
                      <span className="price">{currency.format(price)}</span>
                      <Button
                        size="sm"
                        variant="success"
                        className="d-flex align-items-center gap-1"
                        onClick={() => handleAddToCart({ ...p, name, image, category, price })}
                      >
                        <i className="bi bi-cart-plus"></i> Agregar
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="empty text-center py-5">No hay productos para esta categoría.</p>
      )}
    </div>
  )
}
