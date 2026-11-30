// Datos de la concesionaria. COMPLETAR con los datos reales de la agencia.
// INTERRUPTORES (pedido del jefe 2026-11-13): hasta tener datos reales, no se muestra nada de esto.
// mostrarContacto: WhatsApp (boton flotante, test ride, presupuesto, turno), formulario de contacto, direccion y horarios.
// mostrarOfertas: pagina /ofertas y su link en el menu. (Los precios se manejan aparte con mostrarPrecios en offers.js)
export const mostrarContacto = true
export const mostrarOfertas = false

export const dealer = {
  nombre: 'Triumph Madero',
  whatsapp: '5491121678119', // numero con codigo de pais, sin + ni espacios
  email: 'ventas@triumphmadero.com.ar',
  direccion: 'Lola Mora 420, Puerto Madero, CABA',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Lola+Mora+420+Puerto+Madero+CABA',
  tallerDireccion: 'Lola Mora 440, Puerto Madero, CABA',
  tallerTelefono: '+54 9 11 2407-6907',
  tallerWhatsapp: '5491124076907', // postventa: turnos de service y accesorios
  tallerHorarios: 'Lunes a viernes: de 9:30 a 17 hs',
  facebook: 'https://www.facebook.com/people/Triumph-Puerto-Madero/61591247762316/?checkpoint_src=any',
  horarios: ['Lunes a viernes: 9 a 19 hs', 'Sábados y feriados: 9 a 14 hs'],
  telefono: '+54 9 11 2167-8119',
  instagram: 'https://www.instagram.com/triumph.madero/',
  youtube: 'https://www.youtube.com/@OfficialTriumph',
  // Clave de Web3Forms (es publica, va en el front). Los formularios llegan por mail a la casilla con la que se creo.
  // Si esta vacia o el envio falla, los formularios abren WhatsApp (consultas a ventas, turnos al taller).
  web3formsKey: '1fc2387d-b83d-43c5-a0d5-62cb283e6e5a',
}
