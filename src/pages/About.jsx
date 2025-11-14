import React from 'react'
import useScrollFadeSections from '../hooks/useScrollFadeSections'

// Coloca tus imágenes en /public/about/...
// /about/antoni.jpg        (sección 1 - tu foto)
// /about/tienda.jpg        (sección 2 - celulares/audífonos/etc.)
// /about/proveedores.jpg   (sección 3 - proveedores/logística)

export default function About(){
  useScrollFadeSections('.fs-section')

  return (
    <main className="about-fullpage">
      {/* ===== Sección 1: foto izq→centro, texto der→centro ===== */}
      <section className="fs-section fs-row">
        <div className="fs-media from-left">
          <img src="/about/antoni.jpg" alt="Antoni Cano" />
        </div>
        <div className="fs-info from-right">
          <h1>Hola 👋, soy <span className="highlight">Anthony Cano Sucso</span></h1>
    <h3 className="subtitle">Fundador de <span className="vrtech">QR Tech</span></h3>

    <p>
      Todo comenzó cuando tenía <strong>16 años</strong>, vendiendo un par de audífonos que le compré a mi tía con la idea de mi mamá.
      Con el tiempo fui aprendiendo, probando, reinvirtiendo y sumando más productos: cargadores, accesorios, celulares, laptops...
    </p>

    <p>
      Así nació <strong>QR Tech</strong>: una tienda creada desde la curiosidad y el gusto por la tecnología contando con el apoyo de mi familia,
      donde lo importante no es solo vender, sino ofrecer confianza y buenos productos a precios justos.
    </p>

    <p>
      Esta web es parte de ese crecimiento: un espacio para mostrar lo que hago, compartir más
      y acercar la tecnología a todos los que disfrutan tanto como yo este mundo.
    </p>

           <div className="intro-cta">
              <a
                href="https://wa.me/943974880?text=Hola,%20quiero%20saber%20más%20sobre%20VR%20Tech"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                💬 Contáctame
              </a>
            </div>
        </div>
      </section>

      {/* ===== Sección 2: imagen abajo→arriba, texto der→centro ===== */}
<section className="fs-section fs-row alt">
  <div className="fs-media from-bottom">
    <img src="/about/logo.png" alt="Nuestra tienda y catálogo" />
  </div>

  <div className="fs-info from-right">
    <h2>QR Tech</h2>
    <p className="muted">
      <strong>QR Tech</strong> es una tienda creada con la idea de acercar la tecnología a más personas.
      Nos enfocamos en ofrecer <strong>celulares</strong>, <strong>audífonos</strong>, <strong>cargadores</strong>,
      <strong> laptops</strong> y <strong>tablets</strong> con atención honesta y precios justos.
    </p>

    <div className="mv-block">
      <h3 className="mv-title">Misión</h3>
      <p className="muted">
        Hacer que la tecnología sea accesible, confiable y cercana para todos.
        Creemos que cada persona merece productos de calidad, atención transparente y asesoría real.
      </p>

      <h3 className="mv-title">Visión</h3>
      <p className="muted">
        Seguir creciendo como una tienda referente en confianza y servicio,
        construyendo una comunidad de personas que disfrutan la innovación tanto como nosotros.
      </p>
    </div>
  </div>
</section>


      {/* ===== Sección 3: imagen izq→centro, texto der→centro ===== */}
     <section className="fs-section fs-row">
  <div className="fs-media from-left">
    <img src="/about/Logistica.png" alt="Logística y proveedores" />
  </div>

  <div className="fs-info from-right">
    <h2>¿Por qué nuestros precios son bajos?</h2>
    <ul className="bullets">
      <li><strong>Sin intermediarios:</strong> compramos directamente a proveedores y distribuidores de confianza.</li>
      <li><strong>Productos que valen la pena:</strong> solo vendemos lo que realmente rinde y tiene buenas características.</li>
      <li><strong>Costos controlados:</strong> evitamos gastos innecesarios y trabajamos con envíos eficientes a todo el Perú.</li>
      <li><strong>Compras inteligentes:</strong> adquirimos en stock o bajo acuerdos que nos permiten ofrecer mejores precios.</li>
    </ul>
  </div>
</section>

    </main>
  )
}
