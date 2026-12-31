const base = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons'

const tecnologias = [
  ['Java', 'java/java-plain'],
  ['Python', 'python/python-plain'],
  ['JavaScript', 'javascript/javascript-plain'],
  ['HTML5', 'html5/html5-plain'],
  ['CSS3', 'css3/css3-plain'],
  ['React', 'react/react-original'],
  ['MySQL', 'mysql/mysql-original'],
  ['Maven', 'maven/maven-plain'],
  ['Tomcat', 'tomcat/tomcat-line'],
  ['Chart.js', 'chartjs/chartjs-plain'],
  ['Git', 'git/git-plain'],
  ['GitHub', 'github/github-original'],
]

// O ícone vira uma máscara, para ficar todo na cor do site
function Icone({ arquivo }) {
  const url = `url(${base}/${arquivo}.svg)`
  return <i className="icone" style={{ maskImage: url, WebkitMaskImage: url }} />
}

export default function Tecnologias() {
  return (
    <section className="tecnologias">
     <div className="titulo-stack">
          <h3>Tecnologias que uso<br />no dia a dia.</h3>
      </div>
      <div className="faixa">
        <div className="trilho">
          {[...tecnologias, ...tecnologias].map(([nome, arquivo], n) => (
            <span key={n}><Icone arquivo={arquivo} />{nome}</span>
          ))}
        </div>
      </div>

      <div className="quadros">
        {tecnologias.map(([nome, arquivo]) => (
          <div key={nome} className="quadro">
            <Icone arquivo={arquivo} />
            <small>{nome}</small>
          </div>
        ))}
      </div>
    </section>
  )
}