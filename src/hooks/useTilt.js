import { useRef, useEffect } from 'react'

export default function useTilt(max=6){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current
    if(!el) return
    const onMove = (e)=>{
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const rx = ((y / r.height) - 0.5) * -max
      const ry = ((x / r.width) - 0.5) *  max
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`
    }
    const reset = ()=> {
      el.style.transform = ''
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', reset)
    return ()=> {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', reset)
    }
  }, [max])
  return ref
}
