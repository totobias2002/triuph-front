import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { popups } from '../data/popups'
import { vigente, wa } from '../lib'

// Se muestran una vez por carga de la pagina: al volver a entrar (o recargar) aparecen de nuevo
export default function PopupManager() {
  const { pathname } = useLocation()
  const [cola, setCola] = useState(() => popups.filter((p) => p.activo && vigente(p.desde, p.hasta)))
  // Entra un momento despues, para que primero se vea la pagina
  const [lista, setLista] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLista(true), 900)
    return () => clearTimeout(t)
  }, [])
  const p = lista ? cola[0] : undefined
  const cerrar = () => setCola((c) => c.slice(1))
  useEffect(() => {
    if (!p || pathname !== '/') return
    const k = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  if (!p || pathname !== '/') return null
  const esInterno = p.boton?.href?.startsWith('/')
  return (
    <div className={p.soloImagen ? 'pop-bg pop-suave' : 'pop-bg'} onClick={cerrar} role="dialog" aria-modal="true" aria-label={p.titulo}>
      <div className={p.soloImagen ? 'pop pop-img' : 'pop'} onClick={(e) => e.stopPropagation()}>
        <button className="pop-x" onClick={cerrar} aria-label="Cerrar">×</button>
        {p.imagen && <img src={p.imagen} alt={p.titulo} />}
        {p.soloImagen && p.consulta && <a className="pop-cta" href={wa(p.consulta, p.numero)} target="_blank" rel="noreferrer" onClick={cerrar}>Consultar por WhatsApp</a>}
        {!p.soloImagen && <div className="pop-b">
          <h3>{p.titulo}</h3>
          {p.texto && <p>{p.texto}</p>}
          {p.boton && (esInterno
            ? <Link className="btn" to={p.boton.href} onClick={cerrar}>{p.boton.texto}</Link>
            : <a className="btn" href={p.boton.href} target="_blank" rel="noreferrer" onClick={cerrar}>{p.boton.texto}</a>)}
        </div>}
      </div>
    </div>
  )
}
