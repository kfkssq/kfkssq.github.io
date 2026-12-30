import {
  media,
  items,
  preview249,
  origin249,
  index248,
  label248,
  source248,
  sources248,
} from './media'
import { title, chapters as pages } from '../../data/site'
const chapters = pages.map((c) => c.name)
const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)]
const home = '/',
  bili = 'https://www.bilibili.com/video/BV13BSbzCEuX/'
const play =
  '<svg width="15" height="16" viewBox="0 0 15 16" aria-hidden="true"><path fill="currentColor" d="M2 1v14l12-7Z"/></svg>'
import sizes from '../../data/tmode/sizes.json'
const img = (id, name, first = false) => {
  const src = id.startsWith('step245')
    ? '/optimized/posters/' + id.replace('step245', 'step') + '.webp'
    : preview249[id] || media[id]
  const dim = sizes[id]
  const responsive = dim?.[2]
    ? `srcset="/optimized/shot/${id}.webp 960w, ${src} ${dim[0]}w" sizes="(max-width: 760px) 92vw, 55vw"`
    : ''
  return `<img src="${src}" ${responsive} alt="${name}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}>`
}
const pic = (id, name, first = false) =>
  `<button class="pic" data-src="${id}" aria-label="${name}">${img(id, name, first)}</button>`
const film = (id, name) =>
  `<button class="film" data-src="${id}" aria-label="${name}">${play}${name}${origin249[id] ? '<span class=\"source249\">' + origin249[id] + '</span>' : ''}</button>`
const meta = '<div class="meta">俯视角动作 RPG</div>'
const arrows =
  '<button data-step="-1" aria-label="上一张">←</button><button data-step="1" aria-label="下一张">→</button>'
const watch = `<a class="watch" href="${bili}" target="_blank" rel="noopener">${play}观看完整演示　↗</a>`
const choices = (name, labels) =>
  `<div class="choices" role="group" aria-label="${name}">${labels.map((t, i) => `<button data-set="${name}" data-i="${i}">${t}</button>`).join('')}</div>`
const head = (i, h) =>
  `<div class="heading"><div class="eyebrow">0${i + 1}　 /　${chapters[i]}</div><h2>${h}</h2></div>`
const optics = (rows, id) =>
  `<div class="optic" id="${id}"><div class="choices">${rows.map(([k, t], i) => `<button data-photo="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div><figure>${pic(...rows[0])}</figure></div>`
const table243 = (header, rows) =>
  `<div class="wrap243"><table><thead><tr>${header.map((t) => '<th>' + t + '</th>').join('')}</tr></thead><tbody>${rows.map((r) => '<tr>' + r.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`
const image244 = (id, title) =>
  `<figure>${pic(id, title)}<figcaption>${title}　放大查看</figcaption></figure>`
const caption = (id, t) =>
  pic(id, t) + '<figcaption>' + t + '　放大查看</figcaption>'
export {
  media,
  items,
  preview249,
  origin249,
  index248,
  label248,
  source248,
  sources248,
  title,
  $,
  all,
  bili,
  play,
  img,
  pic,
  film,
  meta,
  arrows,
  watch,
  choices,
  head,
  optics,
  table243,
  image244,
  caption,
}
