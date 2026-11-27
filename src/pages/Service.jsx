import { dealer, mostrarContacto } from '../data/dealer'
import ContactForm from '../components/ContactForm'

export default function Service() {
  return (
    <>
      <section className="svc-bg svc-fit" id="turno" style={{ backgroundImage: 'url(/img/taller-madero.jpg)' }}>
        <div className="svc-wrap">
          <h1>Service</h1>
        <div className="svc-card">
          <div className="svc-izq">
          <span className="svc-k">Taller oficial</span>
          <h2>Reservá tu turno</h2>
          <p className="svc-corto">Taller oficial, repuestos originales y técnicos especializados.</p>
          <p className="svc-largo">Cuidar tu moto es cuidar tu camino. En nuestro concesionario contamos con un taller oficial equipado con la última tecnología, repuestos originales y un equipo de técnicos especializados listos para garantizar el mejor rendimiento de tu moto.</p>
          <ul className="svc-largo">
            <li>Mantené vigente tu garantía</li>
            <li>Extendé la vida útil de tu moto</li>
            <li>Seguridad y confianza en cada viaje</li>
          </ul>
          <p className="svc-largo">Dale a tu moto la atención que se merece. Agendá tu turno y realizá el service oficial en nuestro concesionario.</p>
          <p className="svc-datos"><b>Taller:</b> {dealer.tallerDireccion}<br /><b>Teléfono:</b> <a href={`tel:${dealer.tallerTelefono.replace(/[^+\d]/g, '')}`}>{dealer.tallerTelefono}</a><br /><b>Horarios:</b> {dealer.tallerHorarios}</p>
          </div>
          <div className="svc-der">{mostrarContacto && <ContactForm tipo="service" />}</div>
        </div>
        </div>
      </section>
    </>
  )
}
