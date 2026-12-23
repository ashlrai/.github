// Draws the picture on top of the organization's profile: ten tools, each a thread that
// starts on the day its repository was made, wound into the loop of Spool's mark.
// Run `node profile/assets/spool/draw.mjs`. It writes the four SVG files beside it.
import { writeFileSync } from 'node:fs'

const tools = [
  ['Ashlr AO', 'one place to see every agent', '2026-02-24'],
  ['Phantom Secrets', 'a key the agent never sees', '2026-03-27'],
  ['AshlrCode', 'when one maker stops, another goes on', '2026-04-01'],
  ['Ashlr Plugin', 'less to read, and a count of it', '2026-04-15'],
  ['Ashlr Workbench', 'models on your own computer', '2026-04-16'],
  ['Ashlr Pulse', 'show the work, keep the words private', '2026-04-22'],
  ['Ashlr MD', 'what agents write, as a page', '2026-06-03'],
  ['Phantom', 'a person on the board, not in the loop', '2026-06-09'],
  ['Locus', 'the right account, every time', '2026-08-07'],
  ['Lexicon', 'names that come out right', '2026-09-19'],
]
const FIRST = Date.parse('2026-02-24'), LAST = Date.parse('2026-12-21') // Spool's repository

// Spool's colors, from brand/README.md in ashlrai/spool.
const themes = {
  '': { dye: '#3F4BD1', wash: '#A2AFFF', ink: '#171A3D', soft: '#575C7C', line: '#DFE2F2' },
  '-dark': { dye: '#A2AFFF', wash: '#5A68DD', ink: '#F2F4FA', soft: '#A6ACC4', line: '#30343F' },
}
const n = (x) => +x.toFixed(2)

// The lying loop of the mark for one strand, `d` outside its middle line. The two circles
// keep the mark's proportions, so every strand crosses at the same angle.
function loop(x, y, r, d) {
  const D = r * 94 / 39, c = 2 * r / D, s = Math.sqrt(1 - c * c), a = r + d, b = r - d, X = x + D
  return {
    behind: `A${n(a)} ${n(a)} 0 0 1 ${n(x + a * c)} ${n(y - a * s)}L${n(X - b * c)} ${n(y + b * s)}A${n(b)} ${n(b)} 0 0 0 ${n(X)} ${n(y + b)}`,
    front: `M${n(X)} ${n(y + b)}A${n(b)} ${n(b)} 0 1 0 ${n(X - b * c)} ${n(y - b * s)}L${n(x + a * c)} ${n(y + a * s)}A${n(a)} ${n(a)} 0 1 1 ${n(x)} ${n(y - a)}`,
    top: n(y - a),
  }
}

