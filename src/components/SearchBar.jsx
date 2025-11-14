import React from 'react'

export default function SearchBar({query, setQuery}){
  return (
    <div className="search">
      <input
        value={query}
        onChange={(e)=> setQuery(e.target.value)}
        placeholder="Busca por marca, tipo o atributos (ej. “apple”, “xiaomi”, “45 w”, “cargador”)..."
        aria-label="Buscar productos"
      />
      
    </div>
  )
}
