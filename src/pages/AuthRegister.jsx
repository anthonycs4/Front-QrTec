import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import citiesPeru from '../data/cities-pe.js' // 👈 asegúrate de esta ruta

const initial = {
  name: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  confirmPassword: ''
}

export default function AuthRegister(){
  const [form, setForm] = useState(initial)
  const [showPwd, setShowPwd] = useState(false)
  const [showConfirmPwd, setShowConfirmPwd] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  // allCities sin flatMap (por compatibilidad total)
  const allCities = useMemo(()=>{
    const arr = []
    for (const d of citiesPeru) for (const c of d.cities) arr.push(c)
    return arr
  }, [])

  const onChange = (e)=>{
    setForm(f=>({...f, [e.target.name]: e.target.value}))
  }

  const isValidPeruPhone = (raw)=>{
    const digits = (raw || '').replace(/\D/g,'')
    if (/^9\d{8}$/.test(digits)) return true          // 9 + 8 dígitos
    if (/^51?9\d{8}$/.test(digits)) return true       // 51 9 + 8 dígitos
    return false
  }

  const validate = ()=>{
    const e = {}
    if(!form.name?.trim()) e.name = 'Ingresa tu nombre'
    if(!form.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Correo inválido'
    if(!form.phone?.trim() || !isValidPeruPhone(form.phone)) e.phone = 'Número inválido (formato Perú)'
    if(!form.city?.trim() || !allCities.includes(form.city)) e.city = 'Selecciona una ciudad'
    if((form.password || '').length < 6) e.password = 'Mínimo 6 caracteres'
    if(form.password !== form.confirmPassword) e.confirmPassword = 'Las contraseñas no coinciden'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (e)=>{
    e.preventDefault()
    if(!validate()) return
    setSubmitting(true)
    setTimeout(()=>{
      setSubmitting(false)
      navigate('/ingresar', { replace:true })
    }, 800)
  }

  return (
    <main className="section auth-page">
      <div className="auth-card">
        <h1>Crear cuenta</h1>
        <p className="muted">Regístrate para recibir atención personalizada y guardar tus favoritos.</p>

        <form onSubmit={onSubmit} noValidate>
          {/* Nombre */}
          <div className="field">
            <label htmlFor="name">Nombre</label>
            <input id="name" name="name" type="text" required
                   placeholder="Tu nombre completo"
                   value={form.name} onChange={onChange} autoComplete="name" />
            {errors.name && <div className="error">{errors.name}</div>}
          </div>

          {/* Correo */}
          <div className="field">
            <label htmlFor="email">Correo</label>
            <input id="email" name="email" type="email" required
                   placeholder="tucorreo@ejemplo.com"
                   value={form.email} onChange={onChange} autoComplete="email" />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          {/* Número */}
          <div className="field">
            <label htmlFor="phone">Número</label>
            <input id="phone" name="phone" type="tel" required
                   placeholder="+51 9xx xxx xxx"
                   value={form.phone} onChange={onChange} autoComplete="tel" />
            {errors.phone && <div className="error">{errors.phone}</div>}
          </div>

          {/* Ciudad (select) */}
          <div className="field">
            <label htmlFor="city">Ciudad</label>
            <select id="city" name="city" required
                    value={form.city} onChange={onChange}>
              <option value="" disabled>Selecciona tu ciudad</option>
              {citiesPeru.map(({ department, cities })=>(
                <optgroup key={department} label={department}>
                  {cities.map((c, i) => (
                    <option key={`${department}-${i}`} value={c}>{c}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.city && <div className="error">{errors.city}</div>}
          </div>

          {/* Contraseña */}
          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <div className="password-wrap">
              <input id="password" name="password" required
                     type={showPwd ? 'text' : 'password'}
                     placeholder="Mínimo 6 caracteres"
                     value={form.password} onChange={onChange} autoComplete="new-password" />
              <button type="button" className="eye" onClick={()=> setShowPwd(s=>!s)} aria-label="Mostrar u ocultar contraseña">
                {showPwd ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          {/* Confirmar contraseña */}
          <div className="field">
            <label htmlFor="confirmPassword">Confirmar contraseña</label>
            <div className="password-wrap">
              <input id="confirmPassword" name="confirmPassword" required
                     type={showConfirmPwd ? 'text' : 'password'}
                     placeholder="Vuelve a escribir la contraseña"
                     value={form.confirmPassword} onChange={onChange} autoComplete="new-password" />
              <button type="button" className="eye" onClick={()=> setShowConfirmPwd(s=>!s)} aria-label="Mostrar u ocultar contraseña">
                {showConfirmPwd ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
          </div>

          <button className="btn auth-submit" disabled={submitting}>
            {submitting ? 'Creando...' : 'Crear cuenta'}
          </button>
        </form>

        <div className="auth-alt">
          <span>¿Ya tienes cuenta?</span> <Link to="/ingresar">Ingresar</Link>
        </div>
      </div>
    </main>
  )
}
