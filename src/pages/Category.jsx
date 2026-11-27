import { models } from '../data/models'
import { categorias } from '../data/categorias'
import BikeCard from '../components/BikeCard'
import { Link } from 'react-router-dom'
import { listados } from '../data/listados'
import { modelPath } from '../lib'

export default function Category({ cat }) {
  const c = categorias[cat]
  const lista = c.motos.map((slug) => models.find((m) => m.slug === slug)).filter(Boolean)
  const grupos = listados.find((l) => l.cat === c.titulo)?.grupos || []
  return (
    <>
      <section className="cat-full" style={{ '--bg': `url(${c.hero})` }}>
        <h1>{c.titulo}</h1>
        {lista.length === 0 && (
          <div className="cat-prox">
            <p>Próximamente en stock</p>
            <span>Consultanos por el modelo que buscás.</span>
            <Link to="/consultas" className="btn red">Consultar</Link>
          </div>
        )}
        {lista.length > 0 && <div className={lista.length > 8 ? 'cat-cards muchas' : 'cat-cards'}>
          {lista.map((m) => <BikeCard key={m.slug} m={m} foto={c.fotos?.[m.slug]} />)}
        </div>}
      </section>
      <section className="cat-lista">
        <h2>Todos los modelos {c.titulo}</h2>
        <div className="cat-lista-g">
          {grupos.map(([titulo, ms]) => (
            <div key={titulo} className="cat-lista-c">
              <h3>{titulo}</h3>
              <div className="cat-modelos">
              {ms.map(([nombre, sl, pdf]) => {
                const m = sl && models.find((x) => x.slug === sl)
                if (m) return <Link key={nombre} to={modelPath(m)}>{nombre}</Link>
                if (pdf) return <a key={nombre} href={pdf} target="_blank" rel="noreferrer">{nombre} <small>PDF</small></a>
                return <span key={nombre}>{nombre}</span>
              })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
