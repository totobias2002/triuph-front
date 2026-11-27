import { dealer, mostrarContacto } from '../data/dealer'
import { wa } from '../lib'

// Igual que Service: una sola foto a pantalla completa, titulo arriba y el texto en una card
export default function Accesorios() {
  return (
    <>
      <section className="svc-bg" style={{ backgroundImage: 'url(/img/hero-accesorios.jpg)' }}>
        <div className="svc-wrap">
          <h1>Repuestos &amp; Accesorios</h1>
          <div className="svc-card">
            <span className="svc-k">Originales Triumph</span>
            <h2>Repuestos y Accesorios originales</h2>
            <p><b>¡Encontrá todo lo que buscás!</b></p>
            <p>Equipá tu moto con la calidad y confianza que solo Triumph puede ofrecerte.</p>
            {mostrarContacto && <a className="btn red" href={wa('Hola! Quiero consultar por repuestos y accesorios', dealer.tallerWhatsapp)} target="_blank" rel="noreferrer">Contactanos al <span className="tel">{dealer.tallerTelefono}</span></a>}
          </div>
        </div>
      </section>
    </>
  )
}
