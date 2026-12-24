// Live progress for the 36-project build. Run: node build-progress.mjs   (Ctrl+C to quit)
import fs from 'node:fs'

const DIR = new URL('./.build/', import.meta.url).pathname
const STAGES = ['build', 'brand', 'polish']

const render = () => {
  const projects = JSON.parse(fs.readFileSync(`${DIR}projects.json`, 'utf8'))
  const done = (stage, slug) => fs.existsSync(`${DIR}reports/${stage}-${slug}.json`)
  const running = fs.existsSync(`${DIR}running.txt`) ? fs.readFileSync(`${DIR}running.txt`, 'utf8').trim().split('\n').filter(Boolean) : []

  console.clear()
  console.log(STAGES.map((s) => `${s[0].toUpperCase()}${s.slice(1)} ${projects.filter(([, slug]) => done(s, slug)).length}/36`).join('   ') + `   (${new Date().toLocaleTimeString()})\n`)
  console.log('Running now:')
  for (const r of running) console.log(`  > ${r}`)
  console.log('')
  for (const [folder, slug] of projects) {
    const marks = STAGES.map((s) => (done(s, slug) ? '✓' : running.includes(`${s}:${slug}`) ? '>' : '·')).join(' ')
    console.log(`  ${marks}  ${slug.padEnd(14)} ${folder}`)
  }
  console.log('\n  columns: build brand polish   ✓ done  > running  · waiting')
}

render()
setInterval(render, 5000)
