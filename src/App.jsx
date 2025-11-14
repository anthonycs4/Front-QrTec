import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import About from './pages/About.jsx'   // 👈
import AuthRegister from './pages/AuthRegister.jsx'
import AuthLogin from './pages/AuthLogin.jsx'

export default function App(){
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/producto/:id" element={<ProductDetail />} />
                <Route path="/sobre-nosotros" element={<About />} />   {/* 👈 */}
<Route path="/registrarme" element={<AuthRegister />} />
        <Route path="/ingresar" element={<AuthLogin />} />
      </Routes>
      <Footer />
    </>
  )
}
