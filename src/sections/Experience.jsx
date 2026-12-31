const etapas = [
  { titulo: 'Engenharia de Software', local: 'UMC, 7º semestre', texto: 'Graduação em andamento.' },
  {
    titulo: 'Servidor Público Estatutário',
    local: 'Prefeitura Municipal · Área administrativa',
    texto: 'Atuação em cargo administrativo na gestão pública, com compromisso, responsabilidade e zelo pela organização dos processos e pela qualidade do serviço prestado à população.',
  },
]

export default function Experience() {
  return (
    <section id="trajetoria" className="secao">
      <h3>Minha <span>trajetória</span></h3>
      <div className="linha">
        {etapas.map((e) => (
          <article key={e.titulo}>
            <small>{e.local}</small>
            <h4>{e.titulo}</h4>
            <p>{e.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}