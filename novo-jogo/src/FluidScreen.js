import * as THREE from 'three'

// Tela LCD da traseira da ferramenta de fluido. Tela inicial = menu do jogo
// (Pause/Resume, Level, Options, Credits e Apps). "Apps" abre o sistema básico:
// tela com 4 apps e barra de status com a hora.
// Entradas: toque (clique) em linhas e apps; controle direcional (setas + OK) navega
// tudo, como um controle de TV; knob 1 avança a seleção. Ver `input()`.
// Textos de interface em inglês (ver DECISOES.md). Coordenadas do canvas em pixels.

const W = 640
const H = 384 // mesma proporção do plano (0.07 x 0.042 m)
const BAR_H = 52
const PAD = 24
const TILE_W = (W - 3 * PAD) / 2
const TILE_H = (H - BAR_H - 3 * PAD) / 2
const BACK_W = 190 // área tocável do botão "< ..." na barra de status
const LIST_ROW_H = 50
const LIST_GAP = 8
const LIST_TOP = BAR_H + 16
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

// Níveis do menu. O MVP tem um sandbox (ver GDD, seção 9).
const LEVELS = [{ id: 'sandbox', name: 'Sandbox' }]

const HOME = 'home'
const MENU = 'menu'

// Mensagens de mock do app Email (lista e leitura). Textos em inglês.
const MAILS = [
  {
    from: 'Lab Ops',
    subject: 'Pump 3 pressure drop',
    body: [
      'Pump 3 lost 12% pressure overnight.',
      'Nothing is broken yet, but the reservoir',
      'in Room 2 may run dry before noon.',
      'Please check the valves before you move on.',
    ],
  },
  {
    from: 'Dr. Varga',
    subject: 'Sample 14 results',
    body: [
      'The water sample from the pool came back',
      'clean, with a slight mineral trace.',
      'Good news: the sensors will read it fine.',
    ],
  },
  {
    from: 'Facilities',
    subject: 'Maintenance notice',
    body: [
      'Power will be cut to the east wing',
      'on Friday from 18:00 to 19:00.',
      'Keep your tools with you during the outage.',
    ],
  },
  {
    from: 'Unknown',
    subject: 'Do not open the vault',
    body: [
      'You opened it anyway, didn\'t you?',
      'Never mind. Take the blue key.',
    ],
  },
]
const MAIL_VIEW = 'mail'
const MAIL_READ = 'mail-read'
const MAIL_BODY_TOP = BAR_H + 24
const MAIL_LINE_H = 30

// Calculadora: teclado em 5 linhas (a última linha é só "="). Ordem = ordem de seleção.
const CALC_ROWS = [
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['C', '0', '.', '+'],
  ['='],
]
const CALC_KEYS = CALC_ROWS.flatMap((row, r) => row.map((label, c) => ({ label, r, c, n: row.length })))
const CALC_GAP = 6
const CALC_DISPLAY = { y: BAR_H + 10, h: 60 }
const CALC_KEY_TOP = BAR_H + 80
const CALC_KEY_H = 43

function calcKeyRect(k) {
  const w = (W - 2 * PAD - (k.n - 1) * CALC_GAP) / k.n
  return {
    x: PAD + k.c * (w + CALC_GAP),
    y: CALC_KEY_TOP + k.r * (CALC_KEY_H + CALC_GAP),
    w,
    h: CALC_KEY_H,
  }
}

