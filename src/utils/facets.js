export function getFacetValues(products){
  const brandSet = new Set()
  const catSet = new Set()
  for(const p of products){
    if(p.brand) brandSet.add(String(p.brand))
    if(p.category) catSet.add(String(p.category))
  }
  const brands = Array.from(brandSet).sort((a,b)=> a.localeCompare(b))
  const categories = Array.from(catSet).sort((a,b)=> a.localeCompare(b))
  return { brands, categories }
}
