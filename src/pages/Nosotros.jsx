import { useEffect, useState } from 'react'

// "Quienes somos" en una sola pantalla: texto de Grupo Jack (docx 2026-11-17) y muro con TODAS las fotos del salon.
// Fotos en /public/img/salon/: N.jpg (grande) y N-min.jpg (la del muro). Cada dato es [N, ancho, alto].
const FOTOS = [
  [1, 1600, 1200], [2, 1600, 1200], [3, 1600, 1200], [4, 1600, 1200], [5, 1600, 1200], [6, 1600, 1200],
  [7, 1600, 1200], [8, 1600, 1200], [9, 1600, 1200], [10, 1066, 1600], [11, 1066, 1600], [12, 1066, 1600],
  [13, 1066, 1600], [14, 1066, 1600], [15, 1600, 1066], [16, 1600, 1066], [17, 1066, 1600], [18, 1066, 1600],
  [19, 1600, 1066], [20, 1066, 1600], [21, 1600, 1066], [22, 1600, 1066], [23, 1600, 1066], [24, 1066, 1600],
  [25, 1600, 1066], [26, 1066, 1600], [27, 1066, 1600], [28, 1066, 1600], [29, 1066, 1600], [30, 1600, 1066],
]
// reparte las fotos en n columnas de alto parecido
const repartir = (n) => {
  const cols = Array.from({ length: n }, () => ({ alto: 0, fotos: [] }))
  FOTOS.forEach((f) => {
    const c = cols.reduce((menor, x) => (x.alto < menor.alto ? x : menor))
    c.fotos.push(f)
    c.alto += f[2] / f[1]
  })
  return cols.map((c) => c.fotos)
}
const cuantas = () => (window.innerWidth <= 820 ? 3 : 5)
const TODAS = FOTOS.map(([n]) => n)
const ALT = 'Salón Triumph Puerto Madero'
const mover = (n, d) => TODAS[(TODAS.indexOf(n) + d + TODAS.length) % TODAS.length]

export default function Nosotros() {
  const [abierta, setAbierta] = useState(null)
  const [n, setN] = useState(cuantas)
  useEffect(() => {
    const medir = () => setN(cuantas())
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])
  const columnas = repartir(n)
  const ir = (d) => setAbierta((n) => mover(n, d))
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') setAbierta(null)
      if (e.key === 'ArrowRight') setAbierta((n) => (n === null ? n : mover(n, 1)))
      if (e.key === 'ArrowLeft') setAbierta((n) => (n === null ? n : mover(n, -1)))
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [])

  return (
    <section className="qs">
      <div className="qs-muro">
        {columnas.map((col, c) => (
          <div key={c} className="qs-col">
            {/* la lista va dos veces para que el movimiento no tenga corte */}
            <div className="qs-cinta">
              {[...col, ...col].map(([n, w, h], i) => (
                <button key={i} type="button" onClick={() => setAbierta(n)} aria-label="Ver foto en grande" tabIndex={i < col.length ? 0 : -1}>
                  <img src={`/img/salon/${n}-min.jpg`} width={w} height={h} alt={ALT} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="qs-txt">
        <h1>¿Quiénes somos?</h1>
        <p className="qs-lema">Grupo Jack es MOVILIDAD.</p>
        <p>Iniciamos nuestro camino en 1983 con BS AS CARS que rápidamente se transformó en sinónimo de AUTOS USADOS PREMIUM.</p>
        <p className="qs-largo">Actualmente gestionamos concesionarios oficiales de 13 marcas de autos y camiones: Peugeot, Fiat, Renault, Kia, Citroën, Jeep, RAM, DS, Fotón, Zanella, Mitsubishi, DFSK y BYD.</p>
        <p className="qs-largo">Y también tenemos 11 concesionarios oficiales de diferentes marcas de motos: Triumph, Kawasaki, Bajaj, Corven, Kymco, CF Moto, Vespa, Piaggio, Moto Guzzi y Aprilia.</p>
        <p className="qs-largo">Ofrecemos a nuestros Clientes los más altos estándares de calidad en los servicios de ventas, postventa, accesorios y repuestos.</p>
        <p className="qs-largo">Contamos con más de 600 colaboradores que con su profesionalismo y dedicación nos ayudan a cumplir con todos los objetivos propuestos.</p>
        <p><b>Somos GRUPO JACK, somos MOVILIDAD… ¡y VAMOS POR MÁS!</b></p>
        <img src="/img/logo-grupo-jack-blanco.png" alt="Grupo Jack" />
      </div>

      {abierta !== null && (
        <div className="qs-visor" role="dialog" aria-modal="true" onClick={() => setAbierta(null)}>
          <img src={`/img/salon/${abierta}.jpg`} alt={ALT} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="car-a prev" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); ir(-1) }}>‹</button>
          <button type="button" className="car-a next" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); ir(1) }}>›</button>
          <button type="button" className="qs-x" aria-label="Cerrar">×</button>
          <span>{TODAS.indexOf(abierta) + 1} / {TODAS.length}</span>
        </div>
      )}
    </section>
  )
}
