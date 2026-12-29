import foto from '../assets/images/foto.jpg'

export default function About() {
  return (
    <section id="sobre" className="secao">
      <h3>Sobre <span>mim</span></h3>
      <div className="sobre">
        <img src={foto} alt="Foto de Igor Neves" />
        <p>
          Estudante do 7º semestre de Engenharia de Software na UMC, com
          prática em Java, Python e JavaScript. Recentemente finalizei o
          FinanSee, aplicação full-stack de gestão financeira desenvolvida
          com Java, Jakarta Servlets, JDBC e MySQL, com gráficos interativos
          em Chart.js. Atuo também na área administrativa, o que reforça minha
          organização, atenção aos detalhes e visão das necessidades de um
          negócio.
        </p>
      </div>
    </section>
  )
}