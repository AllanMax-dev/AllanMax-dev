// Gera os cartões SVG animados do README. Sem dependências, Node 22+.
//   node perfil/build.mjs                    usa o último perfil/data.json
//   GITHUB_TOKEN=... node perfil/build.mjs   busca os números no GitHub antes
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import cfg from './config.mjs'

const here = (p) => new URL(p, import.meta.url)
const json = (p) => JSON.parse(readFileSync(here(p), 'utf8'))
const photo = readFileSync(here('./foto.jpg')).toString('base64')
const icons = json('./icons.json')

// ---------- dados ----------
async function fetchData(token) {
  const gql = async (query, variables) => {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(30_000),
    })
    const body = await res.json()
    if (!res.ok || body.errors) throw new Error(`GitHub GraphQL ${res.status}: ${JSON.stringify(body.errors ?? body)}`)
    return body.data.user
  }
  const main = await gql(`query($login:String!){user(login:$login){
    pullRequests{totalCount} issues{totalCount}
    contributionsCollection{totalCommitContributions
      contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`, { login: cfg.user })

  const sizes = new Map()
  let stars = 0, repos = 0, cursor = null
  do {
    const { repositories: r } = await gql(`query($login:String!,$cursor:String){user(login:$login){
      repositories(first:100,after:$cursor,ownerAffiliations:OWNER,privacy:PUBLIC){
        totalCount pageInfo{hasNextPage endCursor}
        nodes{isFork stargazerCount languages(first:20){edges{size node{name}}}}}}}`, { login: cfg.user, cursor })
    repos = r.totalCount
    for (const n of r.nodes) {
      stars += n.stargazerCount
      if (!n.isFork) for (const e of n.languages.edges) sizes.set(e.node.name, (sizes.get(e.node.name) ?? 0) + e.size)
    }
    cursor = r.pageInfo.hasNextPage ? r.pageInfo.endCursor : null
  } while (cursor)

  const calendar = main.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })))
  return {
    updatedAt: calendar.at(-1).date,
    source: 'github',
    stats: { commits: main.contributionsCollection.totalCommitContributions, prs: main.pullRequests.totalCount, issues: main.issues.totalCount, stars, repos },
    languages: [...sizes].map(([name, size]) => ({ name, size })).sort((a, b) => b.size - a.size),
    calendar,
  }
}

if (process.env.GITHUB_TOKEN) {
  writeFileSync(here('./data.json'), JSON.stringify(await fetchData(process.env.GITHUB_TOKEN), null, 1) + '\n')
}
const data = json('./data.json')

