import React from 'react'
import site from '../data/site.json'

export default function Footer(){
  return (
    <footer id="contacto">
      <div>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</div>
      <div>{site.footerNote}</div>
    </footer>
  )
}