function applyOp(a, op, b) {
  if (op === '+') return a + b
  if (op === '-') return a - b
  if (op === '*') return a * b
  return b === 0 ? null : a / b // null = erro
}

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

  // Estado da tela e do jogo (o jogo em si ainda não existe; o estado fica aqui)
  let view = MENU
  let sel = 0 // item selecionado na lista atual
  let started = false // Play foi apertado: o jogo começou
  let paused = false
  let level = 0
  let sound = true
  let narrator = true
  let mailIdx = 0 // mensagem aberta no app Email
  let lastKey = ''
  const calc = { display: '0', acc: null, op: null, fresh: true }

  const font = (size) => FONT.replace('{size}', String(size))

  function calcShow(v) {
    if (v === null) return 'Error'
    return String(Math.round(v * 1e8) / 1e8)
  }

  function calcNum() {
    const n = Number(calc.display)
    return Number.isNaN(n) ? 0 : n
  }

  function calcReset() {
    calc.display = '0'
    calc.acc = null
    calc.op = null
    calc.fresh = true
  }

  // Uma tecla da calculadora (toque ou botões da arma)
  function calcPress(key) {
    if (/^\d$/.test(key)) {
      if (calc.fresh || calc.display === '0' || calc.display === 'Error') calc.display = key
      else if (calc.display.replace(/[-.]/g, '').length < 12) calc.display += key
      calc.fresh = false
    } else if (key === '.') {
      if (calc.fresh || calc.display === 'Error') calc.display = '0'
      if (!calc.display.includes('.')) calc.display += '.'
      calc.fresh = false
    } else if (key === 'C') {
      calcReset()
    } else if (key === '=') {
      if (!calc.op) return
      calc.display = calcShow(applyOp(calc.acc, calc.op, calcNum()))
      calc.acc = null
      calc.op = null
      calc.fresh = true
    } else {
      // operador: encadeia se já há uma conta pendente
      const cur = calcNum()
      if (calc.op && !calc.fresh) {
        const r = applyOp(calc.acc, calc.op, cur)
        if (r === null) {
          calc.display = 'Error'
          calc.acc = null
          calc.op = null
          calc.fresh = true
          return
        }
        calc.acc = r
        calc.display = calcShow(r)
      } else if (!calc.op) {
        calc.acc = cur
      }
      calc.op = key
      calc.fresh = true
    }
  }

  function timeText(now) {
    return now.toTimeString().slice(0, 5)
  }

  function isApp(v) {
    return APPS.some((a) => a.id === v)
  }

  function goTo(v) {
    view = v
    sel = 0
  }

  // Tela de "voltar": leitura de email -> lista; app -> HOME; home e subtelas do menu -> MENU
  function back() {
    if (view === MENU) return
    if (view === MAIL_READ) return goTo(MAIL_VIEW)
    goTo(isApp(view) ? HOME : MENU)
  }

  // Resume (ao sair da pausa) avisa quem usa a tela via api.onResume
  function togglePause() {
    paused = !paused
    if (!paused && api.onResume) api.onResume()
  }

  // Play: a primeira vez inicia o jogo (avisa quem usa a tela via api.onPlay)
  function play() {
    if (started) return
    started = true
    if (api.onPlay) api.onPlay()
  }

  // Itens das telas em lista. Cada item: label (texto), act (efeito) ou go (tela nova)
  function itemsFor(v) {
    if (v === MENU) {
      return [
        started
          ? { label: paused ? 'Resume' : 'Pause', act: togglePause }
          : { label: 'Play', act: play },
        { label: `Level: ${LEVELS[level].name}`, go: 'levels' },
        { label: 'Options', go: 'options' },
        { label: 'Credits', go: 'credits' },
        { label: 'Apps', go: HOME },
      ]
    }
    if (v === MAIL_VIEW) {
      return MAILS.map((m, i) => ({
        label: `${m.from}: ${m.subject}`,
        act: () => { mailIdx = i },
        go: MAIL_READ,
      }))
    }
    if (v === 'options') {
      return [
        { label: `Sound: ${sound ? 'ON' : 'OFF'}`, act: () => { sound = !sound } },
        { label: `Narrator voice: ${narrator ? 'ON' : 'OFF'}`, act: () => { narrator = !narrator } },
      ]
    }
    if (v === 'levels') {
      return LEVELS.map((l, i) => ({
        label: l.name,
        act: () => { level = i },
        go: MENU,
      }))
    }
    return null
  }

  // Ativa o item selecionado: aplica o efeito e/ou troca de tela
  function activate(item) {
    if (!item) return
    if (item.act) item.act()
    if (item.go) goTo(item.go)
  }

  function drawStatusBar(now) {
    ctx.fillStyle = COLORS.bar
    ctx.fillRect(0, 0, W, BAR_H)
    ctx.font = font(24)
    ctx.textBaseline = 'middle'

    // Esquerda: botão de voltar (fora do menu principal)
    if (view !== MENU) {
      ctx.textAlign = 'left'
      ctx.fillStyle = COLORS.dim
      const backLabel = view === MAIL_READ ? '< MAIL' : isApp(view) ? '< HOME' : '< MENU'
      ctx.fillText(backLabel, 20, BAR_H / 2)
    }

    // Centro: título da tela
    const titles = {
      [MENU]: !started ? 'GAME MENU · READY' : paused ? 'GAME MENU · PAUSED' : 'GAME MENU · PLAYING',
      options: 'OPTIONS',
      levels: 'SELECT LEVEL',
      credits: 'CREDITS',
      [HOME]: 'NOVA OS',
      [MAIL_READ]: 'Email',
    }
    const title = titles[view] ?? APPS.find((a) => a.id === view)?.name ?? ''
    ctx.textAlign = 'center'
    ctx.fillStyle = COLORS.text
    ctx.fillText(title, W / 2, BAR_H / 2)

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
      ctx.fillStyle = app === APPS[sel] ? COLORS.tileEdge : COLORS.tile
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

  // Lista vertical de itens; o item selecionado fica destacado
  function drawList(items) {
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    items.forEach((item, i) => {
      const y = LIST_TOP + i * (LIST_ROW_H + LIST_GAP)
      ctx.fillStyle = i === sel ? COLORS.tileEdge : COLORS.tile
      ctx.beginPath()
      ctx.roundRect(PAD, y, W - 2 * PAD, LIST_ROW_H, 12)
      ctx.fill()
      ctx.fillStyle = COLORS.text
      ctx.font = font(28)
      ctx.fillText(item.label, PAD + 20, y + LIST_ROW_H / 2)
    })
  }

  function drawCalc() {
    ctx.textBaseline = 'middle'
    // Visor: conta pendente à esquerda, número atual à direita
    const d = CALC_DISPLAY
    ctx.fillStyle = COLORS.bar
    ctx.beginPath()
    ctx.roundRect(PAD, d.y, W - 2 * PAD, d.h, 12)
    ctx.fill()
    ctx.textAlign = 'left'
    ctx.fillStyle = COLORS.dim
    ctx.font = font(22)
    if (calc.op) ctx.fillText(`${calcShow(calc.acc)} ${calc.op}`, PAD + 14, d.y + d.h / 2)
    ctx.textAlign = 'right'
    ctx.fillStyle = COLORS.text
    ctx.font = font(40)
    ctx.fillText(calc.display, W - PAD - 14, d.y + d.h / 2)

    ctx.textAlign = 'center'
    CALC_KEYS.forEach((k, i) => {
      const r = calcKeyRect(k)
      ctx.fillStyle = i === sel ? COLORS.tileEdge : COLORS.tile
      ctx.beginPath()
      ctx.roundRect(r.x, r.y, r.w, r.h, 10)
      ctx.fill()
      ctx.fillStyle = COLORS.text
      ctx.font = font(28)
      ctx.fillText(k.label, r.x + r.w / 2, r.y + r.h / 2)
    })
  }

  // Dashboard mock: 4 indicadores no topo e gráfico de barras do nível de água
  const DASH_KPIS = [
    { label: 'WATER', value: '72%' },
    { label: 'PRESSURE', value: '3.2 bar' },
    { label: 'POWER', value: '88%' },
    { label: 'PUMPS', value: '2/3' },
  ]
  const DASH_WATER = [40, 46, 52, 61, 58, 70, 72, 68] // % por hora, últimas 8 h

  function drawDashboard() {
    const top = BAR_H + 16
    const gap = 8
    const kw = (W - 2 * PAD - 3 * gap) / 4
    const kh = 96
    DASH_KPIS.forEach((k, i) => {
      const x = PAD + i * (kw + gap)
      ctx.fillStyle = COLORS.tile
      ctx.beginPath()
      ctx.roundRect(x, top, kw, kh, 12)
      ctx.fill()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = COLORS.dim
      ctx.font = font(18)
      ctx.fillText(k.label, x + kw / 2, top + 26)
      ctx.fillStyle = COLORS.text
      ctx.font = font(k.value.length > 4 ? 24 : 34)
      ctx.fillText(k.value, x + kw / 2, top + 62)
    })

    // Gráfico de barras
    const cy = top + kh + 16
    const ch = H - PAD - cy
    ctx.fillStyle = COLORS.tile
    ctx.beginPath()
    ctx.roundRect(PAD, cy, W - 2 * PAD, ch, 12)
    ctx.fill()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = COLORS.dim
    ctx.font = font(18)
    ctx.fillText('WATER LEVEL · LAST 8 H', PAD + 14, cy + 22)

    const plotTop = cy + 48
    const plotBottom = cy + ch - 22
    const plotH = plotBottom - plotTop
    const bw = (W - 2 * PAD - 28 - 7 * 10) / DASH_WATER.length
    DASH_WATER.forEach((v, i) => {
      const h = (v / 100) * plotH
      const x = PAD + 14 + i * (bw + 10)
      ctx.fillStyle = i === DASH_WATER.length - 1 ? COLORS.tileEdge : '#2f6fa3'
      ctx.beginPath()
      ctx.roundRect(x, plotBottom - h, bw, h, 4)
      ctx.fill()
    })
    ctx.textAlign = 'center'
    ctx.fillStyle = COLORS.dim
    ctx.font = font(16)
    ctx.fillText('-7h', PAD + 14 + bw / 2, cy + ch - 10)
    ctx.fillText('now', PAD + 14 + (DASH_WATER.length - 1) * (bw + 10) + bw / 2, cy + ch - 10)
  }

  // Leitura de email: remetente e assunto em destaque, corpo quebrado em linhas
  function drawMail() {
    const m = MAILS[mailIdx]
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = COLORS.dim
    ctx.font = font(22)
    ctx.fillText(`From: ${m.from}`, PAD, MAIL_BODY_TOP)
    ctx.fillStyle = COLORS.text
    ctx.font = font(28)
    ctx.fillText(m.subject, PAD, MAIL_BODY_TOP + 40)
    ctx.fillStyle = COLORS.tileEdge
    ctx.fillRect(PAD, MAIL_BODY_TOP + 66, W - 2 * PAD, 2)
    ctx.fillStyle = COLORS.text
    ctx.font = font(22)
    m.body.forEach((line, i) => {
      ctx.fillText(line, PAD, MAIL_BODY_TOP + 96 + i * MAIL_LINE_H)
    })
  }

  function drawCredits() {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const lines = [
      ['novo-jogo', 36, COLORS.text],
      ['working title', 22, COLORS.dim],
      ['', 22, COLORS.dim],
      ['Game design: Gustavo Merling', 24, COLORS.text],
      ['Built with Claude', 24, COLORS.text],
    ]
    lines.forEach(([text, size, color], i) => {
      ctx.fillStyle = color
      ctx.font = font(size)
      ctx.fillText(text, W / 2, BAR_H + 50 + i * 48)
    })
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
    const items = itemsFor(view)
    if (items) {
      drawList(items)
    } else if (view === 'credits') {
      drawCredits()
    } else if (view === HOME) {
      drawHome()
    } else if (view === 'clock') {
      drawClock(now)
    } else if (view === 'calc') {
      drawCalc()
    } else if (view === MAIL_READ) {
      drawMail()
    } else if (view === 'dash') {
      drawDashboard()
    } else {
      const app = APPS.find((a) => a.id === view)
      drawPlaceholder(app.name)
    }
    drawStatusBar(now)
    texture.needsUpdate = true
  }

  // Redesenha só quando a tela muda ou o segundo muda (relógio)
  function update() {
    const now = new Date()
    const key = `${view}|${sel}|${mailIdx}|${started}|${paused}|${level}|${sound}|${narrator}|${calc.display}|${calc.op}|${calc.acc}|${now.toTimeString().slice(0, 8)}`
    if (key === lastKey) return
    lastKey = key
    draw(now)
  }

  // Índice do elemento tocável sob o ponto (px, py) da tela atual; -1 se não há nenhum.
  // Vale para a grade do HOME, as teclas da calculadora e as linhas das listas.
  function indexAt(px, py) {
    if (view === HOME) return APPS.findIndex((a) => inside(tileRect(a), px, py))
    if (view === 'calc') return CALC_KEYS.findIndex((k) => inside(calcKeyRect(k), px, py))
    const items = itemsFor(view)
    if (!items) return -1
    const step = LIST_ROW_H + LIST_GAP
    const i = Math.floor((py - LIST_TOP) / step)
    const inRow = (py - LIST_TOP) - i * step <= LIST_ROW_H
    if (i >= 0 && i < items.length && inRow && px >= PAD && px <= W - PAD) return i
    return -1
  }

  // Toque em coordenadas de textura (u, v de 0 a 1; v = 1 é o topo da tela)
  function tap(u, v) {
    const px = u * W
    const py = (1 - v) * H
    if (py < BAR_H) {
      if (view !== MENU && px < BACK_W) back()
    } else {
      const i = indexAt(px, py)
      if (i >= 0) {
        if (view === HOME) goTo(APPS[i].id)
        else if (view === 'calc') {
          sel = i
          calcPress(CALC_KEYS[i].label)
        } else {
          sel = i
          activate(itemsFor(view)[i])
        }
      }
    }
    lastKey = '' // força redesenho no próximo update
  }

  // Hover com o mouse: o item sob o ponteiro vira a seleção (sem ativar)
  function hover(u, v) {
    const px = u * W
    const py = (1 - v) * H
    if (py < BAR_H) return
    const i = indexAt(px, py)
    if (i >= 0 && i !== sel) {
      sel = i
      lastKey = ''
    }
  }

  // Navegação na HOME (grade 2x2 de apps). Retorna false se não há vizinho.
  function moveHome(dx, dy) {
    const cur = APPS[sel]
    const next = APPS.find((a) => a.col === cur.col + dx && a.row === cur.row + dy)
    if (!next) return false
    sel = APPS.indexOf(next)
    return true
  }

  // Navegação na calculadora (grade de teclas). Retorna false se saiu da grade pela esquerda.
  function moveCalc(dx, dy) {
    const k = CALC_KEYS[sel]
    if (dy !== 0) {
      const row = CALC_ROWS[k.r + dy]
      if (!row) return true
      const c = Math.min(k.c, row.length - 1)
      sel = CALC_KEYS.findIndex((x) => x.r === k.r + dy && x.c === c)
      return true
    }
    const c = k.c + dx
    if (c < 0) return false
    if (c < k.n) sel = CALC_KEYS.findIndex((x) => x.r === k.r && x.c === c)
    return true
  }

  // Controle direcional e OK (ids vindos de WeaponInteractions):
  // setas navegam (HOME e calculadora em grade, listas para cima/baixo);
  // ESQUERDA volta quando não há nada à esquerda; OK ativa o item selecionado.
  // knob1 continua avançando a seleção de listas e teclas.
  function input(id) {
    const items = itemsFor(view)
    const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
    const dir = DIRS[id]
    if (dir) {
      const [dx, dy] = dir
      let handled = false
      if (view === 'calc') handled = moveCalc(dx, dy)
      else if (view === HOME) handled = moveHome(dx, dy)
      else if (items) {
        if (dy !== 0) {
          sel = Math.min(items.length - 1, Math.max(0, sel + dy))
          handled = true
        }
      }
      // Sem destino na direção ESQUERDA: volta (como o botão de voltar de um controle)
      if (!handled && dx < 0) back()
    } else if (id === 'ok') {
      if (view === 'calc') calcPress(CALC_KEYS[sel].label)
      else if (view === HOME) goTo(APPS[sel].id)
      else if (items) activate(items[sel])
    } else if (id === 'knob1' && view === 'calc') {
      sel = (sel + 1) % CALC_KEYS.length
    } else if (id === 'knob1' && items) {
      sel = (sel + 1) % items.length
    }
    lastKey = ''
  }

  const api = {
    mesh,
    tap,
    hover,
    input,
    update,
    play, // aperta Play (uso do jogo, que faz o clique no LCD antes de começar)
    onPlay: null, // função chamada quando Play é apertado (definida por quem usa a tela)
    onResume: null, // função chamada quando Resume é apertado
    setPaused(v) { paused = v }, // pausa pelo jogo (ex.: Esc), para o menu mostrar Resume
    get view() { return view },
    get started() { return started },
    get paused() { return paused },
    get level() { return LEVELS[level].id },
    get sound() { return sound },
    get narrator() { return narrator },
  }
  return api
}
