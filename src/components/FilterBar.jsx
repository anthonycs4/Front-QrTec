import React, { useMemo, useState } from 'react'
import { getFacetValues } from '../utils/facets'

export default function FilterBar({
  products,
  selectedBrands, setSelectedBrands,
  selectedCategories, setSelectedCategories,
  onClear
}){
  const { brands, categories } = useMemo(()=> getFacetValues(products), [products])
  const [brandSearch, setBrandSearch] = useState('')

  const filteredBrands = useMemo(()=>{
    const q = brandSearch.trim().toLowerCase()
    return !q ? brands : brands.filter(b => b.toLowerCase().includes(q))
  }, [brandSearch, brands])

  const toggleCategory = (c)=>{
    const next = new Set(selectedCategories)
    next.has(c) ? next.delete(c) : next.add(c)
    setSelectedCategories(next)
  }

  const toggleBrand = (b)=>{
    const next = new Set(selectedBrands)
    next.has(b) ? next.delete(b) : next.add(b)
    setSelectedBrands(next)
  }

  return (
    <div className="filterbar">
      <div className="filterbar-head">
        <button className="link" onClick={onClear}>Limpiar filtros</button>
      </div>

      <div className="filterbar-inner">
        {/* Lado categorías */}
        <div className="fb-col">
          <div className="fb-title">Categorías</div>
          <div className="chips">
            {categories.map(c => (
              <button
                key={c}
                className={`chip ${selectedCategories.has(c) ? 'active' : ''}`}
                onClick={()=> toggleCategory(c)}
              >
                {c}
              </button>
            ))}
            {categories.length===0 && <div className="muted">Sin categorías</div>}
          </div>
        </div>

        {/* Divider central difuminado */}
        <div className="fb-divider" aria-hidden="true" />

        {/* Lado marcas */}
        <div className="fb-col">
          <div className="fb-title">Marcas</div>
          {/* <input
            className="filter-search"
            placeholder="Buscar marca..."
            value={brandSearch}
            onChange={e=> setBrandSearch(e.target.value)}
          /> */}
          <div className="chips l">
            {filteredBrands.map(b => (
              <button
                key={b}
                className={`chip ${selectedBrands.has(b) ? 'active' : ''}`}
                onClick={()=> toggleBrand(b)}
                title={b}
              >
                {b}
              </button>
            ))}
            {filteredBrands.length===0 && <div className="muted">No hay marcas con ese texto</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
