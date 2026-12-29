const grupos = [
  { titulo: 'Backend', itens: ['Java', 'Jakarta Servlets', 'JDBC', 'Spring Boot', 'MySQL', 'PostgreSQL', 'SQLite', 'Node.js'] },
  { titulo: 'Frontend', itens: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind', 'Chart.js'] },
  { titulo: 'Dados & IA', itens: ['Python', 'Pandas', 'Scikit-Learn', 'Matplotlib', 'SVM', 'Google Gemini API'] },
  { titulo: 'Ferramentas', itens: ['Maven', 'Apache Tomcat', 'Git', 'GitHub', 'IntelliJ IDEA', 'Power BI', 'Excel', 'Word', 'PowerPoint'] },
  { titulo: 'Outros', itens: ['JavaFX', 'Git' ,'Trabalho em equipe'] },
]

export default function Skills() {
  return (
    <section id="habilidades" className="secao">
      <h3>Minhas <span>habilidades</span></h3>
      <div className="cards">
        {grupos.map((grupo) => (
          <article key={grupo.titulo} className="card">
            <h4>{grupo.titulo}</h4>
            <ul>
              {grupo.itens.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}