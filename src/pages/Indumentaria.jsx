import Book from '../components/Book'

const CATALOGO = '/docs/catalogo-indumentaria.pdf'
const FOTOS = [1, 2, 3, 4, 5, 6, 7].map((n) => `/img/indumentaria-${n}.jpg`)

// Arriba el "book" con las fotos de la coleccion y debajo, igual que Service/Accesorios, la foto a pantalla completa + card con UN solo boton
export default function Indumentaria() {
  return (
    <div className="ind-una">
      <section className="book">
        <Book fotos={FOTOS} alt="Indumentaria oficial Triumph" />
      </section>
      <section className="svc-bg" style={{ backgroundImage: 'url(/img/hero-indumentaria.jpg)' }}>
        <div className="svc-wrap">
          <h1>Indumentaria</h1>
          <p className="svc-sub">Diseñada por motoristas para motoristas</p>
          <div className="svc-card">
            <span className="svc-k">Colección oficial</span>
            <h2>Indumentaria oficial</h2>
            <p>Equipamiento con homologación CE que combina estilo auténtico, diseño y tecnología, hecho para andar en moto.</p>
            <a className="btn red" href={CATALOGO} target="_blank" rel="noreferrer">Ver catálogo</a>
          </div>
        </div>
      </section>
    </div>
  )
}
