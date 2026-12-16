// A print-like height field inspired by the hills of Bohol. Redraw only on
// theme changes. All coordinates below are in a fixed 1000 x 720 artboard.
export function draw(sky, disc, terrain, light) {
  const background = sky.getContext('2d')
  const solar = disc.getContext('2d')
  const ctx = terrain.getContext('2d')
  if (!background || !solar || !ctx) return
  background.clearRect(0, 0, sky.width, sky.height)
  const scale = terrain.width / 1000
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, 1000, 720)
  let seed = 7648
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const { sin, exp, PI, pow } = Math
  const tone = (a) => (light ? 'rgba(42,74,25,' + a + ')' : 'rgba(191,255,92,' + a + ')')
  const ground = light ? '#f3f5ef' : '#0a0b0c'
  const sx = 588,
    sy = 264,
    radius = 128
  const haze = background.createRadialGradient(sx, sy, 10, sx, sy, 426)
  haze.addColorStop(0, tone(0.25))
  haze.addColorStop(0.45, tone(0.07))
  haze.addColorStop(1, tone(0))
  background.fillStyle = haze
  background.fillRect(0, 0, 1000, 720)
  const circle = (x, y, r) => {
    background.beginPath()
    background.arc(x, y, r, 0, 2 * PI)
    background.fill()
  }
  for (let i = 0; i < 135; i++) {
    background.fillStyle = tone(0.12 + 0.48 * rand())
    circle(180 + rand() * 810, 50 + rand() * 345, rand() * 1.3)
  }
  // Keep the moving layer exactly the size of the disc.
  solar.setTransform(scale, 0, 0, scale, (radius - sx) * scale, (radius - sy) * scale)
  solar.clearRect(sx - radius, sy - radius, 2 * radius, 2 * radius)
  solar.save()
  solar.beginPath()
  solar.arc(sx, sy, radius, 0, PI * 2)
  solar.clip()
  const sun = solar.createLinearGradient(0, sy - radius, 0, sy + radius)
  sun.addColorStop(0, light ? '#a7df19' : '#daff87')
  sun.addColorStop(0.58, light ? '#95c82d' : '#b3fc39')
  sun.addColorStop(1, light ? '#598729' : '#608d24')
  solar.fillStyle = sun
  solar.fillRect(sx - radius, sy - radius, 2 * radius, 2 * radius)
  for (let i = 0; i < 16; i++) {
    solar.fillStyle = ground
    solar.globalAlpha = 0.44 + i * 0.03
    solar.fillRect(sx - radius, sy - 9 + i * 8.6, 2 * radius, 0.65 + i * 0.35)
  }
  solar.restore()
  // Different wavelengths break up the contour edges without changing on scroll.
  const ridge = (x, k) =>
    sin(x * 0.09 + k) * 1.1 +
    sin(0.22 * x + 3 * k) * 0.68 +
    sin(x * 0.55 + k) * 0.32 +
    sin(x * 1.1) * 0.27
  const hill = (x, c, w) => exp(-pow(Math.abs((x - c) / w), 2.1))
  const rows = [
    [
      368,
      0.33,
      [
        [196, 75, 63],
        [350, 93, 81],
        [485, 68, 42],
        [605, 86, 71],
        [725, 68, 34],
        [935, 118, 89],
      ],
    ],
    [
      418,
      0.52,
      [
        [210, 123, 60],
        [427, 92, 94],
        [570, 80, 37],
        [683, 90, 120],
        [820, 91, 90],
        [939, 65, 125],
      ],
    ],
    [
      500,
      0.78,
      [
        [145, 92, 64],
        [308, 138, 161],
        [530, 126, 45],
        [700, 145, 68],
        [851, 126, 178],
        [1024, 96, 131],
      ],
    ],
    [
      600,
      1,
      [
        [0, 133, 98],
        [178, 110, 66],
        [422, 144, 112],
        [560, 131, 67],
        [718, 128, 191],
        [939, 130, 102],
      ],
    ],
    [
      706,
      0.75,
      [
        [70, 149, 190],
        [275, 153, 154],
        [500, 142, 80],
        [795, 140, 117],
        [978, 147, 184],
      ],
    ],
  ]
  rows.forEach(([base, strength, peaks], layer) => {
    const profile = (x, t) => {
      let y = base
      for (const [c, w, h] of peaks) y -= h * hill(x, c + (c - 480) * t * 0.19, w * (1 + t * 0.22))
      return (
        y + sin(x * 0.03 + layer + t * 7) * 5 + sin(x * 0.012 - layer) * 10 + ridge(x, layer) * 1.15
      )
    }
    ctx.beginPath()
    for (let x = 0; x <= 1000; x += 1) ctx.lineTo(x, profile(x, 0))
    ctx.lineTo(1000, 720)
    ctx.lineTo(0, 720)
    ctx.closePath()
    ctx.fillStyle = ground
    ctx.fill()
    const mist = ctx.createLinearGradient(0, base - 175, 0, base + 55)
    mist.addColorStop(0, tone(0.07))
    mist.addColorStop(1, tone(0))
    ctx.fillStyle = mist
    ctx.fill()
    // Lines and stipple describe the light falling from the centre of the valley.
    for (let j = 0; j < 64; j++) {
      const t = j / 64,
        step = layer < 2 ? 3 : 4
      let py = 0
      const line = new Path2D()
      for (let x = 0; x <= 1000; x += step) {
        const y = profile(x, t) + t * 252 + t * (base - profile(x, t)) * 0.45
        if (y > 723) {
          py = y
          line.moveTo(x, y)
          continue
        }
        const slope = (y - py) / step
        const sunward = Math.max(-0.24, Math.min(1, slope * (sx > x ? 1 : -1)))
        const v = strength * (0.44 + 0.68 * sunward) * (1 - t) ** 2
        const r = 0.52 + rand() * 0.56 + Math.max(0, sunward) * 0.45
        ctx.fillStyle = tone(Math.min(1, v * (0.5 + rand())))
        ctx.fillRect(x + rand() * 0.84, y + rand() * 0.95, r, r)
        if (j === 0 || j % 2 === 0) line.lineTo(x, y)
        py = y
      }
      if (j === 0 || j % 2 === 0) {
        ctx.strokeStyle = tone((j === 0 ? 0.93 : 0.43) * strength * (1 - t) ** 2)
        ctx.lineWidth = j === 0 ? 1.35 : 0.74
        ctx.stroke(line)
      }
    }
  })
  grain(solar, rand)
  grain(ctx, rand)
}

function grain(ctx, rand) {
  const { canvas } = ctx
  const pix = ctx.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < pix.data.length; i += 4) {
    if (!pix.data[i + 3]) continue
    const grain = (rand() - 0.5) * (pix.data[i + 1] > 104 ? 33 : 11)
    pix.data[i] += grain
    pix.data[i + 1] += grain
    pix.data[i + 2] += grain
  }
  ctx.putImageData(pix, 0, 0)
}
