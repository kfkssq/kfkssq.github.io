import {
  $,
  all,
  index248,
  pic,
  film,
  meta,
  arrows,
  watch,
  caption,
} from './shared.js'
const gallery = [
  ['G001', '雾门', '游侠停在通往巨魔巢穴的雾门前。'],
  ['A001', '角色属性', '分配属性点，调整力量、敏捷、智力与信仰。'],
  [
    'C001',
    '传奇装备',
    '带有「吞噬」威能的火焰主教铠甲。',
    'VChest',
    '查看开箱',
  ],
  ['B012', '寒冷箭雨', '游侠向敌群射出附有寒冷伤害的箭矢。'],
  [
    'PoisonFire',
    '毒火爆炸',
    '火焰箭雨引爆守卫身上的毒素。',
    'VPoison',
    '观看实战',
  ],
  ['Tomb', '地牢墓道', '墓室与长廊之间的交战。'],
  ['G010', '首领战', '战士与巨魔的近身交锋。'],
]
const galleryView = `<div class="gallery" aria-label="游戏图集"><div id="selected">${pic(gallery[0][0], gallery[0][1], true)}</div><div class="shotbar"><span aria-live="polite"></span>${arrows}</div><div class="shotnote"></div><div class="thumbs">${gallery.map(([id, t], i) => `<button data-shot="${i}" aria-label="${t}"><img src="/optimized/thumb/${id}.webp" srcset="/optimized/thumb/${id}.webp 384w, ${index248.get(id)[4]} 640w" sizes="(max-width: 760px) 16vw, 9vw" alt="${t}" decoding="async" loading="lazy"></button>`).join('')}</div></div>`
const overview =
  galleryView +
  `<div class="caption"><div class="intro">${meta}<h1>The Most Overrated <span>Dungeon Ever</span></h1>
<p>TMODE 是一款以角色构筑与养成为核心的暗黑like 动作 RPG。</p>
<p>你可以分别培养一名战士和一名游侠，在战斗中切换角色。分配属性点，收集装备，借助不同学派为技能附魔，或通过技能树改变技能的形态。</p>
<p>试着让每一次斩击都附带火焰，让漫天的箭雨附加冰霜。也可以穿上带有「吞噬」威能的装备，随着击杀不断积累生命上限，连角色的体型也会随之增长。</p>
<p>带上你收集到的装备，去挑战地牢里的强敌吧。</p></div>
${watch}<a class="essay249" href="/articles/my-first-game/">创作手记　关于我的第一款游戏 ↗</a><dl><dt>引擎</dt><dd>Unreal Engine 5</dd><dt>作者</dt><dd>kfkssq</dd></dl></div>`
export { overview as html }
import { viewer } from './viewer.js'
export function mount() {
  let current = 0
  function selectShot(i) {
    current = (i + gallery.length) % gallery.length
    const [id, t] = gallery[current],
      label =
        String(current + 1).padStart(2, '0') + ' / ' + gallery.length + '　' + t
    if ($('#selected button')?.dataset.src !== id)
      $('#selected').innerHTML = pic(id, t, true)
    $('.shotbar span').textContent = label
    const [, , text, clip, action] = gallery[current]
    $('.shotnote').innerHTML =
      '<p>' + text + '</p>' + (clip ? film(clip, action) : '')
    all('[data-shot]').forEach((b, j) =>
      b.setAttribute('aria-pressed', current === j),
    )
  }
  selectShot(0)
  viewer({ gallery, selectShot, current: () => current })
}
