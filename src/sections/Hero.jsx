import { useEffect, useState } from 'react'
import { skills } from '../data/skills'

const frases = ['Desenvolvedor Full Stack — Java/Spring & React', 'Criador de aplicações web', 'Estudante de Engenharia de Software']

export default function Hero() {
  const [i, setI] = useState(0)
  const [texto, setTexto] = useState('')
  const [apagando, setApagando] = useState(false)

  // Efeito de máquina de escrever
  useEffect(() => {
    const frase = frases[i]
    const completa = !apagando && texto === frase

    const timer = setTimeout(() => {
      if (completa) setApagando(true)
      else if (apagando && texto === '') {
        setApagando(false)
        setI((i + 1) % frases.length)
      } else {
        setTexto(frase.slice(0, texto.length + (apagando ? -1 : 1)))
      }
    }, completa ? 1800 : apagando ? 40 : 80)

    return () => clearTimeout(timer)
  }, [texto, apagando, i])

  // A luz do fundo segue o mouse
  function moverLuz(e) {
    const area = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - area.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - area.top}px`)
  }

  return (
    <section id="inicio" className="hero" onMouseMove={moverLuz}>
      <div className="hero-texto">
        <p className="ola">Olá, eu sou</p>
        <h1>Igor Neves</h1>
        <h2><span>{texto}</span></h2>
        <p>
            Construo sistemas que resolvem problemas reais: da gestão de
            finanças pessoais a uma loja de camisas de times. Hoje equilibro
             faculdade, trabalho na administração pública e projetos freelance.
        </p>
        <div className="disponivel">Disponível para novos projetos</div>
        <div className="botoes">
          <a href="#projetos" className="botao principal">Ver projetos</a>
          <a href="https://github.com/igsneves" className="botao" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

                  <div className="orbita" aria-hidden="true">
                    <div className="radar" />
                    <div className="anel" />
                    <a href="https://www.linkedin.com/in/igor-neves-6246182b7/" className="perfil" target="_blank" rel="noreferrer" aria-label="LinkedIn de Igor Neves">
                        <strong>IN</strong>
                        <b className="online">ONLINE</b>
                    </a>
                    <code className="c1">&lt;/&gt;</code>
                    <code className="c2">{'{ }'}</code>
                    <code className="c3">01</code>
                    {skills.map((skill, n) => (
                      <span key={skill} style={{ '--angulo': `${(360 / skills.length) * n}deg` }}>
                        <em style={{ animationDelay: `${n * 0.4}s` }}>{skill}</em>
                      </span>
                    ))}
                  </div>
                </section>
              )
            }