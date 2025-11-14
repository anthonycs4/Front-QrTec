import { useEffect } from 'react'

const clamp = (n, a, b) => Math.max(a, Math.min(b, n))
const ease = t => t * (2 - t) // ease-out simple

export default function useScrollFadeSections(selector='.fs-section'){
  useEffect(()=>{
    const sections = Array.from(document.querySelectorAll(selector))
    if (!sections.length) return

    const onScroll = ()=>{
      const vh = window.innerHeight
      sections.forEach(sec=>{
        const r = sec.getBoundingClientRect()
        const center = r.top + r.height / 2
        const d = Math.abs(center - vh/2)          // distancia al centro de viewport
        const raw = 1 - d / (vh * 0.5)              // 1 en centro, 0 en bordes
        const p = ease(clamp(raw, 0, 1))            // progreso [0..1] con easing

        // exponemos la variable CSS --p para animaciones dependientes
        sec.style.setProperty('--p', String(p))

        // opcional: opacidad global de la sección (crossfade)
        sec.style.opacity = p
        // pointer-events: sólo cuando visible
        sec.style.pointerEvents = p > 0.05 ? 'auto' : 'none'
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return ()=>{
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [selector])
}
