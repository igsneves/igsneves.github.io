import { useEffect, useRef } from 'react'

export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const parado = false
    let pontos = []
    let quadro

    function iniciar() {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const total = Math.min(90, Math.floor((canvas.width * canvas.height) / 14000))
      pontos = Array.from({ length: total }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }))
    }

    function desenhar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pontos.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.fillStyle = 'rgba(34, 211, 238, 0.8)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2)
        ctx.fill()

        pontos.slice(i + 1).forEach((q) => {
          const distancia = Math.hypot(p.x - q.x, p.y - q.y)
          if (distancia < 130) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distancia / 130})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        })
      })
      if (!parado) quadro = requestAnimationFrame(desenhar)
    }

    function reiniciar() {
      cancelAnimationFrame(quadro)
      iniciar()
      desenhar()
    }

    reiniciar()
    const observador = new ResizeObserver(reiniciar)
    observador.observe(canvas)
    return () => {
      cancelAnimationFrame(quadro)
      observador.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="particulas" aria-hidden="true" />
}