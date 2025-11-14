import { useEffect } from 'react'

export default function useInView(selector='.reveal', options={}){
  useEffect(()=>{
    const els = document.querySelectorAll(selector)
    if(!els.length) return

    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('in-view')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.2, rootMargin: '80px', ...options })

    els.forEach(el=> io.observe(el))
    return ()=> io.disconnect()
  }, [selector, options])
}
