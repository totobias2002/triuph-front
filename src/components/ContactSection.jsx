import ContactForm from './ContactForm'
import { dealer, mostrarContacto } from '../data/dealer'
import { wa } from '../lib'

// "Enviános tu consulta" con la foto de fondo, al final de cada pagina
export default function ContactSection({ modelo = '', id = 'contacto', clase = '' }) {
  if (!mostrarContacto) return null
  return (
    <section className={`contacto ${clase}`} id={id}>
      <div className="narrow">
        <h2>Envianos tu consulta</h2>
        <p className="muted">Despejaremos tu duda a la brevedad. <a className="tel" href={wa('Hola! Quiero hacer una consulta')} target="_blank" rel="noreferrer">{dealer.telefono}</a></p>
        <ContactForm modelo={modelo} />
      </div>
    </section>
  )
}
