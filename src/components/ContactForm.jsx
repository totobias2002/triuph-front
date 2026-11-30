import { useRef, useState } from 'react'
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

// Antispam: segundos minimos para completar el formulario y espera entre envios del mismo navegador.
const MINIMO_MS = 3000
const ESPERA_MS = 60000
const CLAVE_ULTIMO = 'ultimoEnvio'

// tipo 'consulta' (Consultas) o 'service' (turno de taller). Se envian por mail con Web3Forms; sin clave o si falla, abren WhatsApp:
// las consultas al numero de ventas y los turnos al del taller.
export default function ContactForm({ modelo = '', tipo = 'consulta' }) {
  const [enviado, setEnviado] = useState(false)
  const [enlace, setEnlace] = useState('') // link de WhatsApp ya armado, por si el navegador bloquea la ventana
  const [enviando, setEnviando] = useState(false)
  const [aviso, setAviso] = useState('')
  const abierto = useRef(0) // momento en que la persona empezo a completar
  const elegido = modelo ? enListado(modelo) : ''
  const onSubmit = async (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    if (d.botcheck) { setEnviado(true); return } // campo trampa: solo lo completa un bot, se descarta sin avisar
    if (Object.values(d).some((v) => /https?:\/\/|www\.|\[url|<a /i.test(v))) { setAviso('Por favor sacá los enlaces del mensaje.'); return }
    const ahora = Date.now()
    if (ahora - abierto.current < MINIMO_MS) { setAviso('Revisá los datos y volvé a tocar Enviar.'); return }
    if (ahora - Number(localStorage.getItem(CLAVE_ULTIMO)) < ESPERA_MS) { setAviso('Ya recibimos un envío. Esperá un minuto antes de mandar otro.'); return }
    setAviso('')
    if (dealer.web3formsKey) {
      setEnviando(true)
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: dealer.web3formsKey,
            subject: `${tipo === 'service' ? 'Turno de service' : 'Consulta'} web - ${d.nombre} ${d.apellido}`,
            from_name: `Web ${dealer.nombre}`,
            ...d,
          }),
        })
        if ((await r.json()).success) { localStorage.setItem(CLAVE_ULTIMO, String(Date.now())); setEnviado(true); return }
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
    <form className="form" onSubmit={onSubmit} onFocus={() => { abierto.current ||= Date.now() }}>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <input name="nombre" maxLength={60} placeholder="Nombre" required />
      <input name="apellido" maxLength={60} placeholder="Apellido" required />
      <input name="email" maxLength={100} type="email" placeholder="E-mail" required />
      <input name="telefono" maxLength={30} placeholder="Teléfono" required />
      {tipo === 'service' ? (
        <>
          <select name="producto" defaultValue={modelo} required>
            <option value="">Modelo</option>
            {models.map((m) => <option key={m.slug}>{m.name}</option>)}
          </select>
          <input name="km" maxLength={10} placeholder="Kilómetros" inputMode="numeric" />
          <input name="servicio" maxLength={100} placeholder="Tipo de service" />
        </>
      ) : (
        <>
          <input name="localidad" maxLength={60} placeholder="Localidad" />
          <input name="provincia" maxLength={60} placeholder="Provincia" />
          <select key={elegido} name="producto" defaultValue={elegido}>
            <option value="">Modelo de interés</option>
            {elegido && !nombresModelos.includes(elegido) && <option>{elegido}</option>}
            {nombresModelos.map((n) => <option key={n}>{n}</option>)}
          </select>
          <textarea name="comentario" maxLength={1000} placeholder="Consulta" rows="3" />
        </>
      )}
      {aviso && <p className="ok" role="alert" style={{ gridColumn: '1 / -1' }}>{aviso}</p>}
      <button className="btn" type="submit" disabled={enviando}>{enviando ? 'Enviando…' : dealer.web3formsKey ? 'Enviar' : 'Enviar por WhatsApp'}</button>
    </form>
  )
}
