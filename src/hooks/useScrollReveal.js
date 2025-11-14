import { useEffect } from 'react'

export default function useScrollReveal(selector='.reveal', options={}){
  useEffect(()=>{
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const els = document.querySelectorAll(selector)
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('revealed')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '80px', ...options })

    els.forEach(el=> io.observe(el))
    return ()=> io.disconnect()
  }, [selector, options])
}
