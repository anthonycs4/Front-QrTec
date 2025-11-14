import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ p }) {
  const firstImage =
    (Array.isArray(p.images) && p.images[0]) ||
    (Array.isArray(p.image) && p.image[0]) ||
    p.image ||
    '/placeholder.png' 

  return (
    <article className="card">
      <Link to={`/producto/${p.id}`} className="card-link" aria-label={`Ver ${p.name}`}>
        <img className="thumb" src={firstImage} alt={p.name}/>
      </Link>
      <div className="meta">
        <span className="badge">{p.brand}</span>
        <Link to={`/producto/${p.id}`} className="title-link">
          <strong className="title">{p.name}</strong>
        </Link>
        <div className="price">S/ {Number(p.price).toFixed(2)}</div>
        <div className="desc">{p.description}</div>
        <div>
          <Link className="btn" to={`/producto/${p.id}`}>Ver detalle</Link>
        </div>
      </div>
    </article>
  )
}
