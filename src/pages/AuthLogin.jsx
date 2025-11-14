// src/pages/AuthLogin.jsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function AuthLogin(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const validate = ()=>{
    if(!email || !password) { setError('Completa correo y contraseña'); return false }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Correo inválido'); return false }
    setError('')
    return true
  }

  const onSubmit = (e)=>{
    e.preventDefault()
    if(!validate()) return
    setSubmitting(true)
    // Integrar backend aquí
    setTimeout(()=>{
      setSubmitting(false)
      navigate('/', { replace:true })
    }, 600)
  }

  return (
    <main className="section auth-page">
      <div className="auth-card">
        <h1>Ingresar</h1>
        <p className="muted">Bienvenido de vuelta.</p>

        <form onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Correo</label>
            <input id="email" type="email" placeholder="tucorreo@ejemplo.com"
                   value={email} onChange={(e)=> setEmail(e.target.value)} autoComplete="email" />
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <div className="password-wrap">
              <input id="password" type={showPwd ? 'text' : 'password'}
                     placeholder="Tu contraseña"
                     value={password} onChange={(e)=> setPassword(e.target.value)}
                     autoComplete="current-password" />
              <button type="button" className="eye" onClick={()=> setShowPwd(s=>!s)} aria-label="Mostrar u ocultar contraseña">
                {showPwd ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <div className="error" role="alert">{error}</div>}

          <button className="btn auth-submit" disabled={submitting}>
            {submitting ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="auth-alt">
          <span>¿Aún no tienes cuenta?</span> <Link to="/registrarme">Crear cuenta</Link>
        </div>
      </div>
    </main>
  )
}
