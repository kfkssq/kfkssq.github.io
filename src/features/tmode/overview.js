import {
  $,
  all,
  index248,
  pic,
  film,
  meta,
  arrows,
  watch,
  media,
  preview249,
  origin249,
} from './shared.js'
const gallery = [
  ["T01", "标题画面", "营火旁插着一柄长剑。"],
  ["T04", "火焰环绕剑", "火焰环绕剑扫过战士身边的守卫。"],
  ["T12", "战士与游侠", "战士和游侠各有一套属性、装备和背包。"],
  ["C001", "传奇威能", "这件火焰主教铠甲带有「吞噬」。穿戴后，击杀敌人可以提高生命上限。", "VChest", "查看开箱"],
  ["C014", "武器精铸", "精铸预览中，这把匕首的伤害从 44–73 提高到 47–79。"],
  ["D007", "技能分支", "战士为剑刃风暴选择了「剑刃数量」，环绕剑增加到三把。"],
  ["B009", "毒素环绕剑", "毒素学派的三把环绕剑在战士身边划出绿色的弧线。"],
  ["T08", "寒冷箭雨", "游侠向守卫射出箭雨，冰箭从上方落入敌群。"],
  ["rest3", "营火", "战士与游侠在营火旁休整。"],
  ["D1", "雾门", "战士手持剑盾，站在雾门前。"],
  ["T06", "冰霜巨魔", "巨魔准备挥锤，红色扇形标出了这次攻击的范围。"],
  ["T07", "火焰箭雨", "游侠在远处施放箭雨，火箭落在冰霜巨魔周围。", "VPoison", "另看毒火爆炸"],
]

// Keep the cover selections separate from the searchable archive.
for (const [id, title] of gallery) {
  if (index248.has(id)) continue
  const staged = id === 'D1' || id === 'rest3'
  media[id] = '/media/' + id + '.png'
  preview249[id] = '/web249/' + id + '.webp'
  index248.set(id, [id, '概览', title, '实机', '/thumb248/' + id + '.webp', 0])
  if (staged) origin249[id] = '场景取景'
}
const galleryView = `<div class="gallery" aria-label="游戏图集"><div id="selected">${pic(gallery[0][0], gallery[0][1], true)}</div><div class="shotbar"><span aria-live="polite"></span>${arrows}</div><div class="shotnote"></div><div class="thumbs">${gallery.map(([id, t], i) => `<button data-shot="${i}" aria-label="${t}"><img src="/optimized/thumb/${id}.webp" srcset="/optimized/thumb/${id}.webp 384w, ${index248.get(id)[4]} 640w" sizes="(max-width: 760px) 22vw, 9vw" alt="${t}" decoding="async" loading="lazy"></button>`).join('')}</div></div>`
const overview =
  galleryView +
  `<div class="caption"><div class="intro">${meta}<h1>The Most Overrated <span>Dungeon Ever</span></h1>
<p>TMODE是一款以角色构筑与养成为核心的暗黑like动作RPG。</p>
<p>你可以分别培养一名战士和一名游侠，在战斗中随时切换角色。分配属性点，收集装备，为技能赋予不同的学派以附魔不同的元素，或是通过技能树改变它们原本的形态。</p>
<p>试着让每一次斩击都附带火焰，让漫天的箭雨附加冰霜。也可以穿上带有「吞噬」威能的装备，随着击杀不断积累生命上限，连角色的体型也会随之增长。</p>
<p>享受完善的数值系统基础上的角色养成体验， 收集强大的装备， 并击败强敌吧。</p></div>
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
