import { useEffect, useRef } from 'react'

const CHARS = '01{}[]()<>/\\*+-=#$&@!?:;_ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'

// Decorative field of drifting code characters, drawn on a canvas and faded at the edges.
export default function MatrixField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cell = 17
    let cols = 0
    let rows = 0
    let grid = []
    let width = 0
    let height = 0
    let raf = 0
    let timer = 0
    let visible = true

    const rand = () => CHARS[Math.floor(Math.random() * CHARS.length)]

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / (cell * 0.62))
      rows = Math.ceil(height / cell)
      grid = Array.from({ length: cols * rows }, () => ({
        ch: rand(),
        a: Math.random(),
      }))
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.font = `500 ${cell - 4}px "JetBrains Mono", ui-monospace, monospace`
      ctx.textBaseline = 'top'
      const stepX = width / cols
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const g = grid[r * cols + c]
          // Fade toward the edges so the field melts into the page.
          const dx = Math.abs((c + 0.5) / cols - 0.5) * 2
          const dy = Math.abs((r + 0.5) / rows - 0.5) * 2
          const edge = Math.max(0, 1 - Math.pow(Math.max(dx, dy), 3))
          const alpha = (0.12 + g.a * 0.75) * edge
          ctx.fillStyle = `rgba(139, 108, 240, ${alpha.toFixed(3)})`
          ctx.fillText(g.ch, c * stepX, r * cell)
        }
      }
    }

    const tick = () => {
      if (visible) {
        const changes = Math.ceil(grid.length * 0.04)
        for (let i = 0; i < changes; i++) {
          const g = grid[Math.floor(Math.random() * grid.length)]
          g.ch = rand()
          g.a = Math.random()
        }
        draw()
      }
      timer = window.setTimeout(() => {
        raf = requestAnimationFrame(tick)
      }, 120)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    if (!reduce) tick()

    return () => {
      ro.disconnect()
      io.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="matrix" aria-hidden="true" />
}
