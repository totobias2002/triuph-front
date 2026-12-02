// POP-UPS TEMPORALES. Se muestran solos entre 'desde' y 'hasta' (inclusive), cada vez que se entra al home.
// Para colgar uno nuevo: copiar un bloque, cambiar fechas/imagen/texto. Poner activo:false para pausarlo.
// imagen: poner el archivo en /public/img/ y referenciarlo como '/img/archivo.jpg' (opcional).
// soloImagen:true muestra el flyer solo, entero y sin caja de texto (titulo se usa como texto alternativo).
export const popups = [
  {
    id: 'gama-400-anticipo-50',
    activo: true,
    desde: '2026-11-30',
    hasta: '2026-12-31', // ultimo dia que se muestra; desde el 1 de enero no aparece mas
    titulo: 'Gama 400cc: anticipo del 50% + 12 cuotas a tasa 0% + UVA, desde $445.000. Lola Mora 420, Puerto Madero',
    imagen: '/img/popup-400cc.jpg',
    soloImagen: true,
    consulta: 'Hola! Quiero consultar por la promo de la gama 400cc.', // mensaje del boton de WhatsApp
    numero: '5491124076907', // +54 9 11 2407-6907; si se borra, usa el de ventas
  },
  {
    id: 'bienvenida-nov-2026',
    activo: false, // jefe 2026-11-13: sin promociones ni precios por ahora
    desde: '2026-11-06',
    hasta: '2026-11-30',
    titulo: 'Ofertas de noviembre',
    texto: 'Encontrá la Triumph que querés al precio que necesitás. Consultá por financiación.',
    imagen: '',
    boton: { texto: 'Ver ofertas', href: '/ofertas' },
  },
]
