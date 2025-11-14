import React, { useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import productsData from '../data/products.json'
import ProductGrid from '../components/ProductGrid.jsx'

function unifyImages(p){
  if(Array.isArray(p.images)) return p.images
  if(Array.isArray(p.image)) return p.image
  if(p.image) return [p.image]
  return ['/placeholder.png']
}

export default function ProductDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const product = productsData.find(p => p.id === id)

  if(!product){
    return (
      <section className="section">
        <p>Producto no encontrado.</p>
        <button className="btn" onClick={()=> navigate(-1)}>Volver</button>
      </section>
    )
  }

  const imgs = unifyImages(product)
  const [idx, setIdx] = useState(0)

  const related = useMemo(()=>{
    // por marca o por tags en común
    const base = productsData.filter(p => p.id !== product.id)
    const sameBrand = base.filter(p => p.brand === product.brand)
    if (sameBrand.length >= 4) return sameBrand.slice(0, 8)
    // si hay pocos por marca, mezcla por tags
    const tagSet = new Set((product.tags || []).map(t => t.toLowerCase()))
    const byTags = base.filter(p => (p.tags || []).some(t => tagSet.has(t.toLowerCase())))
    const mix = [...sameBrand, ...byTags].filter((p, i, arr)=> arr.findIndex(x=>x.id===p.id)===i)
    return mix.slice(0, 8)
  }, [product])

  return (
    <>
      <section className="section">
        <button className="btn" onClick={()=> navigate(-1)}>&larr; Volver</button>
      </section>

      <section className="section product-detail">
        <div className="pd-media">
          <div className="pd-main">
            <img src={imgs[idx]} alt={`${product.name} - ${idx+1}`} />
          </div>
          {imgs.length > 1 && (
            <div className="pd-thumbs">
              {imgs.map((src, i)=>(
                <button
                  key={i}
                  className={`pd-thumb ${i===idx?'active':''}`}
                  onClick={()=> setIdx(i)}
                  aria-label={`Imagen ${i+1}`}
                >
                  <img src={src} alt={`thumb ${i+1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pd-info">
          <span className="badge">{product.brand}</span>
          <h1 className="pd-title">{product.name}</h1>
          <div className="pd-price">S/ {Number(product.price).toFixed(2)}</div>

          <p className="pd-desc">{product.description}</p>

          {Array.isArray(product.tags) && product.tags.length>0 && (
            <div className="pd-tags">
              {product.tags.map((t,i)=>(
                <span className="tag" key={i}>{t}</span>
              ))}
            </div>
          )}

          {/* Aquí podrías poner botones de WhatsApp o contacto */}
          <div className="pd-ctas">
            <a className="btn" href={`https://wa.me/51999999999?text=Hola,%20me%20interesa:%20${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer">
              Consultar por WhatsApp
            </a>
            <Link className="btn" to="/">Volver al inicio</Link>
          </div>
        </div>
      </section>

      {related.length>0 && (
        <section className="section">
          <h3>Productos relacionados</h3>
          <ProductGrid items={related} />
        </section>
      )}
    </>
  )
}
