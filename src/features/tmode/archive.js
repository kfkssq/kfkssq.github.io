import {
  items,
  origin249,
  index248,
  label248,
  source248,
  sources248,
  title,
  $,
  all,
  img,
  choices,
  head,
} from './shared.js'
const pick =
  'Vswitch C014 D002 Vbreak Stairs Vmelee E009 VDevour Vgate G006 Vfan B009 Vcircle G017 Vranged VBranches Vvictory E006 VChest G010'.split(
    ' ',
  )
const categories248 = [
  '角色',
  '装备',
  '技能',
  '学派',
  '战斗',
  '地牢',
  '交互与界面',
  '工程资料',
]
const series248 = new Map(),
  tags248 = new Map()
function tag248(keys, words) {
  for (const k of keys.split(' ')) {
    if (!index248.has(k)) throw Error(k)
    tags248.set(k, (tags248.get(k) || '') + ' ' + words)
  }
}
function series(name, keys, tags = '') {
  tag248(keys, name + ' ' + tags)
  for (const k of keys.split(' ')) series248.set(k, name)
}
series('战士的初期成长', 'A001 A002', '升级 加点')
series('同等级的战士与游侠', 'A003 A004')
series('混合加点前后', 'A007 A008 A009 A010 A011 A012', '战士 斩切波')
series('两名角色的属性面板', 'A015 A016')
series('详细属性面板', 'A017 A018 A019 A013 A014')
series('逐项分配属性点', 'A020 A022 A025 A026 A029', '加点')
series('加点对攻击的影响', 'A021 A024 A023 A028 A027', '攻击力 法术强度 AD AP')
series('环绕剑的三种附魔', 'B005 B007 B009', '战士 剑刃风暴')
series('赋予环绕剑学派的武器', 'B004 B006 B008', '战士')
series('穿透射击的元素附魔', 'B010 B011', '游侠')
series('斩切波的学派对照', 'B020 B037 B015 B041 B017 B045 B019', '战士 技能树')
series('斩切波的主手武器', 'B036 B014 B040 B016 B044 B018', '战士')
series('混合配装的学派来源', 'B021 B022 B023 B024 B025')
series('冰火相消的两种顺序', 'B026 B027 B028 B029', '冻结 燃烧')
series('毒火爆炸前后', 'B030 B031', '中毒')
series('火焰斩切波', 'B038 B039')
series('寒冷斩切波', 'B042 B043')
series('毒素斩切波', 'B046 B047')
series('战士的技能槽', 'B048 B049 B050 B051 B052', '混合配装')
series('连射的学派对照', 'B053 B054 B055 B056', '游侠')
series('吞噬威能', 'C001 C002')
series('吸血威能', 'C003 C004')
series('源泉威能', 'C005 C006')
series('反甲威能', 'C007 C008')
series('宝箱中的装备', 'C011 C012', '开箱')
series('武器精铸预览', 'C013 C014')
series('防具精铸预览', 'C015 C016')
series('钩爪强化前后', 'C017 C018', '精铸')
series('装备的等级要求', 'C024 C025')
series('铁砧精铸', 'C026 C027 C028 C029', '强化')
series('吸血触发前后', 'C033 C034')
series('环绕剑的等级与学派', 'D001 D002')
series('技能树增益节点', 'D003 D004 D005')
series('环绕剑的变异', 'D006 D007 D008')
series('解锁连射弹射', 'D009 D010')
series('穿透射击的等级与分支', 'D011 D012 D013')
series(
  '斩切波升级与重置',
  'D015 D016 D017 D018 D019 D020 D021 D022',
  '技能树 变异',
)
series('换装前后的环绕剑', 'D023 D024')
series('穿透射击的两条分支', 'D025 D026 D027 D028', '游侠 变异')
series('分裂与巨箭', 'Split Giant', '游侠 穿透射击 技能树')
series('两名角色的装备', 'E002 E003 E004 E005', '背包')
series('营火旁的休整点', 'E006 E007', '篝火')
series('与商人交易', 'E008 E009 E010')
series('营火休息前后', 'E011 E012', '篝火')
series('交易前后的背包', 'E013 E014')
series('在角色间转移物品', 'E015 E016')
series('巨魔失衡前后', 'F018 F019', '破韧')
series('穿过雾门', 'G001 G002 G003 G004')
series('守卫战', 'G005 G006')
series('远距离迎战巨魔', 'G007 G008 G009')
series('巨魔的重击', 'G011 G012', '圆形预警')
series('巨魔的挥击', 'G013 G014', '扇形预警')
series('击败巨魔', 'G015 G016')
series('通关奖励', 'G017 G018')
series('主菜单', 'H001 H002')
series('死亡与复活', 'H005 H006')
series('操作教学', 'I001 I003 I007 I008', '新手')
tag248('B012 G006 F017 VPoison PoisonFire', '游侠 远程 箭雨')
tag248('Vswitch', '战士 游侠 首领 巨魔')
tag248('Vcircle Vfan Vvictory Vbreak G010 V10', '巨魔 首领 Boss')
tag248('F001 F002 F003 F004 F014 Vmelee B009', '战士 近战 环绕剑')
tag248('F008 F009 F015 Vranged', '游侠 远程 射击')
tag248('VDevour Devour A006', '吞噬 威能 生命成长')
tag248('D001 D002 D011 D012 D013 D014 VBranches', '技能树')
tag248('VPoison PoisonFire', '毒火爆炸 火焰 毒素 元素反应')
tag248('C019 C020 C021 C032 V12', '传奇威能 遗物 护符')
tag248(
  'ue247growth ue247weapon ue247level ue247skill ue247audio',
  'UE5 Unreal Engine 虚幻引擎',
)
for (const k of ['VR0', 'VR1', 'VR2', 'VEcho'])
  if (index248.has(k)) tag248(k, '游侠 技能树 变异')
