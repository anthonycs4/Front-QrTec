import React, { useEffect, useMemo, useState } from 'react'
import BrandMarquee from '../components/BrandMarquee.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import Gallery from '../components/Gallery.jsx'
import FilterBar from '../components/FilterBar.jsx'
import productsData from '../data/products.json' // o .mjs si usas new URL
import useDebounce from '../hooks/useDebounce.js'
import { matchProduct, sortProducts } from '../utils/search.js'

const PAGE_SIZE = 8

export default function Home(){
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 250)
  const [limit, setLimit] = useState(PAGE_SIZE)

  const [selectedBrands, setSelectedBrands] = useState(new Set())
  const [selectedCategories, setSelectedCategories] = useState(new Set())

  const clearAll = ()=>{
    setSelectedBrands(new Set())
    setSelectedCategories(new Set())
    setQuery('')
    setLimit(PAGE_SIZE)
  }

  useEffect(()=>{ setLimit(PAGE_SIZE) }, [debounced, selectedBrands, selectedCategories])

  // 1) texto
  const matchedByText = useMemo(()=>{
    return productsData.filter(p => matchProduct(p, debounced))
  }, [debounced])

  // 2) facetas
  const matchedByFacets = useMemo(()=>{
    return matchedByText.filter(p=>{
      const brandOk = selectedBrands.size === 0 || selectedBrands.has(p.brand)
      const catOk = selectedCategories.size === 0 || selectedCategories.has(p.category)
      return brandOk && catOk
    })
  }, [matchedByText, selectedBrands, selectedCategories])

  // 3) orden/paginación
  const filtered = useMemo(()=> sortProducts(matchedByFacets), [matchedByFacets])
  const visible = filtered.slice(0, limit)

  useEffect(()=>{
    const onKey = (e)=>{
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault()
        const el = document.querySelector('input[aria-label="Buscar productos"]')
        if(el){ el.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[])

  return (
    <>
      <section className="hero" id="inicio">
        <h2>Todo en tecnología, en un solo lugar</h2>
        <p>Celulares, cargadores 45 W, audífonos, tablets, laptops, cases y más — Apple, Samsung, Xiaomi, Honor, HP y todas las marcas.</p>
        <SearchBar query={query} setQuery={setQuery}/>
        <BrandMarquee />
      </section>

      <section id="productos" className="section">
        {/* 👉 NUEVA BANDA DE FILTROS FULL-WIDTH */}
        <FilterBar
          products={productsData}
          selectedBrands={selectedBrands} setSelectedBrands={setSelectedBrands}
          selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories}
          onClear={clearAll}
        />

        <div className="controls">
          <div className="count">
            <span>Mostrando </span>
            <strong>{Math.min(limit, filtered.length)}</strong>
            <span> de </span>
            <strong>{filtered.length}</strong>
            <span> productos</span>
            {debounced?.trim() ? <span> (busca: “{debounced}”)</span> : null}
            {(selectedBrands.size>0 || selectedCategories.size>0) && (
              <span> · filtros activos</span>
            )}
          </div>
          <div>
            <button
              className="btn"
              disabled={limit >= filtered.length}
              onClick={()=> setLimit(x => Math.min(x + PAGE_SIZE, filtered.length))}
            >
              Mostrar más
            </button>
          </div>
        </div>

        <ProductGrid items={visible} />
      </section>

      <Gallery />
    </>
  )
}
