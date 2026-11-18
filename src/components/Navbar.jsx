import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { models } from '../data/models'
import { listados as secciones } from '../data/listados'
import { modelPath } from '../lib'
import { mostrarOfertas } from '../data/dealer'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  // Donde estoy parado: resalta la seccion (Motos / Postventa) y la moto o categoria actual
  const { pathname } = useLocation()
  const enMotos = secciones.some((s) => pathname === s.to || pathname.startsWith(s.to + '/'))
  const enNos = pathname === '/nosotros'
  const enCons = pathname === '/consultas'
  const enPost = ['/service', '/accesorios-triumph', '/indumentaria'].some((r) => pathname.startsWith(r))
  const cur = (to) => (pathname === to ? 'aqui' : undefined)
  // Al tocar un link del desplegable (modelo de moto, Postventa, "Ver todas") el menu se cierra y no vuelve a abrirse
  // hasta que el mouse salga del menu y vuelva a entrar (si no, queda abierto porque el mouse sigue encima).
  const [cerrado, setCerrado] = useState(false)
  const close = () => {
    setOpen(false)
    setCerrado(true)
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur()
  }
  return (
    <header className="nav">
      <div className="nav-in">
        <Link to="/" className="logo" onClick={close}><img src="/img/logo-triumph-blanco.png" alt="Triumph" /></Link>
        <button className="burger" aria-label="Menú" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav className={(open ? 'menu open' : 'menu') + (cerrado ? ' dd-off' : '')} onMouseLeave={() => setCerrado(false)}>
          {mostrarOfertas && <NavLink to="/ofertas" className={({ isActive }) => (isActive ? 'hl active oferta-nav' : 'hl oferta-nav')} onClick={close}>Ofertas</NavLink>}
          <div className="dd dd-wide">
            <span className={enMotos ? 'dd-t aqui' : 'dd-t'}>Motos</span>
            <div className="dd-m mega">
              {secciones.map((sec) => (
                <section key={sec.cat} className="dd-sec">
                  <Link to={sec.to} className={pathname === sec.to || pathname.startsWith(sec.to + '/') ? 'dd-cat aqui' : 'dd-cat'} onClick={close}>{sec.cat}<span aria-hidden="true">Ver todas →</span></Link>
                  <div className="dd-groups">
                    {sec.grupos.map(([titulo, slugs]) => (
                      <div key={titulo} className="dd-col">
                        <span className="dd-h">{titulo}</span>
                        {slugs.map(([nombre, sl]) => {
                          const m = sl && models.find((x) => x.slug === sl)
                          return m
                            ? <Link key={nombre} to={modelPath(m)} className={cur(modelPath(m))} onClick={close}>{nombre}</Link>
                            : <span key={nombre} className="dd-sin">{nombre}</span>
                        })}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
          <div className="dd">
            <span className={enPost ? 'dd-t aqui' : 'dd-t'}>Postventa</span>
            <div className="dd-m small">
              <div className="dd-col">
                <Link to="/service" className={cur('/service')} onClick={close}>Service</Link>
                <Link to="/accesorios-triumph" className={cur('/accesorios-triumph')} onClick={close}>Repuestos y Accesorios</Link>
                <Link to="/indumentaria" className={cur('/indumentaria')} onClick={close}>Indumentaria</Link>
              </div>
            </div>
          </div>
          <NavLink to="/nosotros" className={enNos ? 'hl active' : 'hl'} onClick={close}>Nosotros</NavLink>
          <NavLink to="/consultas" className={enCons ? 'hl active' : 'hl'} onClick={close}>Consultas</NavLink>
          {/* "Contacto" y "Agendá tu Test Ride" SACADOS del menu (pedido 2026-11-13): llevaban al formulario, que esta oculto */}
        </nav>
      </div>
    </header>
  )
}