// ---------- base ----------
const LOOP = 16 // segundos: monta, segura, limpa, recomeça
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const num = (n) => (n == null ? '–' : String(n).replace(/\B(?=(\d{3})+$)/g, '.'))
const r2 = (n) => Math.round(n * 100) / 100
const at = (s) => ` style="animation-delay:${r2(s)}s"`
const put = (map, k, d) => map.set(k, (map.get(k) ?? '') + d)
function rng(seed) { // determinístico: sem mudança nos dados, sem commit novo
  let a = createHash('md5').update(seed).digest().readUInt32LE(0)
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const sq = (x, y, s) => { // quadrado com canto arredondado, como path
  const r = r2(s * 0.16), l = r2(s - 2 * r)
  return `M${r2(x + r)} ${r2(y)}h${l}q${r} 0 ${r} ${r}v${l}q0 ${r}-${r} ${r}h-${l}q-${r} 0-${r}-${r}v-${l}q0-${r} ${r}-${r}z`
}
const text = (x, y, s, { size = 13, fill, weight = 400, anchor = 'start', cls = '', delay } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}${delay == null ? '' : at(delay)}>${esc(s)}</text>`

const card = (t, w, h, title, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
text{font-family:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace}
.on{animation:on ${LOOP}s linear infinite both}
@keyframes on{0%{opacity:0}2%,84%{opacity:1}87%,100%{opacity:0}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.noise,.cover{opacity:0}}
</style>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="12" fill="${t.bg}" stroke="${t.border}"/>
${body}
</svg>
`
const heading = (t, name, cmd) =>
  `<path d="${sq(26, 21, 9)}" fill="${t.accent}"/>` + text(42, 30, name, { fill: t.text, weight: 700 }) +
  text(r2(52 + name.length * 7.9), 30, cmd, { fill: t.muted, size: 11 })

// ---------- cartões ----------
const FONT = { // só as letras usadas no nome
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
}

function header(t) {
  const rand = rng('header')
  let out = '', empty = ''

  // foto real, revelada por blocos que somem em ordem aleatória
  const covers = new Map()
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
    put(covers, `${Math.floor(y * 0.8 + rand() * 9)}|${Math.floor(rand() * 5)}`, `M${24 + x * 20} ${22 + y * 20}h20.3v20.3h-20.3z`)
  }
  out += `<clipPath id="f"><rect x="24" y="22" width="260" height="260" rx="12"/></clipPath><g clip-path="url(#f)">` +
    `<image x="24" y="22" width="260" height="260" href="data:image/jpeg;base64,${photo}"/>`
  for (const [k, d] of covers) { const [b, l] = k.split('|'); out += `<path class="cover" d="${d}" fill="${t.ramp[l]}"${at(0.2 + b * 0.1)}/>` }
  out += `</g><rect x="24" y="22" width="260" height="260" rx="12" fill="none" stroke="${t.accent}" stroke-width="2"/>`

  // nome: começa como gráfico aleatório, depois acendem as letras
  const cols = 42, rows = 17, nx = 312, on = new Set()
  cfg.name.forEach((word, line) => [...word].forEach((ch, i) => {
    if (!FONT[ch]) throw new Error(`Falta a letra ${ch} em FONT`)
    FONT[ch].forEach((r, y) => [...r].forEach((b, x) => b === '1' && on.add(`${2 + i * 6 + x},${1 + line * 8 + y}`)))
  }))
  empty = ''
  const noise = new Map(), name = new Map()
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const d = sq(nx + x * 12, 22 + y * 12, 10.4)
    empty += d
    if (rand() < 0.42) put(noise, `${Math.floor(rand() * 8)}|${Math.floor(rand() * 5)}`, d)
    if (on.has(`${x},${y}`)) put(name, Math.floor(x / 2 + rand() * 4), d)
  }
  out += `<path d="${empty}" fill="${t.empty}"/>`
  for (const [k, d] of noise) { const [b, l] = k.split('|'); out += `<path class="noise" d="${d}" fill="${t.ramp[l]}"${at(b * 0.12)}/>` }
  for (const [b, d] of name) out += `<path class="on" d="${d}" fill="${t.accent}"${at(1.6 + b * 0.07)}/>`

  out += text(nx, 254, cfg.headline, { size: 13.5, fill: t.text, weight: 700, cls: 'on', delay: 2.8 })
  out += `<g class="on"${at(3.1)}><path d="${sq(nx, 267, 8)}" fill="${t.accent}"/>${text(nx + 16, 275, cfg.location, { size: 12, fill: t.muted })}</g>`
  return card(t, 840, 304, `${cfg.name.join(' ')}. ${cfg.headline}. ${cfg.location}`, out,
    `.noise{animation:noise ${LOOP}s linear infinite both}@keyframes noise{0%{opacity:0}1%,9%{opacity:1}14%,100%{opacity:0}}
.cover{animation:cover ${LOOP}s linear infinite both}@keyframes cover{0%{opacity:1}2%,84%{opacity:0}87%,100%{opacity:1}}`)
}

function about(t) {
  const step = 30, y0 = 64, len = (cfg.about.length - 1) * step
  let out = heading(t, 'sobre', 'git log --graph')
  out += `<path class="line" d="M35 ${y0 - 4}v${len}" stroke="${t.accent}" stroke-width="2" stroke-dasharray="${len}" fill="none"/>`
  cfg.about.forEach(([msg, when], i) => {
    const y = y0 + i * step, hash = createHash('sha1').update(msg).digest('hex').slice(0, 7)
    out += `<g class="on"${at(0.3 + i * 0.4)}><rect x="30" y="${y - 9}" width="10" height="10" rx="2" stroke="${t.accent}" stroke-width="2" fill="${i ? t.accent : t.bg}"/>` +
      text(56, y, hash, { fill: t.muted, size: 12.5 }) + (i ? '' : text(118, y, '(HEAD → main)', { fill: t.accent, weight: 700, size: 12.5 })) +
      text(i ? 118 : 224, y, msg, { fill: t.text, size: 12.5 }) + text(814, y, when, { fill: t.muted, size: 11, anchor: 'end' }) + '</g>'
  })
  return card(t, 840, y0 + len + 30, `Sobre: ${cfg.about.map((a) => a.join(', ')).join('. ')}`, out,
    `.line{animation:line ${LOOP}s linear infinite both}@keyframes line{0%{stroke-dashoffset:${len};opacity:1}15%,84%{stroke-dashoffset:0;opacity:1}87%,100%{stroke-dashoffset:0;opacity:0}}`)
}

