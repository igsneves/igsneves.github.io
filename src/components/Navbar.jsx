const links = [
  ['sobre', 'Sobre'],
  ['habilidades', 'Habilidades'],
  ['trajetoria', 'Trajetória'],
  ['projetos', 'Projetos'],
  ['certificados', 'Certificados'],
  ['contato', 'Contato'],
]

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#inicio" className="logo">IN<span>.</span></a>
      <nav>
        {links.map(([id, nome]) => (
          <a key={id} href={`#${id}`}>{nome}</a>
        ))}
      </nav>
    </header>
  )
}