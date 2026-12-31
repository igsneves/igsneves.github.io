import { useState } from 'react'

const email = 'igornevesreg@gmail.com'
const devicon = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons'
const envelope = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linejoin='round'%3E%3Cpath d='M3 19V5l9 7 9-7v14'/%3E%3C/svg%3E"

const redes = [
  ['Gmail', envelope, `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`],
  ['LinkedIn', `${devicon}/linkedin/linkedin-plain.svg`, 'https://www.linkedin.com/in/igor-neves-6246182b7/'],
  ['GitHub', `${devicon}/github/github-original.svg`, 'https://github.com/igsneves'],
]

export default function Contact() {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    await navigator.clipboard.writeText(email)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <section id="contato" className="secao">
      <h3>Vamos <span>construir</span><br />algo incrível juntos?</h3>
      <p>Disponível para estágios, projetos full stack e novas oportunidades.</p>

      <button className="email" onClick={copiar}>
                {copiado ? 'E-mail copiado! ✓' : `${email} ⧉`}
              </button>

              <div className="redes">
                {redes.map(([nome, icone, link]) => (
                  <a key={nome} href={link} className="quadro" target="_blank" rel="noreferrer">
                    <i className="icone" style={{ maskImage: `url("${icone}")`, WebkitMaskImage: `url("${icone}")` }} />
                    <small>{nome}</small>
                  </a>
                ))}
              </div>
            </section>
          )
        }