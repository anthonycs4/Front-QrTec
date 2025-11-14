import React from 'react'
import site from '../data/site.json'
import { Link } from 'react-router-dom'
export default function Header(){
  return (
    <header className="header">
      <nav className="nav">
        <div className="brand">
          <img src={site.logo} alt={site.name}/>
          <h1>{site.name}</h1>
        </div>
        <div className="navlinks">
         <Link to="/#productos">Productos</Link> {/* 👈 */}
           <Link to="/#galeria">Clientes</Link> {/* 👈 */}
                    <Link to="/sobre-nosotros">Sobre nosotros</Link> {/* 👈 */}
                     <Link to="/registrarme">Registro</Link> {/* 👈 */}
                     <Link to="/ingresar">Login</Link> {/* 👈 */}

        </div>
      </nav>
    </header>
  )
}
