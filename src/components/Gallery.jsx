import React from 'react'
import gallery from '../data/gallery.json'

export default function Gallery(){
  return (
    <section id="galeria" className="section">
      <h3>Clientes felices</h3>
      <div className="gallery">
        {gallery.map((g,i)=>(
          <img key={i} src={g.image} alt={g.caption || `Cliente ${i+1}`} title={g.caption || ''}/>
        ))}
      </div>
    </section>
  )
}
