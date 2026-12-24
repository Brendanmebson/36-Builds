#!/usr/bin/env node
// Shared brand asset tool for every project in this repo.
//
//   node tools/brand-kit/brand-kit.mjs fonts
//   node tools/brand-kit/brand-kit.mjs text --text "QueueKit" --font inter --weight 600 --size 64 --tracking -0.02 --color "#1D1D1F" --out brand/src/wordmark.svg
//   node tools/brand-kit/brand-kit.mjs export <project>/brand
//
// `text` turns a string into outlined <path>s, so wordmarks render identically without the font installed.
// `export` rasterises the SVG sources in <brand>/src into every size the apps, browsers and stores need.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import { Resvg } from '@resvg/resvg-js'
import pngToIco from 'png-to-ico'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

const FONTS = [
  'inter', 'geist-sans', 'geist-mono', 'manrope', 'dm-sans', 'space-grotesk', 'ibm-plex-sans', 'outfit',
  'plus-jakarta-sans', 'sora', 'fraunces', 'instrument-serif', 'jetbrains-mono', 'figtree', 'onest', 'bricolage-grotesque',
]

const parseArgs = (argv) => {
  const out = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) out[a.slice(2)] = argv[i + 1]?.startsWith('--') || argv[i + 1] === undefined ? true : argv[++i]
    else out._.push(a)
  }
  return out
}

const fontFile = (font, weight, style = 'normal') => {
  const dir = path.join(HERE, 'node_modules/@fontsource', font, 'files')
  if (!fs.existsSync(dir)) throw new Error(`Unknown font "${font}". Run "fonts" to list them.`)
  const file = path.join(dir, `${font}-latin-${weight}-${style}.woff`)
  if (!fs.existsSync(file)) {
    const weights = [...new Set(fs.readdirSync(dir).filter((f) => f.includes('-latin-') && f.endsWith('.woff')).map((f) => f.split('-latin-')[1].split('-')[0]))]
    throw new Error(`${font} has no ${weight} ${style}. Available weights: ${weights.join(', ')}`)
  }
  return file
}

const listFonts = () => {
  for (const font of FONTS) {
    const dir = path.join(HERE, 'node_modules/@fontsource', font, 'files')
    if (!fs.existsSync(dir)) continue
    const files = fs.readdirSync(dir).filter((f) => f.includes('-latin-') && !f.includes('-ext-') && f.endsWith('.woff'))
    const weights = [...new Set(files.map((f) => f.split('-latin-')[1].replace('.woff', '')))].sort()
    console.log(`${font.padEnd(22)} ${weights.join('  ')}`)
  }
}

const outlineText = ({ text, font = 'inter', weight = '600', style = 'normal', size = '64', tracking = '0', color = '#1D1D1F', out }) => {
  const buf = fs.readFileSync(fontFile(font, weight, style))
  const f = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
  const px = Number(size)
  const letterSpacing = Number(tracking) * px
  let x = 0
  const paths = []
  // Per-character lookup: skips GSUB, which opentype.js only partly supports and wordmarks don't need.
  const glyphs = [...text].map((ch) => f.charToGlyph(ch))
  glyphs.forEach((g, i) => {
    paths.push(g.getPath(x, 0, px))
    x += (g.advanceWidth / f.unitsPerEm) * px
    if (i < glyphs.length - 1) x += (f.getKerningValue(g, glyphs[i + 1]) / f.unitsPerEm) * px + letterSpacing
  })
  // Serialise commands ourselves: opentype.js's toPathData rounding emits NaN for some glyph/size combinations.
  const n = (v) => +v.toFixed(2)
  const d = paths.flatMap((p) => p.commands).map((c) => {
    if (c.type === 'M' || c.type === 'L') return `${c.type}${n(c.x)} ${n(c.y)}`
    if (c.type === 'Q') return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
    if (c.type === 'C') return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
    return 'Z'
  }).join('')
  const box = paths.reduce((b, p) => {
    const bb = p.getBoundingBox()
    return { x1: Math.min(b.x1, bb.x1), y1: Math.min(b.y1, bb.y1), x2: Math.max(b.x2, bb.x2), y2: Math.max(b.y2, bb.y2) }
  }, { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity })
  // Vertical box uses the font's cap height and descender so separate wordmarks share a baseline.
  const ascent = (f.tables.os2?.sCapHeight || f.ascender * 0.7) / f.unitsPerEm * px
  const descent = Math.max(box.y2, 0)
  const vb = [box.x1, -ascent, box.x2 - box.x1, ascent + descent].map((n) => +n.toFixed(2))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}"><path fill="${color}" d="${d}"/></svg>\n`
  if (out) {
    fs.mkdirSync(path.dirname(out), { recursive: true })
    fs.writeFileSync(out, svg)
    console.log(`wrote ${out}  (${vb[2]} x ${vb[3]}, cap-height ${ascent.toFixed(2)})`)
  } else process.stdout.write(svg)
}

