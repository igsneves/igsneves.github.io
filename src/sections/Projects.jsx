import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projetos" className="secao">
      <h3>Meus <span>projetos</span></h3>
      <div className="cards">
        {projects.map((projeto) => (
          <article key={projeto.nome} className="card">
            <h4>{projeto.icone} {projeto.nome}</h4>
            <p>{projeto.descricao}</p>
            <ul>
              {projeto.tecnologias.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {projeto.link && (
              <a href={projeto.link} className="botao ver" target="_blank" rel="noreferrer">Ver código</a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}