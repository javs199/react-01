import { useEffect, useState } from 'react'

export default function ItemCount({ initial = 1, stock = 0, onAdd }) {
  const [count, setCount] = useState(initial);
  useEffect(() => { setCount(initial) }, [initial]);
  const dec = () => setCount(c => Math.max(1, c - 1));
  const inc = () => setCount(c => Math.min(stock, c + 1));
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <button className="btn btn-outline-secondary" onClick={dec} disabled={count <= 1}>-</button>
      <strong>{count}</strong>
      <button className="btn btn-outline-secondary" onClick={inc} disabled={count >= stock}>+</button>
      <button className="btn btn-primary" onClick={() => onAdd?.(count)} disabled={stock === 0}>
        Agregar al carrito
      </button>
      <span className="text-muted" style={{ fontSize: 12 }}>Stock: {stock}</span>
    </div>
  )
}
