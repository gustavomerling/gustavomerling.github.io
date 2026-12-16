// Headless screenshot helper for visual verification (see DESIGN.md §8).
//
// Usage (from game/):
//   npm.cmd run shot -- [url] [output.png] [--width=1280] [--height=720] [--wait=1200] [--timeout=30000] [--gpu]
//
// Defaults: url = http://localhost:5173, output = screenshots/shot-<timestamp>.png
// Exits non-zero when the page cannot be loaded or the screenshot cannot be written.
// Prints a blank-frame warning when the captured image is (nearly) a single color.

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { chromium } from 'playwright'

const DEFAULTS = {
  url: 'http://localhost:5173',
  width: 1280,
  height: 720,
  wait: 1200,
  timeout: 30_000,
  canvasWait: 5_000,
}

function parseArgs(argv) {
  const options = { ...DEFAULTS, out: '', fullGpu: false }
  const positional = []

  for (const arg of argv) {
    if (!arg.startsWith('--')) {
      positional.push(arg)
      continue
    }
    const [rawKey, ...rest] = arg.slice(2).split('=')
    const value = rest.join('=')
    switch (rawKey) {
      case 'url':
        options.url = value
        break
      case 'out':
        options.out = value
        break
      case 'width':
        options.width = toPositiveInt(value, 'width')
        break
      case 'height':
        options.height = toPositiveInt(value, 'height')
        break
      case 'wait':
        options.wait = toNonNegativeInt(value, 'wait')
        break
      case 'timeout':
        options.timeout = toPositiveInt(value, 'timeout')
        break
      case 'gpu':
        options.fullGpu = true
        break
      default:
        throw new Error(`Unknown option: ${arg}`)
    }
  }

  for (const arg of positional) {
    if (/\.(png|jpe?g)$/i.test(arg)) {
      options.out = options.out || arg
    } else {
      options.url = arg
    }
  }

  if (!/^https?:\/\//i.test(options.url)) {
    options.url = `http://${options.url}`
  }
  if (!options.out) {
    options.out = path.join('screenshots', `shot-${timestamp()}.png`)
  }
  options.out = path.resolve(process.cwd(), options.out)
  return options
}

function toPositiveInt(value, name) {
  const parsed = Number(value)
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`--${name} must be a positive integer, got "${value}"`)
  }
  return parsed
}

function toNonNegativeInt(value, name) {
  const parsed = Number(value)
  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`--${name} must be a non-negative integer, got "${value}"`)
  }
  return parsed
}

function timestamp() {
  const now = new Date()
  const pad = (part) => String(part).padStart(2, '0')
  return (
    `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}` +
    `-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
  )
}

function launchArgs(fullGpu) {
  const common = ['--ignore-gpu-blocklist', '--enable-webgl', '--hide-scrollbars', '--mute-audio']
  if (fullGpu) {
    return [...common, '--enable-gpu']
  }
  return [...common, '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
}

async function analyzeFrame(page, pngBuffer) {
  // Decode the captured PNG inside the browser (OffscreenCanvas) to get luminance stats.
  const base64 = pngBuffer.toString('base64')
  return page.evaluate(async (b64) => {
    const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob()
    const bitmap = await createImageBitmap(blob)
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) {
      return null
    }
    ctx.drawImage(bitmap, 0, 0)
    const { data } = ctx.getImageData(0, 0, bitmap.width, bitmap.height)
    const buckets = new Set()
    let sum = 0
    let sumSq = 0
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
      sum += lum
      sumSq += lum * lum
      buckets.add(((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4))
    }
    const pixels = data.length / 4
    const mean = sum / pixels
    const stdDev = Math.sqrt(Math.max(0, sumSq / pixels - mean * mean))
    return {
      width: bitmap.width,
      height: bitmap.height,
      mean: Math.round(mean * 10) / 10,
      stdDev: Math.round(stdDev * 10) / 10,
      colors: buckets.size,
    }
  }, base64)
}

async function main() {
  const options = parseArgs(process.argv.slice(2))
  const consoleErrors = []
  const pageErrors = []

  await mkdir(path.dirname(options.out), { recursive: true })

  const browser = await chromium.launch({ headless: true, args: launchArgs(options.fullGpu) })
  try {
    const context = await browser.newContext({
      viewport: { width: options.width, height: options.height },
      deviceScaleFactor: 1,
    })
    const page = await context.newPage()
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text())
      }
    })
    page.on('pageerror', (error) => {
      pageErrors.push(error.message)
    })

    try {
      await page.goto(options.url, { waitUntil: 'load', timeout: options.timeout })
    } catch (error) {
      throw new Error(
        `Could not load ${options.url} (${error instanceof Error ? error.message : String(error)}). ` +
          'Is the dev server running? Start it with `npm.cmd run dev` in game/.',
      )
    }

    let hasCanvas = true
    try {
      await page.waitForSelector('canvas', { state: 'attached', timeout: options.canvasWait })
    } catch {
      hasCanvas = false
    }

    await page.waitForTimeout(options.wait)
    const pngBuffer = await page.screenshot({ type: 'png' })
    await writeFile(options.out, pngBuffer)

    let stats = null
    try {
      stats = await analyzeFrame(page, pngBuffer)
    } catch {
      stats = null
    }

    console.log(`Saved ${path.relative(process.cwd(), options.out)}`)
    if (stats) {
      console.log(
        `Frame: ${stats.width}x${stats.height}, mean luminance ${stats.mean}, stdDev ${stats.stdDev}, ` +
          `${stats.colors} color buckets`,
      )
      if (stats.stdDev < 1) {
        console.warn('Warning: screenshot looks blank (near-uniform color). Check WebGL flags / wait time.')
      }
    }
    if (!hasCanvas) {
      console.log(`Note: no <canvas> found within ${options.canvasWait} ms (page may not render WebGL yet).`)
    }
    if (consoleErrors.length > 0) {
      console.warn(`Console errors (${consoleErrors.length}):`)
      for (const text of consoleErrors.slice(0, 5)) {
        console.warn(`  - ${text}`)
      }
    }
    if (pageErrors.length > 0) {
      console.warn(`Page errors (${pageErrors.length}):`)
      for (const text of pageErrors.slice(0, 5)) {
        console.warn(`  - ${text}`)
      }
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(`shot failed: ${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
})
