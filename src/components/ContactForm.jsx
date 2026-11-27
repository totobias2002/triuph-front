import { useState } from 'react'
import { models } from '../data/models'
import { listados } from '../data/listados'
import { dealer } from '../data/dealer'
import { wa } from '../lib'

// Lista de modelos para el desplegable: todos los del listado de la agencia (sin repetir)
const nombresModelos = [...new Set(listados.flatMap((s) => s.grupos.flatMap(([, ms]) => ms.map(([n]) => n))))]

// En la ficha de una moto el nombre (ej. "Bonneville Bobber") puede no ser igual al del listado ("Bobber"): se busca por slug.
const enListado = (nombre) => {
  const slug = models.find((m) => m.name === nombre)?.slug
  const par = slug && listados.flatMap((s) => s.grupos.flatMap(([, ms]) => ms)).find(([, sl]) => sl === slug)
  return par ? par[0] : nombre
}

// tipo 'consulta' (Consultas) o 'service' (turno de taller). Sin formEndpoint abren WhatsApp con el mensaje escrito:
// las consultas al numero de ventas y los turnos al del taller.
export default function ContactForm({ modelo = '', tipo = 'consulta' }) {
  const [enviado, setEnviado] = useState(false)
  const [enlace, setEnlace] = useState('') // link de WhatsApp ya armado, por si el navegador bloquea la ventana
  const elegido = modelo ? enListado(modelo) : ''
  const onSubmit = async (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    if (dealer.formEndpoint) {
      try {
        const r = await fetch(dealer.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ tipo, ...d }) })
        if (r.ok) { setEnviado(true); return }
      } catch { /* cae a WhatsApp */ }
    }
    const lineas = tipo === 'service'
      ? [`Nombre: ${d.nombre} ${d.apellido}`, `Email: ${d.email}`, `Teléfono: ${d.telefono}`, `Modelo: ${d.producto || '-'}`, `Kilómetros: ${d.km || '-'}`, `Tipo de service: ${d.servicio || '-'}`]
      : [`Nombre: ${d.nombre} ${d.apellido}`, `Email: ${d.email}`, `Teléfono: ${d.telefono}`, `Localidad: ${d.localidad || '-'}`, `Provincia: ${d.provincia || '-'}`, `Modelo de interés: ${d.producto || '-'}`, '', d.comentario || '']
    const titulo = tipo === 'service' ? 'Hola! Quiero reservar un turno de service.' : 'Hola! Quiero hacer una consulta.'
    const url = wa([titulo, '', ...lineas].join('\n').trim(), tipo === 'service' ? dealer.tallerWhatsapp : dealer.whatsapp)
    window.open(url, '_blank', 'noopener,noreferrer')
    setEnlace(url)
    setEnviado(true)
  }
  if (enviado) {
    return enlace
      ? <p className="ok">Para terminar, tocá enviar en WhatsApp. <a href={enlace} target="_blank" rel="noreferrer">¿No se abrió? Abrilo acá</a></p>
      : <p className="ok">¡Gracias! Te contactaremos a la brevedad.</p>
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <input name="nombre" placeholder="Nombre" required />
      <input name="apellido" placeholder="Apellido" required />
      <input name="email" type="email" placeholder="E-mail" required />
      <input name="telefono" placeholder="Teléfono" required />
      {tipo === 'service' ? (
        <>
          <select name="producto" defaultValue={modelo} required>
            <option value="">Modelo</option>
            {models.map((m) => <option key={m.slug}>{m.name}</option>)}
          </select>
          <input name="km" placeholder="Kilómetros" inputMode="numeric" />
          <input name="servicio" placeholder="Tipo de service" />
        </>
      ) : (
        <>
          <input name="localidad" placeholder="Localidad" />
          <input name="provincia" placeholder="Provincia" />
          <select key={elegido} name="producto" defaultValue={elegido}>
            <option value="">Modelo de interés</option>
            {elegido && !nombresModelos.includes(elegido) && <option>{elegido}</option>}
            {nombresModelos.map((n) => <option key={n}>{n}</option>)}
          </select>
          <textarea name="comentario" placeholder="Consulta" rows="3" />
        </>
      )}
      <button className="btn" type="submit">{dealer.formEndpoint ? 'Enviar' : 'Enviar por WhatsApp'}</button>
    </form>
  )
}