for (const k of [
  'VSwap',
  'VSchools',
  'VGuard',
  'VFocus',
  'VOrbit',
  'VWave',
  'VLeap',
  'VPhoenix',
])
  if (index248.has(k)) tag248(k, '战士')
tag248('VReverse', '毒火爆炸 先火后毒 反应')
tag248('VEcho', '传奇威能 箭矢')
tag248('VStep VSweep', '预警 走位 主动避让')
const options248 = (a) => a.map((t) => `<option>${t}</option>`).join('')
const archive =
  head(5, '画面与短片') +
  choices('档案', ['精选', '全部', '图片', '视频']) +
  `<div class="filters">
<select aria-label="内容分类" id="category"><option value="">全部分类</option>${options248(categories248)}</select>
<select aria-label="素材来源" id="source"><option value="">全部来源</option>${options248(sources248)}</select>
<label class="combine248"><input id="group248" type="checkbox" checked>合并同组图片</label>
<input id="query248" type="search" aria-label="搜索作品档案" placeholder="搜索名称、技能或编号">
<button id="clear248" hidden>清除筛选</button><span id="count" aria-live="polite"></span></div>
<div class="library"></div><button id="more">加载更多 ↓</button>`
export { archive as html }
import { viewer } from './viewer.js'
export function mount() {
  let mode = 0,
    limit = 24,
    groups248 = [],
    order248 = []
  const duration248 = (s) =>
    Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
  function card248(group) {
    const [id, c, t, k, f, s] = group[0],
      multi = group.length > 1
    const title = multi ? series248.get(id) : t
    const badge = s ? `▶ ${duration248(s)}` : multi ? group.length + ' 张' : ''
    return `<button data-src="${id}" aria-label="${title}（${origin249[id] || label248(k)}）${badge}"><div class="preview248"><img loading="lazy" decoding="async" src="${f}" srcset="/optimized/thumb/${id}.webp 384w, ${f} 640w" sizes="(max-width: 760px) 44vw, (max-width: 1080px) 30vw, 23vw" alt="">${badge ? '<b>' + badge + '</b>' : ''}</div><span>${title}</span><small>${origin249[id] || label248(k)}</small></button>`
  }
  function renderArchive(i) {
    mode = i
    limit = 24
    const cat = $('#category'),
      src = $('#source'),
      query = $('#query248'),
      group = $('#group248')
    if (!i) {
      cat.value = ''
      src.value = ''
      query.value = ''
    }
    group.parentElement.hidden = !i || i === 3
    const words = query.value.trim().toLowerCase().split(/\s+/)
    const rows = i
      ? items.filter(([id, c, t, k, f, s]) => {
          if (
            (cat.value && cat.value !== c) ||
            (src.value && src.value !== source248(k)) ||
            (i === 2 && s) ||
            (i === 3 && !s)
          )
            return false
          const hay = [
            id,
            c,
            t,
            source248(k),
            label248(k),
            origin249[id],
            series248.get(id),
            tags248.get(id),
            id.startsWith('D') ? '技能树' : '',
            id.startsWith('G') ? '首领地牢' : '',
          ]
            .join(' ')
            .toLowerCase()
          return words.every((w) => hay.includes(w))
        })
      : pick.map((k) => index248.get(k))
    const map = new Map()
    for (const row of rows) {
      const [id, c, , k] = row
      const key =
        i && group.checked && series248.has(id)
          ? [c, k, series248.get(id)].join(':')
          : id
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(row)
    }
    groups248 = [...map.values()]
    order248 = groups248.flat()
    $('#count').textContent = rows.length + ' 项'
    $('#clear248').hidden = !(cat.value || src.value || query.value)
    $('#more').hidden = groups248.length <= limit
    $('.library').innerHTML =
      groups248.slice(0, limit).map(card248).join('') ||
      '<p>没有符合条件的素材。试试其他关键词，或清除筛选。</p>'
  }
  function initArchive248() {
    function refresh() {
      choose('档案', mode || 1)
    }
    for (const el of all('#archive select,#group248')) el.onchange = refresh
    $('#query248').oninput = refresh
    $('#clear248').onclick = () => {
      for (const el of all('#archive select,#query248')) el.value = ''
      refresh()
      $('#query248').focus()
    }
    $('#more').onclick = () => {
      $('.library').insertAdjacentHTML(
        'beforeend',
        groups248
          .slice(limit, limit + 24)
          .map(card248)
          .join(''),
      )
      limit += 24
      $('#more').hidden = limit >= groups248.length
    }
  }

  function choose(name, i) {
    all('[data-set="档案"]').forEach((b, j) =>
      b.setAttribute('aria-pressed', j === i),
    )
    renderArchive(i)
  }
  choose('档案', 0)
  initArchive248()
  viewer({ choose, groups: () => groups248, order: () => order248 })
}
