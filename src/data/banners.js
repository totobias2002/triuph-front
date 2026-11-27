// BANNERS DEL CARRUSEL DE LA HOME. Agregar/quitar/ordenar slides.
// Banner propio de la agencia (1920x740): poner el archivo en /public/img/ y agregar { img: '/img/archivo.jpg', alt: 'texto', link: '/classics' }.
// 'imgMovil' (opcional): version vertical 1080x1920 que se usa en celular (<=768px) a pantalla completa.
// 'hasta' (YYYY-MM-DD, opcional): el slide se oculta solo al vencer.
export const banners = [
  // Banners de Grupo Jack (2026-11-27). Los verticales (imgMovil) se hicieron con ChatGPT a partir de los horizontales.
  { img: '/img/banner-speed-twin-1200.jpg', imgMovil: '/img/banner-speed-twin-1200-movil.jpg', ajuste: 'cover', alt: 'Speed Twin 1200', link: '/classics' },
  { img: '/img/banner-tiger-900.jpg', imgMovil: '/img/banner-tiger-900-movil.jpg', ajuste: 'cover', alt: 'Tiger 900 Desert Edition', link: '/adventure/tiger-900-desert-edition' },
  { img: '/img/banner-tracker-400.jpg', imgMovil: '/img/banner-tracker-400-movil.jpg', ajuste: 'cover', alt: 'Tracker 400', link: '/classics/tracker-400' },
]
