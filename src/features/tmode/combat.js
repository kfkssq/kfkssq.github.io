import {
  media,
  $,
  all,
  play,
  film,
  choices,
  table243,
  image244,
  caption,
} from './shared.js'
const chapters245 = [
  '战斗操作',
  '敌人与遭遇',
  '韧性与失衡',
  '首领战',
  '地牢结构',
  '场景交互',
]
const views245 = [
  [
    ['角色切换', 'switch', '战士近身攻击后切换为游侠，向巨魔降下箭雨。'],
    ['近战', 'melee', '战士进入敌群，在近身移动中持续攻击。'],
    ['远程', 'ranged', '游侠沿石阶向上射击，迎击从高处接近的敌人。'],
  ],
  [
    ['敌群', 'F014', '墓道内的近身包围'],
    ['群体命中', 'F004', '多名敌人同时受击'],
    ['破韧', 'F002', '近战命中时的破韧提示'],
    ['骑士对照', 'Knights', '测试关卡中，左侧为普通骑士，右侧为精英骑士。'],
    ['巨魔', 'F013', '巨魔受击'],
    ['守卫', 'G005', '守卫区域的交战'],
  ],
  [],
  [
    [
      '圆形预警',
      'circle',
      '切换为战士后，地面出现圆形预警，巨魔随即向标记处砸下武器。',
    ],
    ['扇形预警', 'fan', '挥击覆盖扇形区域。攻击判定时，游侠头顶出现闪避提示。'],
    [
      '失衡与恢复',
      'break',
      '巨魔跪倒后，游侠持续射击。起身时，巨魔开始恢复韧性。',
    ],
    ['击败', 'victory', '巨魔生命耗尽，首领战结束。'],
  ],
  [
    ['雾门', 'gate', '穿过雾门，沿通道进入守卫区域。'],
    ['入口', 'H003', '地牢入口'],
    ['石径', 'H004', '墓室之间的石径'],
    ['阶梯', 'Stairs', '墓道阶梯'],
    ['通道', 'G003', '首领区域的通道'],
    ['区域提示', 'G004', '进入新区域时的提示'],
    ['清场', 'F016', '战斗结束后的场地'],
  ],
  [
    ['招募', 'E001', '与游侠交谈，邀请她加入队伍。'],
    ['营火', 'E007', '在营火旁休息。'],
    ['商人', 'E008', '与商人交谈，进入交易界面。'],
    ['奖励', 'G018', '首领战后的金币奖励。'],
    ['死亡', 'H005', '角色死亡时的提示。'],
    ['复活', 'H006', '复活后重新控制角色。'],
  ],
]
const phases245 = [
  ['初始', 4500, 1125, '巨魔的生命与韧性均为满值。'],
  ['削减韧性', 4500, 393.75, '本次命中削减了 731.25 点韧性，生命保持不变。'],
  ['失衡', 4500, 0, '剩余韧性耗尽，巨魔中断动作，进入失衡状态。'],
  ['生命受损', 4300, 0, '巨魔仍处于失衡状态。这次命中使生命减少了 200 点。'],
]
function tabs245(group, rows) {
  return `<div class="choices" id="tabs245-${group}">${rows.map(([name], i) => `<button aria-pressed="${!i}">${name}</button>`).join('')}</div>`
}
function unit245(i, copy) {
  return `<div class="unit" id="combat${i}"><div class="syshead"><small>0${i + 1}　/　战斗与地牢</small><h2>${chapters245[i]}</h2></div>
 <div class="cols"><div>${copy}</div><div class="optic">${tabs245(i, views245[i])}<div id="frame245-${i}"></div></div></div></div>`
}
const dungeon =
  `<nav class="sysnav" aria-label="战斗与地牢章节">${chapters245.map((name, i) => `<button data-jump245="${i}">${name}</button>`).join('')}</nav>` +
  unit245(
    0,
    `<p>玩家从上方俯瞰战场。战士与游侠都能连续攻击、施放技能，也能用闪烁冲刺避开攻击或接近目标。</p>
<h3>战斗中的角色切换</h3><p>招募游侠后，战士与游侠可以交替出战。切换后，另一名角色在原地接战，保留自己的装备、技能和剩余生命。</p>
<details><summary>切换条件</summary><p>战斗中切换角色有冷却时间。施放技能期间，以及眩晕、冻结或浮空时，无法切换角色。两名角色均须存活，当前位置也要有足够空间容纳出战角色。</p></details>`,
  ) +
  unit245(
    1,
    `<p>骑士和骷髅分为普通和精英两种。精英体型更大，比普通敌人多一层韧性。</p>

<h3>巨魔</h3><p>地牢里既有普通巨魔，也有守卫区域后的巨魔首领。</p>`,
  ) +
  `<div class="unit" id="combat2"><div class="syshead"><small>03　/　战斗与地牢</small><h2>韧性与失衡</h2></div>
<p>护盾先抵挡伤害，剩下的伤害由韧性吸收。超出剩余韧性的部分会直接扣除生命，因此一次攻击也可能同时打空韧性并伤及生命。</p>
<p>韧性耗尽时，巨魔首领会中断攻击，跪倒在地。这段时间内它无法反击，起身时才开始恢复韧性。</p>
<div class="cols"><div class="chartbox"><h3>韧性与失衡演示</h3>
${tabs245(2, phases245)}
<div id="meters245" aria-live="polite"></div>
<div class="choices" id="play245"><button>上一步</button><button>播放</button><button>下一步</button></div>
<small>四个阶段取自测试关卡中的同一段录像。下方的首领战展示了地牢实战。</small></div>
<div class="optic"><div id="step245"></div>${film('V10', '观看完整测试录像')}</div></div></div>` +
  unit245(
    3,
    `<p>巨魔首领会根据目标的距离和方位选择攻击动作。</p>
<h3>攻击范围</h3><p>重击前，地面会标出圆形落点。挥击前出现的扇形则随巨魔的朝向展开，标明这一击能扫到的范围。</p>
<h3>闪避判定</h3><p>即使角色仍在攻击范围内，也有机会凭闪避属性避开这次攻击。挥击片段中的「DODGE」就是一次成功的闪避。</p>${film('VStep', '走出重击范围')}${media.VSweep ? film('VSweep', '走出挥击范围') : ''}`,
  ) +
  unit245(
    4,
    `<p>石径和阶梯连接着各处墓室。穿过狭窄的墓道，雾门后是守卫区域和巨魔首领的场地。</p>
<p>进入遭遇区域会触发战斗。清除指定敌人后，对应的屏障解除，奖励宝箱出现。</p>${media.VClear ? film('VClear', '清场与奖励宝箱') : ''}${media.VHall ? film('VHall', '墓道与首领场地') : ''}
${table243(
  ['区域', '敌人等级'],
  [
    ['前三段遭遇', '1 – 3'],
    ['守卫区域', '4'],
    ['首领场地', '5'],
  ],
)}`,
  ) +
  unit245(
    5,
    `<h3>对话与交易</h3><p>玩家可以通过对话招募游侠，也可以向商人购买物品，或出售背包中的物品。</p>
<h3>营火与复活</h3><p>营火既是休息处，也是复活点。休息会回满队伍中所有存活角色的生命，技能冷却不会重置。</p>${film('VCamp', '营火休息与复活')}
<h3>战斗奖励</h3><p>敌人有机会掉落装备和精铸材料。击败巨魔首领后，还可以领取金币和宝箱奖励。</p>`,
  )

