// Listado completo de modelos por categoria (pedido de la agencia, docx de correcciones 2026-11-17).
// Cada modelo es [nombre, slug]. Si el slug es null, todavia no tiene ficha: se muestra como texto, sin link,
// salvo que tenga un tercer dato con el PDF de su ficha tecnica: ahi el nombre abre el PDF.
// Para sumar la ficha de uno: crear la moto en models.js y poner aca su slug.
export const listados = [
  { cat: 'Classics', to: '/classics', grupos: [
    ['Bonneville', [['Bobber', 'bonneville-bobber'], ['Speedmaster', null, '/docs/fichas/ficha-boneville-speedmaster.pdf'], ['Bonneville T100', 'bonneville-t100'], ['Bonneville T100 + Black Edition', null], ['Bonneville T120', 'bonneville-t120'], ['Bonneville T120 + Black Edition', null]]],
    ['Scrambler', [['Scrambler 400', 'scrambler-400-x'], ['Scrambler 400 XC', 'scrambler-400-x-copy'], ['Scrambler 900', null, '/docs/fichas/ficha-scrambler-900.pdf'], ['Scrambler 1200', 'scrambler-1200-x']]],
    ['Speed Twin', [['Speed 400', 'speed-400'], ['Speed Twin 1200', null, '/docs/fichas/ficha-Speed-Twin-1200.pdf'], ['Speed Twin 900', 'speed-twin-900'], ['Speed Twin 1200 Café Racer', null], ['Speed Twin 1200 RS', null]]],
    ['Otros', [['Street Twin', null], ['Thruxton 400', 'thruxton-400'], ['Thruxton RS', null], ['Tracker 400', 'tracker-400']]],
  ] },
  { cat: 'Roadsters', to: '/roadsters', grupos: [
    ['Rocket 3', [['Rocket 3', null]]],
    ['Speed Triple', [['Speed Triple 1200 RR', 'speed-triple-1200-rr'], ['Speed Triple 1200 RS', null]]],
    ['Street Triple', [['Street Triple 765 RS', 'street-triple-765-rs'], ['Street Triple Moto2 Edition', null]]],
    ['Trident', [['Trident (1ª Generación)', null], ['Trident (2ª Generación)', null], ['Trident 660 (3ª Generación)', 'trident-660'], ['Trident 800', null]]],
  ] },
  { cat: 'Adventure', to: '/adventure', grupos: [
    ['Tiger 1200', [['Tiger 1200 Rally Pro', 'tiger-1200-rally-pro'], ['Tiger 1200 Alpine Edition', 'tiger-1200-alpine-edition'], ['Tiger 1200 Desert Edition', 'tiger-1200-desert-edition'], ['Tiger 1200 GT Pro', 'tiger-1200-gt-pro'], ['Tiger 1200 Rally Explorer', 'tiger-1200-rally-explorer']]],
    ['Tiger 900', [['Tiger 900 Rally Pro', 'tiger-900'], ['Tiger 900 Alpine Edition', 'tiger-900-alpine-edition'], ['Tiger 900 Desert Edition', 'tiger-900-desert-edition'], ['Tiger 900 GT Pro', 'tiger-900-gt-pro'], ['Tiger 900 GT Aragón Edition', null], ['Tiger 900 Rally Aragón Edition', null]]],
    ['Tiger Sport', [['Tiger Sport 660', 'tiger-sport-660'], ['Tiger Sport 800', 'tiger-sport-800'], ['Tiger Sport 850', null], ['Tiger Sport 660 G2', null]]],
  ] },
]
