const certificados = [
  ['Linguagem de Programação Python - Básico', 'Fundação Bradesco · 18h', 'python-basico.pdf'],
  ['Projeto com Interface Gráfica em Python', 'Fundação Bradesco · 10h', 'python-interface.pdf'],
  ['Programação Orientada a Objetos (POO)', 'Fundação Bradesco · 5h', 'poo.pdf'],
  ['Implementando Banco de Dados', 'Fundação Bradesco · 15h', 'banco-de-dados.pdf'],
  ['Aplicações Mobile com Android Studio', 'Fundação Bradesco · 15h', 'android.pdf'],
  ['Programação com Python', 'Cursa · 11h53', 'python-excript.png'],
  ['Programação com JavaScript', 'Cursa · 10h18', 'javascript.png'],
  ['NodeJS Completo', 'Cursa · 9h08', 'nodejs.png'],
  ['Redes de Computadores', 'Cursa · 35h05', 'redes.png'],
  ['Manutenção em Hardware', 'Cursa · 10h11', 'hardware.png'],
]

export default function Certificates() {
  return (
    <section id="certificados" className="secao">
      <h3>Meus <span>certificados</span></h3>
      <div className="cards">
        {certificados.map(([titulo, instituicao, arquivo]) => (
          <article key={arquivo} className="card certificado">
            <i className="selo">🎓</i>
            <h4>{titulo}</h4>
            <p>{instituicao} · 2024</p>
            <a href={`${import.meta.env.BASE_URL}certificados/${arquivo}`} className="botao" target="_blank" rel="noreferrer">
              Ver certificado
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}