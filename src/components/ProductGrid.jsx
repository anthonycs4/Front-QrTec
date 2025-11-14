import React from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid({items}){
  return (
    <div className="grid">
      {items.map(p => <ProductCard key={p.id} p={p} />)}
    </div>
  )
}
