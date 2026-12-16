import * as THREE from 'three'

// Tela LCD da traseira da ferramenta de fluido: um sistema operacional básico
// desenhado num canvas. Tela inicial com 4 apps; barra de status com a hora.
// Toque (clique) abre um app; "< HOME" na barra de status volta à tela inicial.
// Textos de interface em inglês (ver DECISOES.md). Coordenadas do canvas em pixels.

const W = 640
const H = 384 // mesma proporção do plano (0.07 x 0.042 m)
const BAR_H = 52
const PAD = 24
const TILE_W = (W - 3 * PAD) / 2
const TILE_H = (H - BAR_H - 3 * PAD) / 2
const BACK_W = 190 // área tocável de "< HOME" na barra de status
const FONT = 'bold {size}px monospace'

const COLORS = {
  bg: '#0b1f33',
  bar: '#061221',
  text: '#e6f4ff',
  dim: '#7fb3dd',
  tile: '#123d62',
  tileEdge: '#3f8fd0',
}

const APPS = [
  { id: 'clock', name: 'Clock', icon: 'clock', col: 0, row: 0 },
  { id: 'calc', name: 'Calculator', icon: 'calc', col: 1, row: 0 },
  { id: 'mail', name: 'Email', icon: 'mail', col: 0, row: 1 },
  { id: 'dash', name: 'Dashboard', icon: 'dash', col: 1, row: 1 },
]

const HOME = 'home'

function tileRect(app) {
  return {
    x: PAD + app.col * (TILE_W + PAD),
    y: BAR_H + PAD + app.row * (TILE_H + PAD),
    w: TILE_W,
    h: TILE_H,
  }
}

function inside(r, px, py) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h
}

export function buildFluidScreen() {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.07, 0.042),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  )

  let screen = HOME
  let lastKey = ''

  const font = (size) => FONT.replace('{size}', String(size))

  function timeText(now) {
    return now.toTimeString().slice(0, 5)
  }

  function drawStatusBar(now) {
    ctx.fillStyle = COLORS.bar
    ctx.fillRect(0, 0, W, BAR_H)
    ctx.font = font(24)
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    ctx.fillStyle = screen === HOME ? COLORS.text : COLORS.dim
    ctx.fillText(screen === HOME ? 'NOVA OS' : '< HOME', 20, BAR_H / 2)
    ctx.textAlign = 'right'
    ctx.fillStyle = COLORS.text
    ctx.fillText(timeText(now), W - 20, BAR_H / 2)
  }

  // Ícones desenhados em vetor (traços), centrados em (cx, cy), tamanho s
  const ICONS = {
    clock(cx, cy, s) {
      ctx.beginPath()
      ctx.arc(cx, cy, s / 2, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx, cy - s * 0.3)
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + s * 0.25, cy + s * 0.1)
      ctx.stroke()
    },
    calc(cx, cy, s) {
      const x = cx - s / 2
      const y = cy - s / 2
      ctx.strokeRect(x, y, s, s)
      ctx.fillRect(x + s * 0.15, y + s * 0.12, s * 0.7, s * 0.2)
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          ctx.fillRect(x + s * (0.15 + c * 0.25), y + s * (0.45 + r * 0.25), s * 0.13, s * 0.13)
        }
      }
    },
    mail(cx, cy, s) {
      const x = cx - s / 2
      const y = cy - s * 0.35
      const w = s
      const h = s * 0.7
      ctx.strokeRect(x, y, w, h)
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(cx, cy + s * 0.05)
      ctx.lineTo(x + w, y)
      ctx.stroke()
    },
    dash(cx, cy, s) {
      const base = cy + s / 2
      const bars = [0.4, 0.75, 0.55, 0.9]
      bars.forEach((h, i) => {
        const bw = s * 0.18
        ctx.fillRect(cx - s / 2 + i * s * 0.26, base - h * s, bw, h * s)
      })
    },
  }

  function drawHome() {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const app of APPS) {
      const r = tileRect(app)
      ctx.fillStyle = COLORS.tile
      ctx.strokeStyle = COLORS.tileEdge
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.roundRect(r.x, r.y, r.w, r.h, 16)
      ctx.fill()
      ctx.stroke()
      // Ícone acima do nome
      ctx.fillStyle = COLORS.text
      ctx.strokeStyle = COLORS.text
      ctx.lineWidth = 4
      ICONS[app.icon](r.x + r.w / 2, r.y + 44, 46)
      ctx.fillStyle = COLORS.text
      ctx.font = font(26)
      ctx.fillText(app.name, r.x + r.w / 2, r.y + r.h - 28)
    }
  }

  function drawClock(now) {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = COLORS.text
    ctx.font = font(104)
    ctx.fillText(now.toTimeString().slice(0, 8), W / 2, H / 2 - 20)
    ctx.fillStyle = COLORS.dim
    ctx.font = font(26)
    const date = now.toLocaleDateString('en-US', {
      weekday: 'long', month: 'short', day: 'numeric',
    })
    ctx.fillText(date, W / 2, H / 2 + 70)
  }

  function drawPlaceholder(name) {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = COLORS.text
    ctx.font = font(34)
    ctx.fillText(name, W / 2, H / 2 - 16)
    ctx.fillStyle = COLORS.dim
    ctx.font = font(22)
    ctx.fillText('Coming soon', W / 2, H / 2 + 26)
  }

  function draw(now) {
    ctx.fillStyle = COLORS.bg
    ctx.fillRect(0, 0, W, H)
    if (screen === HOME) {
      drawHome()
    } else if (screen === 'clock') {
      drawClock(now)
    } else {
      const app = APPS.find((a) => a.id === screen)
      drawPlaceholder(app.name)
    }
    drawStatusBar(now)
    texture.needsUpdate = true
  }

  // Redesenha só quando a tela muda ou o segundo muda (relógio)
  function update() {
    const now = new Date()
    const key = `${screen}|${now.toTimeString().slice(0, 8)}`
    if (key === lastKey) return
    lastKey = key
    draw(now)
  }

  // Toque em coordenadas de textura (u, v de 0 a 1; v = 1 é o topo da tela)
  function tap(u, v) {
    const px = u * W
    const py = (1 - v) * H
    if (py < BAR_H) {
      if (screen !== HOME && px < BACK_W) screen = HOME
    } else if (screen === HOME) {
      const app = APPS.find((a) => inside(tileRect(a), px, py))
      if (app) screen = app.id
    }
    lastKey = '' // força redesenho no próximo update
  }

  return { mesh, tap, update, get screen() { return screen } }
}
