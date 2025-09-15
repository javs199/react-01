import ItemCount from './ItemCount'
import { Badge } from 'react-bootstrap'

export default function ItemDetail({ item }) {
  const currency = new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC' })

  return (
    <div className="main container">
      <div className="row g-4 align-items-start">
        <div className="col-12 col-md-6">
          <img
            src={item.images?.[0] || item.thumbnail}
            alt={item.title}
            className="img-fluid rounded border"
            style={{ objectFit: 'cover', width: '100%', maxHeight: 420 }}
          />
        </div>

        <div className="col-12 col-md-6">
          <div className="d-flex align-items-center gap-2 mb-1">
            <h1 className="h4 mb-0">{item.title}</h1>
            <Badge bg="secondary" className="badge-cat">{item.category}</Badge>
          </div>
          <p className="text-muted small mb-2">ID: {item.id}</p>

          <p className="mb-3" style={{ lineHeight: 1.6 }}>
            {item.description}
          </p>

          <h3 className="price mt-2 mb-3">{currency.format(item.price)}</h3>

          <ItemCount
            initial={1}
            stock={item.stock ?? 10}
            onAdd={(qty) =>
              alert(`Agregado ${qty} unidad(es) de "${item.title}" al carrito (placeholder)`)
            }
          />
        </div>
      </div>
    </div>
  )
}
