import React, { useEffect, useRef } from 'react'

export default function NeonGrid(){
  const ref = useRef(null)
  const rafRef = useRef(0)

  useEffect(()=> {
    const canvas = ref.current
    const ctx = canvas.getContext('2d', { alpha: true })
    let w = canvas.width = window.innerWidth
    let h = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight)
    let t = 0

    const DPR = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = w * DPR
    canvas.height = h * DPR
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.scale(DPR, DPR)

    const cols = Math.floor(w / 40) + 2
    const rows = Math.floor(h / 40) + 2
    const spacing = 40

    function draw(){
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        ctx.clearRect(0,0,w,h)
        return
      }

      t += 0.008
      ctx.clearRect(0,0,w,h)

      // Glow background
      const grad = ctx.createRadialGradient(w*0.2, h*0.1, 0, w*0.2, h*0.1, 900)
      grad.addColorStop(0, 'rgba(79,124,255,0.15)')
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0,0,w,h)

      ctx.lineWidth = 1
      for(let i=0;i<cols;i++){
        for(let j=0;j<rows;j++){
          const x = i*spacing
          const y = j*spacing
          const wave = Math.sin(i*0.6 + j*0.6 + t)*6
          const nx = x + wave
          const ny = y + Math.cos(i*0.35 + t)*4

          // puntos
          ctx.fillStyle = 'rgba(0,224,255,0.6)'
          ctx.beginPath()
          ctx.arc(nx, ny, 1.2 + Math.abs(wave)*0.05, 0, Math.PI*2)
          ctx.fill()

          // líneas horizontales suaves
          if(i < cols-1){
            const x2 = (i+1)*spacing + Math.sin((i+1)*0.6 + j*0.6 + t)*6
            const y2 = j*spacing + Math.cos((i+1)*0.35 + t)*4
            const g = ctx.createLinearGradient(nx, ny, x2, y2)
            g.addColorStop(0, 'rgba(79,124,255,0.35)')
            g.addColorStop(1, 'rgba(0,224,255,0.15)')
            ctx.strokeStyle = g
            ctx.beginPath()
            ctx.moveTo(nx, ny)
            ctx.lineTo(x2, y2)
            ctx.stroke()
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    const onResize = ()=>{
      w = window.innerWidth
      h = Math.max(window.innerHeight, document.body.scrollHeight)
      canvas.width = w * DPR
      canvas.height = h * DPR
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.scale(DPR, DPR)
    }

    draw()
    window.addEventListener('resize', onResize)
    return ()=> {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
    }
  },[])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position:'fixed', inset:0, zIndex:0, pointerEvents:'none', opacity:.7
      }}
    />
  )
}
