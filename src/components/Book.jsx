import { useEffect, useRef } from 'react'

// Book en carrusel infinito: pasa solo y de a poco, se frena con el mouse encima o al tocarlo, y se puede arrastrar con la manito.
// Las fotos se repiten 5 veces (alcanza para pantallas anchas) y se vuelve al medio sin que se note; quedan escalonadas (una arriba, una abajo).
export default function Book({ fotos, alt }) {
  const ref = useRef(null)
  const pausa = useRef(false)
  const arrastre = useRef(null)
  const n = fotos.length
  useEffect(() => {
    const t = ref.current
    if (!t) return undefined
    const reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ancho = () => (t.children[0] ? t.children[0].offsetWidth + parseFloat(getComputedStyle(t).columnGap || 0) : 0)
    let pos = 0
    let ultimo = 0
    let previo = performance.now()
    let raf = 0
    const centrar = () => { const w = ancho(); if (w) { pos = n * w * 1.5; t.scrollLeft = pos; ultimo = t.scrollLeft } }
    const paso = (ahora) => {
      raf = requestAnimationFrame(paso)
      const w = ancho()
      const dt = Math.min(ahora - previo, 64) / 1000
      previo = ahora
      if (!w) return
      const bloque = n * w
      if (Math.abs(t.scrollLeft - ultimo) > 1.5) pos = t.scrollLeft
      else if (!pausa.current && !document.hidden && !reducido) pos += 40 * dt
      if (pos < bloque) pos += bloque
      else if (pos >= bloque * 2) pos -= bloque
      if (Math.abs(pos - t.scrollLeft) >= 0.5 || !pausa.current) t.scrollLeft = pos
      ultimo = t.scrollLeft
    }
    centrar()
    raf = requestAnimationFrame(paso)
    window.addEventListener('resize', centrar)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', centrar) }
  }, [n])
  const inicio = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    arrastre.current = { x: e.clientX }
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.classList.add('arrastrando')
  }
  const mover = (e) => {
    const a = arrastre.current
    if (!a) return
    e.currentTarget.scrollLeft -= e.clientX - a.x
    a.x = e.clientX
  }
  const fin = (e) => {
    if (!arrastre.current) return
    arrastre.current = null
    e.currentTarget.classList.remove('arrastrando')
  }
  return (
    <div className="book-g" ref={ref} onMouseEnter={() => { pausa.current = true }} onMouseLeave={() => { pausa.current = false }}
      onPointerDown={(e) => { pausa.current = true; inicio(e) }} onPointerUp={(e) => { pausa.current = false; fin(e) }} onPointerCancel={fin} onPointerMove={mover}>
      {[...fotos, ...fotos, ...fotos, ...fotos, ...fotos].map((src, i) => (
        <figure key={i} className="book-f"><img src={src} alt={alt} loading="eager" draggable="false" /></figure>
      ))}
    </div>
  )
}