function stack(t, mode) {
  const w = 91, h = 84, gap = 8.6
  let out = heading(t, 'stack', `ls ~/stack | wc -l  ${cfg.stack.length}`)
  cfg.stack.forEach(([label, key], i) => {
    const x = r2(26 + (i % 8) * (w + gap)), y = r2(48 + Math.floor(i / 8) * (h + gap)), ic = icons[key]
    out += `<g class="flip"${at(0.2 + i * 0.13)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${t.tile}" stroke="${t.border}"/>` +
      `<path transform="translate(${r2(x + w / 2 - 14)} ${r2(y + 17)}) scale(1.1667)" fill="${ic[mode]}" d="${ic.path}"/>` +
      text(r2(x + w / 2), r2(y + 68), label, { size: 11, fill: t.text, weight: 600, anchor: 'middle' }) + '</g>'
  })
  return card(t, 840, 248, `Stack: ${cfg.stack.map((s) => s[0]).join(', ')}`, out,
    `.flip{transform-box:fill-box;transform-origin:center;animation:flip ${LOOP}s ease-out infinite both}@keyframes flip{0%{opacity:0;transform:scaleX(0)}4%,84%{opacity:1;transform:none}87%,100%{opacity:0;transform:scaleX(0)}}`)
}

function stats(t) {
  const items = [['commits', data.stats.commits], ['PRs', data.stats.prs], ['issues', data.stats.issues], ['stars', data.stats.stars], ['repos', data.stats.repos]]
  const top = Math.max(1, ...items.map((i) => i[1] ?? 0)), max = 9, base = 220
  let out = heading(t, 'stats', 'commits: últimos 12 meses')
  items.forEach(([label, v], i) => {
    const cx = 56 + i * 76, n = v ? Math.max(1, Math.round((Math.log1p(v) / Math.log1p(top)) * max)) : 0 // escala log
    const row = (k) => [-22, -7, 8].map((dx) => sq(cx + dx, base - 13 - k * 15, 13)).join('')
    for (let k = n; k < max; k++) out += `<path d="${row(k)}" fill="${t.empty}" opacity=".6"/>`
    for (let k = 0; k < n; k++) out += `<path class="drop" d="${row(k)}" fill="${t.ramp[2 + Math.floor((k / max) * 5)]}"${at(0.2 + i * 0.25 + k * 0.12)}/>`
    out += text(cx, 70, num(v), { size: 15, fill: t.text, weight: 700, anchor: 'middle', cls: 'on', delay: 0.4 + i * 0.25 + n * 0.12 }) +
      text(cx, 240, label, { size: 11, fill: t.muted, anchor: 'middle' })
  })
  return card(t, 416, 260, `Números: ${items.map(([l, v]) => `${num(v)} ${l}`).join(', ')}`, out,
    `.drop{animation:drop ${LOOP}s ease-in infinite both}@keyframes drop{0%{opacity:0;transform:translateY(-60px)}3%,84%{opacity:1;transform:none}87%,100%{opacity:0;transform:none}}`)
}

