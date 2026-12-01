import { Link } from 'react-router-dom'
import { dealer, mostrarContacto } from '../data/dealer'
import { wa } from '../lib'

const YEAR = new Date().getFullYear()

const IcoWa = () => <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.02-.2-.31a8.2 8.2 0 1 1 6.95 3.83Zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.23-.16-.48-.28Z" /></svg>
const IcoIg = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
const IcoFb = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" /></svg>

export default function Footer() {
  return (
    <>
      {/* Boton flotante de WhatsApp en todas las paginas (pedido de la agencia 2026-11-17) */}
      {mostrarContacto && (
        <a className="wapp" href={wa('Hola! Quiero hacer una consulta', dealer.tallerWhatsapp)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <IcoWa /><span className="wapp-t">WhatsApp</span>
        </a>
      )}
      <footer className="foot">
        <div className="foot-in">
          <div className="foot-brand">
            <img src="/img/logo-pua-blanco.png" alt="Triumph" className="foot-logo" />
          </div>
          <div>
            <h4>Motocicletas</h4>
            <Link to="/classics">Classics</Link><Link to="/roadsters">Roadsters</Link><Link to="/adventure">Adventure</Link>
          </div>
          <div>
            <h4>Postventa</h4>
            <Link to="/service">Service</Link><Link to="/accesorios-triumph">Repuestos y Accesorios</Link><Link to="/indumentaria">Indumentaria</Link>
          </div>
          {mostrarContacto && (
            <div className="foot-datos">
              <h4>{dealer.nombre}</h4>
              <a href={dealer.mapa} target="_blank" rel="noreferrer">{dealer.direccion}</a>
              <a href={wa('Hola! Quiero hacer una consulta')} target="_blank" rel="noreferrer">WhatsApp {dealer.telefono}</a>
              <a href={`mailto:${dealer.email}`}>{dealer.email}</a>
              {dealer.horarios.map((h) => <span key={h}>{h}</span>)}
              <div className="foot-redes">
                <a href={dealer.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><IcoIg /></a>
                <a href={dealer.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><IcoFb /></a>
              </div>
            </div>
          )}
        </div>
        <div className="credits">
          <Link to="/politica-de-cookies">Política de Privacidad</Link>
          <span>©{YEAR} {dealer.nombre} · Triumph es una marca registrada de Triumph Motorcycles Ltd.</span>
        </div>
      </footer>
    </>
  )
}
