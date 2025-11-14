const normalize = (s='') =>
  s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()

// Convierte texto a tokens útiles para matching
function tokenize(q){
  const norm = normalize(q)
  // reemplaza separators, une cosas como "45w", "45-watts"
  return norm
    .replace(/[\$.,/|_+()\-]+/g,' ')
    .split(/\s+/).filter(t=>t.length>0)
}

// Devuelve true si el product “coincide” con TODOS los tokens (AND)
export function matchProduct(product, query){
  const tokens = tokenize(query).filter(t => t.length >= 3) // mínimo 3 letras
  if(tokens.length === 0) return true

  const haystack = normalize(
    [
      product.name, product.brand, product.description,
      String(product.price),
      (product.tags || []).join(' ')
    ].join(' ')
  )

  return tokens.every(tok => haystack.includes(tok))
}

// Orden básico: marca > precio asc > nombre
export function sortProducts(list){
  return [...list].sort((a,b)=>{
    if(a.brand !== b.brand) return a.brand.localeCompare(b.brand)
    if(a.price !== b.price) return a.price - b.price
    return a.name.localeCompare(b.name)
  })
}