function languages(t) {
  const list = data.languages.filter((l) => !cfg.hideLanguages.includes(l.name) && l.size > 0)
  const total = list.reduce((a, l) => a + l.size, 0) || 1
  let shown = list
  if (list.length > 6) shown = [...list.slice(0, 5), { name: 'Outras', size: list.slice(5).reduce((a, l) => a + l.size, 0) }]
  // maiores restos: a soma fecha em 100 quadrados
  const parts = shown.map((l) => ({ ...l, pct: (l.size / total) * 100, n: Math.floor((l.size / total) * 100) }))
  let left = parts.length ? 100 - parts.reduce((a, p) => a + p.n, 0) : 0
  for (const p of [...parts].sort((a, b) => (b.pct % 1) - (a.pct % 1))) if (left-- > 0) p.n++
  let out = heading(t, 'linguagens', '1 quadrado = 1%'), i = 0
  parts.forEach((p, li) => {
    for (let k = 0; k < p.n; k++, i++) out += `<path class="on" d="${sq(26 + (i % 10) * 19, 48 + Math.floor(i / 10) * 19, 16.5)}" fill="${t.ramp[t.langs[li]]}"${at(0.2 + i * 0.03)}/>`
    const y = 66 + li * 32
    out += `<g class="on"${at(0.3 + i * 0.03)}><path d="${sq(238, y - 9, 10)}" fill="${t.ramp[t.langs[li]]}"/>` + text(256, y, p.name, { size: 12, fill: t.text }) +
      text(392, y, `${p.pct.toFixed(1).replace('.', ',')}%`, { size: 12, fill: t.muted, anchor: 'end' }) + '</g>'
  })
  return card(t, 416, 260, `Linguagens: ${parts.map((p) => `${p.name} ${p.pct.toFixed(1)}%`).join(', ')}`, out)
}

function streaks(cal) {
  let best = { n: 0, start: 0, end: -1 }, run = 0
  cal.forEach((d, i) => { run = d.count ? run + 1 : 0; if (run > best.n) best = { n: run, start: i - run + 1, end: i } })
  let i = cal.length - 1, current = 0
  if (i >= 0 && !cal[i].count) i-- // o dia de hoje ainda não acabou
  while (i >= 0 && cal[i].count) { current++; i-- }
  return { best, current }
}

function streak(t) {
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  const cal = data.calendar, { best, current } = streaks(cal), total = cal.reduce((a, d) => a + d.count, 0)
  const pos = cal.filter((d) => d.count).map((d) => d.count).sort((a, b) => a - b)
  const q = (p) => pos[Math.floor(p * (pos.length - 1))] ?? 1
  const level = (c) => (c <= q(0.25) ? 0 : c <= q(0.5) ? 1 : c <= q(0.75) ? 2 : 3)
  const g = 14, x0 = 60, y0 = 66, off = new Date(cal[0].date + 'T00:00Z').getUTCDay()
  const lit = new Map(), glow = []
  let empty = '', out = heading(t, 'sequência', 'git log --since="1 year ago"'), last = -1, lastX = -99
  cal.forEach((d, i) => {
    const col = Math.floor((i + off) / 7), row = (i + off) % 7, x = x0 + col * g, p = sq(x, y0 + row * g, 11.6), m = +d.date.slice(5, 7) - 1
    empty += p
    if (row === 0 && m !== last) {
      if (x - lastX > 30) { out += text(x, 58, MES[m], { size: 10, fill: t.muted }); lastX = x }
      last = m
    }
    if (d.count) put(lit, `${col}|${level(d.count)}`, p)
    if (i >= best.start && i <= best.end) glow.push(p)
  })
  for (const [l, r] of [['seg', 1], ['qua', 3], ['sex', 5]]) out += text(28, y0 + r * g + 9, l, { size: 10, fill: t.muted })
  out += `<path d="${empty}" fill="${t.empty}"/>`
  for (const [k, d] of lit) { const [c, l] = k.split('|'); out += `<path class="on" d="${d}" fill="${t.ramp[l]}"${at(0.2 + c * 0.04)}/>` }
  glow.forEach((p, i) => { out += `<path class="on" d="${p}" fill="${t.accent}" stroke="${t.text}" stroke-width="1.4"${at(2.8 + i * Math.min(0.15, 2.5 / best.n))}/>` })
  const fmt = (i) => `${+cal[i].date.slice(8)} ${MES[+cal[i].date.slice(5, 7) - 1]}`
  const dias = (n) => `${n} ${n === 1 ? 'dia' : 'dias'}`
  const label = data.source === 'github' ? 'contribuições no último ano' : 'commits públicos no último ano'
  const nums = [[num(total), label], [dias(current), 'sequência atual'], [dias(best.n), best.n ? `maior sequência (${fmt(best.start)} a ${fmt(best.end)})` : 'maior sequência']]
  nums.forEach(([a, b], i) => {
    const x = x0 + i * 250
    out += `<g class="on"${at(2.4 + i * 0.3)}>${text(x, 196, a, { size: 20, fill: i === 2 ? t.accent : t.text, weight: 700 })}${text(x, 214, b, { size: 11, fill: t.muted })}</g>`
  })
  return card(t, 840, 234, `${num(total)} ${label}. Sequência atual: ${dias(current)}. Maior sequência: ${dias(best.n)}`, out)
}

