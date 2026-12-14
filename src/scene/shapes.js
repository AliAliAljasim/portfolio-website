// Point clouds for the scene. Every generator returns n xyz triples, roughly within a radius of 4.
const TAU = Math.PI * 2

function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function build(n, point) {
  const out = new Float32Array(n * 3)
  const random = seeded(2005)
  for (let i = 0; i < n; i++) out.set(point(i, random), i * 3)
  return out
}

// Draws on an offscreen canvas and scatters points over whatever got painted.
function fromCanvas(n, width, depth, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 500
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = ctx.strokeStyle = '#fff'
  paint(ctx)
  const data = ctx.getImageData(0, 0, 900, 500).data
  const filled = []
  for (let y = 0; y < 500; y += 2) {
    for (let x = 0; x < 900; x += 2) if (data[(y * 900 + x) * 4 + 3] > 128) filled.push([x, y])
  }
  const scale = width / 900
  return build(n, (i, random) => {
    const [x, y] = filled[Math.floor(random() * filled.length)]
    return [(x - 450 + random() * 2) * scale, (250 - y + random() * 2) * scale, (random() - 0.5) * depth]
  })
}

const text = (lines, size) => (n) =>
  fromCanvas(n, 10, 0.3, (ctx) => {
    ctx.font = `${size}px Anton, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.letterSpacing = `${size * 0.09}px`
    lines.forEach((line, i) => ctx.fillText(line, 450, 250 + (i - (lines.length - 1) / 2) * size * 1.08))
  })

const fish = (n) =>
  fromCanvas(n, 9, 1.1, (ctx) => {
    ctx.beginPath()
    ctx.moveTo(190, 250)
    ctx.bezierCurveTo(300, 80, 560, 90, 720, 250)
    ctx.bezierCurveTo(560, 410, 300, 420, 190, 250)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(230, 250)
    ctx.lineTo(80, 130)
    ctx.quadraticCurveTo(140, 250, 80, 370)
    ctx.closePath()
    ctx.fill()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(610, 215, 24, 0, TAU)
    ctx.fill()
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.arc(640, 250, 120, 2.3, 4)
    ctx.stroke()
  })

const globe = (n) =>
  build(n, (i, random) => {
    if (i % 6 === 0) {
      const a = random() * TAU
      const r = 4.2 + random() * 0.15
      return [Math.cos(a) * r, Math.cos(a) * r * 0.28, Math.sin(a) * r]
    }
    const y = 1 - (2 * (i + 0.5)) / n
    const around = Math.sqrt(1 - y * y)
    const a = i * 2.39996
    const x = Math.cos(a) * around
    const z = Math.sin(a) * around
    const land = Math.sin(3.1 * x + 1.7) + Math.sin(4.3 * y + 0.4) + Math.sin(3.7 * z + 2.9) > 0.55
    const r = land ? 3.25 : 2.95
    return [x * r, y * r, z * r]
  })

// A packaged die: two square layers, a core grid and pins on all four sides.
const chip = (n) =>
  build(n, (i, random) => {
    const part = random()
    const u = random() * 2 - 1
    const v = random() * 2 - 1
    if (part < 0.3) {
      const pin = (Math.floor(random() * 11) - 5) * 0.46
      const reach = 2.75 + random() * 1.1
      const side = Math.floor(random() * 4)
      const across = pin + (random() - 0.5) * 0.12
      return [[reach, across, 0], [-reach, across, 0], [across, reach, 0], [across, -reach, 0]][side]
    }
    if (part < 0.5) {
      const edge = random() < 0.5
      const s = random() < 0.5 ? -2.7 : 2.7
      return [edge ? u * 2.7 : s, edge ? s : u * 2.7, random() < 0.5 ? 0.25 : -0.25]
    }
    if (part < 0.72) return [u * 2.7, v * 2.7, -0.25]
    const cell = () => (Math.floor(random() * 4) - 1.5) * 0.9 + (random() - 0.5) * 0.66
    return [cell(), cell(), 0.75]
  })

const network = (n) => {
  const layers = [3, 5, 5, 2]
  const nodes = layers.map((count, l) =>
    Array.from({ length: count }, (_, k) => [(l - 1.5) * 2.4, (k - (count - 1) / 2) * 1.35, Math.sin(l * 2 + k * 1.7) * 0.8])
  )
  return build(n, (i, random) => {
    const l = Math.floor(random() * layers.length)
    const node = nodes[l][Math.floor(random() * layers[l])]
    if (random() < 0.45 || l === layers.length - 1) {
      const a = random() * TAU
      const b = Math.acos(2 * random() - 1)
      return [node[0] + 0.28 * Math.sin(b) * Math.cos(a), node[1] + 0.28 * Math.sin(b) * Math.sin(a), node[2] + 0.28 * Math.cos(b)]
    }
    const next = nodes[l + 1][Math.floor(random() * layers[l + 1])]
    const t = random()
    return node.map((value, axis) => value + (next[axis] - value) * t)
  })
}

const waves = (n) => {
  const side = Math.floor(Math.sqrt(n))
  return build(n, (i) => {
    const x = ((i % side) / side - 0.5) * 9
    const z = ((Math.floor(i / side) % side) / side - 0.5) * 7
    const y = Math.sin(x * 1.1) * 0.55 + Math.cos(z * 1.4 + x * 0.4) * 0.5 + x * 0.22
    return [x, y, z]
  })
}

const bars = (n) => {
  const heights = [1.4, 2.1, 1.8, 3.1, 3.9, 5.4]
  return build(n, (i, random) => {
    const k = Math.floor(random() * heights.length)
    const face = Math.floor(random() * 3)
    const u = random() - 0.5
    const h = random() * heights[k]
    const x = (k - 2.5) * 1.35
    if (face === 0) return [x + u * 0.8, h - 2.7, 0.4]
    if (face === 1) return [x + (random() < 0.5 ? -0.4 : 0.4), h - 2.7, u * 0.8]
    return [x + u * 0.8, heights[k] - 2.7, (random() - 0.5) * 0.8]
  })
}

// Three stacked planes: hardware, software, interface.
const layers = (n) =>
  build(n, (i, random) => {
    const level = i % 3
    let u = random() * 2 - 1
    let v = random() * 2 - 1
    if (level === 0) u = Math.round(u * 7) / 7
    if (level === 1) v = Math.round(v * 7) / 7
    return [u * 2.8, (level - 1) * 1.7 + (random() - 0.5) * 0.04, v * 2.8]
  })

// A toothed wheel with a hub and spokes.
const gear = (n) =>
  build(n, (i, random) => {
    const a = random() * TAU
    const part = random()
    const tooth = Math.sin(a * 12) > 0.15 ? 3.7 : 3.1
    let r = tooth
    if (part > 0.45) r = 2.2 + random() * 0.9
    if (part > 0.72) r = 0.7 + random() * 0.35
    if (part > 0.85) {
      const spoke = (Math.floor(random() * 6) / 6) * TAU
      const d = 1 + random() * 1.3
      return [Math.cos(spoke) * d + (random() - 0.5) * 0.25, Math.sin(spoke) * d + (random() - 0.5) * 0.25, (random() - 0.5) * 0.5]
    }
    return [Math.cos(a) * r, Math.sin(a) * r, random() < 0.5 ? 0.35 : -0.35]
  })

// The Rook mark: a book with a ribbon.
const book = (n) =>
  fromCanvas(n, 11, 1.2, (ctx) => {
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.lineWidth = 24
    ctx.beginPath()
    ctx.roundRect(285, 45, 330, 420, 36)
    ctx.stroke()
    ctx.beginPath()
    ;[[470, 30], [545, 30], [545, 220], [508, 188], [470, 220]].forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.fill()
    ctx.lineWidth = 27
    ctx.beginPath()
    ctx.moveTo(355, 310)
    ctx.lineTo(485, 310)
    ctx.moveTo(355, 370)
    ctx.lineTo(435, 370)
    ctx.stroke()
  })

// A wren: round body, short beak, tail cocked straight up.
const wren = (n) =>
  fromCanvas(n, 10, 1.1, (ctx) => {
    ctx.beginPath()
    ctx.ellipse(440, 290, 160, 120, -0.2, 0, TAU)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(565, 190, 82, 0, TAU)
    ctx.fill()
    ctx.beginPath()
    ;[[630, 160], [745, 178], [635, 212]].forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.fill()
    ctx.beginPath()
    ;[[345, 300], [190, 70], [255, 55], [420, 230]].forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.fill()
    ctx.lineWidth = 14
    ctx.beginPath()
    ctx.moveTo(430, 390)
    ctx.lineTo(405, 470)
    ctx.lineTo(455, 470)
    ctx.moveTo(500, 385)
    ctx.lineTo(490, 470)
    ctx.lineTo(540, 470)
    ctx.stroke()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(590, 170, 15, 0, TAU)
    ctx.fill()
  })

// A record with a label, a sheen that shows it turning, and a tonearm resting outside it.
const vinyl = (n) =>
  build(n, (i, random) => {
    const part = random()
    if (part < 0.07) {
      const t = random()
      const [x, y] = t < 0.7 ? [4.1 - t * 0.6, 3.2 - t * 5] : [3.68 - (t - 0.7) * 4, -0.3 - (t - 0.7) * 2.2]
      return [x + (random() - 0.5) * 0.16, y + (random() - 0.5) * 0.16, 0.5]
    }
    let a = random() * TAU
    let r = 1.25 + Math.floor(random() * 11) * 0.19 + (random() - 0.5) * 0.04
    if (part < 0.22) r = Math.sqrt(random()) * 1.05 + 0.12
    else if (part < 0.42) {
      a = (random() < 0.5 ? 0.7 : 3.84) + (random() - 0.5) * 0.5
      r = 1.25 + random() * 2
    }
    return [Math.cos(a) * r, Math.sin(a) * r, 0]
  })

// A murmuration of starlings.
const flock = (n) =>
  build(n, (i, random) => {
    const a = random() * TAU
    const b = Math.acos(2 * random() - 1)
    const r = Math.cbrt(random())
    const x = Math.sin(b) * Math.cos(a) * r * 4.2
    return [x, Math.cos(b) * r * 1.9 + Math.sin(x * 0.9) * 0.9, Math.sin(b) * Math.sin(a) * r * 2]
  })

// A budget ring cut into categories, one slice pulled out.
const donut = (n) => {
  const slices = [0.34, 0.24, 0.18, 0.14, 0.1]
  return build(n, (i, random) => {
    let pick = random()
    let k = 0
    let start = 0
    while (k < slices.length - 1 && pick > slices[k]) {
      pick -= slices[k]
      start += slices[k]
      k++
    }
    const a = (start + 0.012 + random() * (slices[k] - 0.024)) * TAU
    const mid = (start + slices[k] / 2) * TAU
    const r = 2 + Math.sqrt(random()) * 1.4
    const out = k === 0 ? 0.55 : 0
    const z = random() < 0.7 ? (random() < 0.5 ? 0.4 : -0.4) : (random() - 0.5) * 0.8
    return [Math.cos(a) * r + Math.cos(mid) * out, Math.sin(a) * r + Math.sin(mid) * out, z]
  })
}

const dust = (n) =>
  build(n, (i, random) => [(random() - 0.5) * 30, (random() - 0.5) * 18, (random() - 0.5) * 12 - 3])

export const SHAPES = {
  name: text(['ALI ALI', 'AL-JASIM'], 196),
  hello: text(['HELLO'], 290),
  fish, globe, chip, network, waves, bars, layers, gear, book, wren, vinyl, flock, donut, dust
}