function draw(wide, t) {
  const g = wide
    ? { w: 1280, h: 480, row: 44, y0: 24, t0: 452, t1: 800, x: 998, y: 212, r: 74, size: 17 }
    : { w: 390, h: 610, row: 36, y0: 18, t0: 150, t1: 322, x: 118, y: 464, r: 56, size: 15 }
  const pitch = g.r * 26 / 39 / tools.length, thick = pitch * 0.8
  const at = (day) => g.t0 + (Date.parse(day) - FIRST) / (LAST - FIRST) * (g.t1 - g.t0)
  const threads = [], lines = [], back = [], front = [], beads = [], text = []
  tools.forEach(([name, idea, day], i) => {
    const y = g.y0 + i * g.row, x = n(at(day)), late = n(i * 0.09)
    const d = (4.5 - i) * pitch, strand = loop(g.x, g.y, g.r, d)
    if (wide) {
      const from = 690, to = g.x - g.r * 1.45
      threads.push(`M${x} ${y}H${from}C${from + 105} ${y} ${n(to - 105)} ${strand.top} ${n(to)} ${strand.top}H${g.x}`)
    } else {
      // On a phone the threads turn down at the edge, like a cable, and come in from the right.
      const edge = g.w - 4 - i * pitch, R = 16 + (9 - i) * pitch, end = g.y - g.r + d
      threads.push(`M${x} ${y}H${n(edge - R)}A${n(R)} ${n(R)} 0 0 1 ${n(edge)} ${n(y + R)}V${n(end - R)}A${n(R)} ${n(R)} 0 0 1 ${n(edge - R)} ${n(end)}H${n(g.x + g.r * 94 / 39)}`)
    }
    const starts = wide ? Math.max(400, 156 + idea.length * 7.4) : 138
    lines.push(`M${n(starts)} ${y}H${n(x - 10)}`)
    beads.push(`<circle cx="${x}" cy="${y}" r="5"/>`)
    threads[i] = `<path style="--late:${late}s" d="${threads[i]}"/>`
    back.push(`<path style="--late:${n(late + 1.3)}s" d="M${g.x} ${strand.top}${strand.behind}"/>`)
    front.push(`<path style="--late:${n(late + 1.7)}s" d="${strand.front}"/>`)
    text.push(`<text x="0" y="${n(y + g.size * 0.34)}"><tspan class="name">${name}</tspan>${wide ? `<tspan x="146" class="idea">${idea}</tspan>` : ''}</text>`)
  })
  const gap = loop(g.x, g.y, g.r, 0).front, D = g.r * 94 / 39, mid = g.x + D / 2
  const under = g.y + g.r * 1.33 + (wide ? 44 : 34)
  const label = `<text x="${n(mid)}" y="${n(under)}" text-anchor="middle"><tspan class="spool">Spool</tspan><tspan class="idea" x="${n(mid)}" dy="26">all of your agents, one loop</tspan></text>`
  const months = wide
    ? [['February 2026', g.t0, 'start'], ['December', g.t1 + 50, 'middle']].map(([m, x, a]) => `<text class="idea" x="${x}" y="${g.h - 8}" text-anchor="${a}">${m}</text>`).join('')
    : ''
  const about = `Ten open-source tools, each a thread from the day it was started: ${tools.map(([a, b]) => `${a} (${b})`).join(', ')}. All ten run together and wind into one endless loop, Spool.`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g.w} ${g.h}" fill="none" role="img" aria-label="${about}">
<style>
text{font:400 ${g.size}px system-ui,-apple-system,"Segoe UI",sans-serif;fill:${t.soft}}
.name{font-weight:600;fill:${t.ink}}.idea{font-size:${g.size - 1}px}.spool{font-size:${wide ? 30 : 26}px;font-weight:700;fill:${t.ink}}
.strand{stroke-width:${n(thick)}}
@media (prefers-reduced-motion:no-preference){.strand path{animation:wind 1.8s var(--late) cubic-bezier(.5,0,.3,1) backwards}}
@keyframes wind{from{stroke-dasharray:1600;stroke-dashoffset:1600}to{stroke-dasharray:1600;stroke-dashoffset:0}}
</style>
<mask id="gap" maskUnits="userSpaceOnUse" x="0" y="0" width="${g.w}" height="${g.h}"><path fill="#fff" d="M0 0h${g.w}v${g.h}H0Z"/><path stroke="#000" stroke-width="${n(g.r * 35 / 39)}" d="${gap}"/></mask>
<g stroke="${t.line}" stroke-width="1.5"><path d="${lines.join('')}"/></g>
<g class="strand" stroke="${t.wash}" mask="url(#gap)">${threads.join('')}${back.join('')}</g>
<g class="strand" stroke="${t.dye}">${front.join('')}</g>
<g fill="${t.dye}">${beads.join('')}</g>
${text.join('')}${label}${months}
</svg>
`
}

for (const [suffix, theme] of Object.entries(themes)) for (const wide of [true, false])
  writeFileSync(new URL(`threads${wide ? '' : '-narrow'}${suffix}.svg`, import.meta.url), draw(wide, theme))