export { dungeon as html }
import { viewer } from './viewer.js'
export function mount() {
  function init245() {
    const root = $('#dungeon'),
      nav = all('[data-jump245]'),
      units = all('#dungeon .unit')
    const mark = (buttons, i) =>
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j))
    function active(i) {
      mark(nav, i)
      const b = nav[i],
        bar = b.parentNode
      if (
        b.offsetLeft < bar.scrollLeft ||
        b.offsetLeft + b.offsetWidth > bar.scrollLeft + bar.clientWidth
      )
        bar.scrollLeft = b.offsetLeft - 8
    }
    function jump(i) {
      units[i].scrollIntoView({ block: 'start', behavior: 'instant' })
      active(i)
    }
    nav.forEach((b, i) => (b.onclick = () => jump(i)))
    addEventListener(
      'scroll',
      () => {
        if (root.hidden) return
        let i = 0
        units.forEach((el, j) => {
          if (el.getBoundingClientRect().top < 140) i = j
        })
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
          i = 5
        active(i)
      },
      { passive: true },
    )
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const posters = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          if (isIntersecting) {
            target.poster = target.dataset.poster
            posters.unobserve(target)
          }
      },
      { rootMargin: '480px 0px' },
    )
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target: v, intersectionRatio: r }) => {
          if (r < 0.45 || root.hidden) {
            v.pause()
            return
          }
          if (!reduced.matches && !document.hidden && !$('dialog').open)
            v.play().catch(() => {})
        }),
      { threshold: [0, 0.45] },
    )
    views245.forEach((rows, i) => {
      if (!rows.length) return
      const host = $('#frame245-' + i),
        buttons = all('#tabs245-' + i + ' button')
      function display(n) {
        const old = host.querySelector('video')
        if (old) {
          old.pause()
          observer.unobserve(old)
          posters.unobserve(old)
        }
        const [label, id, caption] = rows[n]
        mark(buttons, n)
        if (media[id]) host.innerHTML = image244(id, caption)
        else {
          host.innerHTML = `<figure><video aria-label="${caption}" controls muted loop playsinline preload="none" data-poster="/optimized/posters/${id}.webp" src="${document.documentElement.dataset.videoOrigin || ''}/optimized/${id}.mp4"></video><figcaption>${caption}</figcaption></figure>`
          const clip = host.querySelector('video')
          clip.addEventListener('error', () => {
            if (!clip.isConnected) return
            posters.unobserve(clip)
            observer.unobserve(clip)
            if (clip.dataset.fallback) {
              clip.replaceWith(
                Object.assign(document.createElement('p'), {
                  textContent: '视频暂时无法播放。',
                }),
              )
              return
            }
            clip.dataset.fallback = 'true'
            clip.src =
              (document.documentElement.dataset.videoOrigin || '') +
              '/combat245/' +
              id +
              '.mp4'
            posters.observe(clip)
            observer.observe(clip)
          })
          posters.observe(clip)
          observer.observe(clip)
        }
      }
      buttons.forEach((b, n) => (b.onclick = () => display(n)))
      display(0)
    })
    const buttons = all('#tabs245-2 button'),
      [prev, play, next] = all('#play245 button')
    let n = 0,
      timer
    function stop() {
      clearInterval(timer)
      timer = null
      play.textContent = n === 3 ? '重播' : '播放'
    }
    function phase(i, manual = true) {
      n = i
      if (manual || i === 3) stop()
      prev.disabled = i === 0
      next.disabled = i === 3
      mark(buttons, i)
      const [label, hp, t, copy] = phases245[i]
      $('#step245').innerHTML = image244('step245' + i, label + '（测试关卡）')
      $('#meters245').innerHTML =
        [
          ['生命', hp, 4500],
          ['韧性', t, 1125],
        ]
          .map(
            ([k, v, max]) =>
              `<div>${k}<span>${v.toLocaleString('zh-CN')} / ${max.toLocaleString('zh-CN')}</span></div><div class="track245"><i style="width:${(100 * v) / max}%"></i></div>`,
          )
          .join('') +
        '<p>' +
        copy +
        '</p>'
    }
    buttons.forEach((b, i) => (b.onclick = () => phase(i)))
    prev.onclick = () => phase(n - 1)
    next.onclick = () => phase(n + 1)
    play.onclick = () => {
      if (timer) return stop()
      if (n === 3) phase(0)
      play.textContent = '暂停'
      timer = setInterval(() => phase(n + 1, false), 1800)
    }
    phase(0)
    function pause() {
      stop()
      root.querySelectorAll('video').forEach((v) => v.pause())
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause()
    })
    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-src]')) pause()
    })
    function link() {
      if (root.hidden) return pause()
      if (/^#combat[0-5]$/.test(location.hash)) jump(+location.hash.at(-1))
      else active(0)
    }
    addEventListener('hashchange', link)
    link()
  }
  init245()

  viewer({})
}
