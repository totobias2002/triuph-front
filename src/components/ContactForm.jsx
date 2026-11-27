import { useState } from 'react'
import { models } from '../data/models'
import { listados } from '../data/listados'
import { dealer } from '../data/dealer'

// Lista de modelos para el desplegable: todos los del listado de la agencia (sin repetir)
const nombresModelos = [...new Set(listados.flatMap((s) => s.grupos.flatMap(([, ms]) => ms.map(([n]) => n))))]

// En la ficha de una moto el nombre (ej. "Bonneville Bobber") puede no ser igual al del listado ("Bobber"): se busca por slug.
const enListado = (nombre) => {
  const slug = models.find((m) => m.name === nombre)?.slug
  const par = slug && listados.flatMap((s) => s.grupos.flatMap(([, ms]) => ms)).find(([, sl]) => sl === slug)
  return par ? par[0] : nombre
}

// tipo 'consulta' (Consultas) o 'service' (turno de taller). Los dos se redirigen por mail a dealer.email.
export default function ContactForm({ modelo = '', tipo = 'consulta' }) {
  const [enviado, setEnviado] = useState(false)
  const elegido = modelo ? enListado(modelo) : ''
  const onSubmit = async (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    if (dealer.formEndpoint) {
      try {
        await fetch(dealer.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ tipo, ...d }) })
        setEnviado(true); return
      } catch { /* cae al mail */ }
    }
    const lineas = tipo === 'service'
      ? [`Nombre: ${d.nombre} ${d.apellido}`, `Email: ${d.email}`, `Teléfono: ${d.telefono}`, `Modelo: ${d.producto || '-'}`, `Kilómetros: ${d.km || '-'}`, `Tipo de service: ${d.servicio || '-'}`]
      : [`Nombre: ${d.nombre} ${d.apellido}`, `Email: ${d.email}`, `Teléfono: ${d.telefono}`, `Localidad: ${d.localidad || '-'}`, `Provincia: ${d.provincia || '-'}`, `Modelo de interés: ${d.producto || '-'}`, '', d.comentario || '']
    const asunto = tipo === 'service' ? `Turno de service - ${d.nombre} ${d.apellido}` : `Consulta web - ${d.nombre} ${d.apellido}`
    window.location.href = `mailto:${dealer.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(lineas.join('\n'))}`
    setEnviado(true)
  }
  if (enviado) return <p className="ok">¡Gracias! Te contactaremos a la brevedad.</p>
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
      <button className="btn" type="submit">Enviar</button>
    </form>
  )
}