function project(t, p, wide) {
  const W = wide ? 840 : 416, H = wide ? 116 : 136, rand = rng(p.file)
  let out = `<path d="${sq(24, 22, 11)}" fill="${t.accent}"/>` + text(44, 32, p.title, { size: 14, fill: t.text, weight: 700 })
  p.text.forEach((l, i) => { out += text(24, 58 + i * 18, l, { size: 11.5, fill: t.muted, cls: 'on', delay: 0.5 + i * 0.3 }) })
  let x = 24
  p.tags.forEach((tag, i) => {
    const w = r2(tag.length * 6.7 + 18)
    out += `<g class="on"${at(1.1 + i * 0.2)}><rect x="${x}" y="${H - 36}" width="${w}" height="21" rx="5" fill="${t.tile}" stroke="${t.border}"/>${text(r2(x + w / 2), H - 21.5, tag, { size: 11, fill: t.text, anchor: 'middle' })}</g>`
    x = r2(x + w + 8)
  })
  const cols = wide ? 12 : 5, rows = wide ? 5 : 2 // mosaico no canto
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const d = sq(W - 24 - (cols - c) * 14, 20 + r * 14, 11.5)
    out += `<path d="${d}" fill="${t.empty}"/>`
    if (rand() < 0.6) out += `<path class="on" d="${d}" fill="${t.ramp[Math.floor(rand() * 6)]}"${at(0.2 + rand() * 1.8)}/>`
  }
  return card(t, W, H, `${p.title}: ${p.text.join(' ')} ${p.tags.join(', ')}`, out)
}

const link = (t, key, label) => card(t, 160, 46, label,
  `<path class="on" d="${sq(134, 19, 8)}" fill="${t.accent}"/><path transform="translate(18 14) scale(.75)" fill="${t.text}" d="${icons[key].path}"/>` +
  text(46, 27.5, label, { size: 13, fill: t.text, weight: 700 }))

function footer(t) {
  const n = 56
  let out = '', empty = ''
  for (let i = 0; i < n; i++) {
    const d = sq(26 + i * 14.1, 46, 11.6)
    empty += d
    out += `<path class="on" d="${d}" fill="${t.ramp[2 + Math.floor((i / n) * 4)]}"${at(0.4 + i * 0.05)}/>`
  }
  out = text(26, 32, '$', { fill: t.accent, weight: 700 }) + text(42, 32, 'git push origin main', { fill: t.text, weight: 700 }) +
    `<path d="${empty}" fill="${t.empty}"/>` + out + text(26, 82, 'Everything up-to-date', { size: 12, fill: t.muted, cls: 'on', delay: 3.5 })
  return card(t, 840, 100, 'git push origin main: Everything up-to-date', out)
}

// ---------- saída ----------
for (const [mode, t] of Object.entries(cfg.themes)) {
  const dir = here(`../assets/cards/${mode}/`)
  mkdirSync(dir, { recursive: true })
  const files = {
    header: header(t), sobre: about(t), stack: stack(t, mode), stats: stats(t), linguagens: languages(t), sequencia: streak(t), rodape: footer(t),
    ...Object.fromEntries(cfg.projects.map((p, i) => [`projeto-${p.file}`, project(t, p, i === 0)])),
    ...Object.fromEntries(cfg.links.map(([k, l]) => [`link-${k}`, link(t, k, l)])),
  }
  for (const [name, svg] of Object.entries(files)) writeFileSync(new URL(`${name}.svg`, dir), svg)
}
console.log(`Cartões gerados (dados: ${data.source}, ${data.updatedAt})`)
