// Categorias de motos: titulo, imagen del hero y motos que lista cada una (en ese orden).
export const categorias = {
  classics: { titulo: 'Classics', hero: '/img/hero-classics.avif', motos: ['bonneville-bobber', 'bonneville-speedmaster', 'scrambler-400-x', 'scrambler-400-x-copy', 'scrambler-900', 'speed-400', 'speed-twin-900', 'speed-twin-1200', 'thruxton-400', 'tracker-400'],
    // foto de cada tarjeta (opcional): si falta se usa la foto de la ficha
    fotos: { 'scrambler-400-x': '/img/card-scrambler-400-x.jpg', 'speed-400': '/img/card-speed-400.jpg', 'bonneville-bobber': '/img/card-bobber.jpg', 'speed-twin-900': '/img/card-speed-twin-900-v2.jpg', 'thruxton-400': '/img/card-thruxton-400.jpg', 'tracker-400': '/img/card-tracker-400.jpg', 'bonneville-speedmaster': '/img/card-speedmaster.jpg', 'scrambler-900': '/img/card-scrambler-900.jpg', 'speed-twin-1200': '/img/card-speed-twin-1200.jpg' } },
  roadsters: { titulo: 'Roadsters', hero: '/img/hero-roadsters.avif', motos: ['speed-triple-1200-rr', 'street-triple-765-rs', 'trident-660'],
    fotos: { 'speed-triple-1200-rr': '/img/card-speed-triple-1200-rr.avif', 'street-triple-765-rs': '/img/card-street-triple-765-rs.avif', 'trident-660': '/img/card-trident-660.avif' } },
  adventure: { titulo: 'Adventure', hero: '/img/hero-adventure.avif', motos: ['tiger-1200-rally-pro', 'tiger-900', 'tiger-sport-660', 'tiger-sport-800'],
    fotos: { 'tiger-1200-rally-pro': '/img/card-tiger-1200.avif', 'tiger-900': '/img/card-tiger-900.avif', 'tiger-sport-660': '/img/card-tiger-sport-660.avif', 'tiger-sport-800': '/img/card-tiger-sport-800.jpg' } },
}
