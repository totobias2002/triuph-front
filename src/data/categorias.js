// Categorias de motos: titulo, imagen del hero y motos que lista cada una (en ese orden).
export const categorias = {
  classics: { titulo: 'Classics', hero: '/img/hero-classics.avif', motos: ['bonneville-bobber', 'scrambler-400-x', 'scrambler-400-x-copy', 'speed-400', 'speed-twin-900', 'thruxton-400', 'tracker-400'],
    // foto de cada tarjeta (opcional): si falta se usa la foto de la ficha
    fotos: { 'scrambler-400-x': '/img/card-scrambler-400-x.jpg', 'speed-400': '/img/card-speed-400.jpg', 'bonneville-bobber': '/img/card-bobber.jpg', 'speed-twin-900': '/img/card-speed-twin-900.jpg', 'thruxton-400': '/img/card-thruxton-400.jpg', 'tracker-400': '/img/card-tracker-400.jpg' } },
    // Sin fotos por ahora (docx 2026-11-18): dejar motos vacio y sumar los slugs cuando haya stock.
  roadsters: { titulo: 'Roadsters', hero: '/img/hero-roadsters.avif', motos: [], fotos: {} },
  adventure: { titulo: 'Adventure', hero: '/img/hero-adventure.avif', motos: ['tiger-1200-rally-pro', 'tiger-900', 'tiger-sport-660'],
    fotos: { 'tiger-1200-rally-pro': '/img/card-tiger-1200.avif', 'tiger-900': '/img/card-tiger-900.avif', 'tiger-sport-660': '/img/card-tiger-sport-660.avif' } },
}