const render = (svgFile, { width, height, background } = {}) => {
  const svg = fs.readFileSync(svgFile, 'utf8')
  const fitTo = width ? { mode: 'width', value: width } : height ? { mode: 'height', value: height } : { mode: 'original' }
  return new Resvg(svg, { fitTo, background, font: { loadSystemFonts: false } }).render().asPng()
}

const exportBrand = async (brandDir) => {
  const src = path.join(brandDir, 'src')
  const out = path.join(brandDir, 'export')
  const need = (name) => {
    const p = path.join(src, name)
    if (!fs.existsSync(p)) throw new Error(`Missing ${p}`)
    return p
  }
  const optional = (name) => (fs.existsSync(path.join(src, name)) ? path.join(src, name) : null)
  const meta = JSON.parse(fs.readFileSync(path.join(brandDir, 'brand.json'), 'utf8'))
  fs.rmSync(out, { recursive: true, force: true })
  for (const d of ['icon', 'mark', 'lockup', 'web', 'social']) fs.mkdirSync(path.join(out, d), { recursive: true })
  const write = (rel, buf) => { fs.writeFileSync(path.join(out, rel), buf); return rel }
  const made = []

  // App icon: the full-bleed square tile used for favicons, PWA and store icons.
  const icon = need('app-icon.svg')
  for (const s of [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024]) made.push(write(`icon/app-icon-${s}.png`, render(icon, { width: s })))
  const iconDark = optional('app-icon-dark.svg')
  if (iconDark) for (const s of [180, 512, 1024]) made.push(write(`icon/app-icon-dark-${s}.png`, render(iconDark, { width: s })))
  const maskable = optional('app-icon-maskable.svg')
  if (maskable) for (const s of [192, 512]) made.push(write(`icon/app-icon-maskable-${s}.png`, render(maskable, { width: s })))
  const mono = optional('icon-monochrome.svg')
  if (mono) for (const s of [96, 512]) made.push(write(`icon/icon-monochrome-${s}.png`, render(mono, { width: s })))

  // Mark: the bare symbol, for in-app headers and docs.
  for (const [name, file] of [['mark', need('mark.svg')], ['mark-dark', optional('mark-dark.svg')], ['mark-mono-black', optional('mark-mono-black.svg')], ['mark-mono-white', optional('mark-mono-white.svg')]]) {
    if (!file) continue
    fs.copyFileSync(file, path.join(out, `mark/${name}.svg`))
    for (const s of [64, 128, 256, 512]) made.push(write(`mark/${name}-${s}.png`, render(file, { width: s })))
  }

  // Lockups: mark plus wordmark, for light and dark surfaces.
  for (const name of ['lockup-horizontal', 'lockup-horizontal-dark', 'lockup-stacked', 'lockup-stacked-dark', 'wordmark', 'wordmark-dark']) {
    const file = optional(`${name}.svg`)
    if (!file) continue
    fs.copyFileSync(file, path.join(out, `lockup/${name}.svg`))
    for (const h of [32, 64, 128]) made.push(write(`lockup/${name}@${h}h.png`, render(file, { height: h })))
  }

  // Web: favicon set and manifest.
  made.push(write('web/favicon.ico', await pngToIco([16, 32, 48].map((s) => render(icon, { width: s })))))
  fs.copyFileSync(optional('favicon.svg') || icon, path.join(out, 'web/favicon.svg')); made.push('web/favicon.svg')
  made.push(write('web/apple-touch-icon.png', render(icon, { width: 180 })))
  made.push(write('web/icon-192.png', render(icon, { width: 192 })))
  made.push(write('web/icon-512.png', render(icon, { width: 512 })))
  if (maskable) made.push(write('web/icon-maskable-512.png', render(maskable, { width: 512 })))
  const manifest = {
    name: meta.name,
    short_name: meta.short_name || meta.name,
    description: meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: meta.background_color || '#FFFFFF',
    theme_color: meta.theme_color || meta.accent,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ...(maskable ? [{ src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] : []),
    ],
  }
  made.push(write('web/site.webmanifest', JSON.stringify(manifest, null, 2) + '\n'))

  // Social: Open Graph / Twitter card and a square avatar.
  const og = optional('og-image.svg')
  if (og) made.push(write('social/og-image.png', render(og, { width: 1200 })))
  const ogDark = optional('og-image-dark.svg')
  if (ogDark) made.push(write('social/og-image-dark.png', render(ogDark, { width: 1200 })))
  made.push(write('social/avatar-400.png', render(icon, { width: 400 })))

  console.log(`Exported ${made.length} files to ${out}`)
  for (const m of made) console.log(`  ${m}`)
}

const [cmd, ...rest] = process.argv.slice(2)
const args = parseArgs(rest)
try {
  if (cmd === 'fonts') listFonts()
  else if (cmd === 'text') outlineText(args)
  else if (cmd === 'export') await exportBrand(path.resolve(args._[0] || 'brand'))
  else console.log('Usage: brand-kit.mjs fonts | text --text "Name" --font inter --weight 600 [--size 64 --tracking -0.02 --color #1D1D1F --out file.svg] | export <brand-dir>')
} catch (e) {
  console.error(`brand-kit: ${e.message}`)
  process.exit(1)
}
