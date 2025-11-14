import React, { useMemo, useState } from 'react'
import { getFacetValues } from '../utils/facets'

export default function Filters({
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

  const toggleBrand = (b)=>{
    const next = new Set(selectedBrands)
    next.has(b) ? next.delete(b) : next.add(b)
    setSelectedBrands(next)
  }
  const toggleCategory = (c)=>{
    const next = new Set(selectedCategories)
    next.has(c) ? next.delete(c) : next.add(c)
    setSelectedCategories(next)
  }

  return (
    <aside className="filters">
      <div className="filters-head">
        <h4>Filtrar</h4>
        <button className="link" onClick={onClear}>Limpiar</button>
      </div>

      <div className="filter-block">
        <div className="filter-title">Categorías</div>
        <div className="chips">
          {categories.map(c=>(
            <button
              key={c}
              className={`chip ${selectedCategories.has(c) ? 'active' : ''}`}
              onClick={()=> toggleCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-block">
        <div className="filter-title">Marcas</div>
        <input
          className="filter-search"
          placeholder="Buscar marca..."
          value={brandSearch}
          onChange={e=> setBrandSearch(e.target.value)}
        />
        <div className="checklist">
          {filteredBrands.map(b=>(
            <label key={b} className="checkline">
              <input
                type="checkbox"
                checked={selectedBrands.has(b)}
                onChange={()=> toggleBrand(b)}
              />
              <span>{b}</span>
            </label>
          ))}
          {filteredBrands.length === 0 && (
            <div className="muted">Sin resultados</div>
          )}
        </div>
      </div>
    </aside>
  )
}
