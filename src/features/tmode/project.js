import {
  title,
  $,
  all,
  img,
  watch,
  choices,
  table243,
  image244,
  caption,
} from './shared.js'
const sections247 = ['基本信息', '工程结构', '数据配置', '战斗结算', '项目资源']
const start247 = (i) =>
  `<div class="unit" id="tech${i}"><div class="syshead"><small>0${i + 1}　/　项目资料</small><h2>${sections247[i]}</h2></div>`
const asset247 = [
  [
    'weapon',
    '武器补正',
    'DA_WeaponScaling',
    '同一把武器可以有不同的物理和魔法补正。两者共用一张等级系数表，物理补正优先采用单独指定的系数，缺少时才查通用表。',
    '等级系数决定武器能从属性中获得多大的加成。每一点属性的收益则由另一张曲线表 CT_WeaponAttributeBenefit 提供。',
    'Grade Coefficients 列出通用系数，Physical Grade Overrides 单独设置物理补正。',
    'UUmbraWeaponScalingRules::Evaluate',
  ],
  [
    'growth',
    '角色成长',
    'CT_CharacterGrowth',
    '成长表以等级为列。角色升级时，成长组件从表中查询所需经验、奖励的属性点和技能点。',
    'MaxHealth 一行记录通用生命曲线。战士和游侠在前五级各有一组生命值，从第六级起，只取这条曲线相对第五级的增量，加到各自第五级的生命值上。',
    '曲线表的数值视图，横向依次为各个等级。',
    'UUmbraProgressionComponent',
  ],
  [
    'skill',
    '斩切波',
    'DA_BreachSlash',
    '斩切波的技能定义把施放方式设为投射物。图标、动作、出手时间和播放速度也在这里指定。',
    '技能定义中的 BreachSlash 是查找成长数据的标识。基础伤害和攻击力系数等分级参数保存在 CT_ActiveSkillRanks 中，技能说明和施放过程都按有效等级取值。',
    'Execution 指定施放方式，Montage 指定角色动作。',
    'UUmbraSweepDefinition',
  ],
]
const photo247 = (id, caption) => image244('ue247' + id, caption)
const stages247 = [
  [
    '角色属性',
    '整理当前装备',
    '换装后，装备组件重新整理各部位的物品、词缀和学派。角色的派生属性随之更新，已装备的武器也有了各自的伤害区间。',
    '已穿戴的物品、角色属性',
    '武器伤害区间、主手学派',
    'UUmbraEquipmentComponent::RebuildSnapshot',
  ],
  [
    '技能施放',
    '确定本次斩切波的参数',
    '战士施放斩切波时，技能系统根据已学等级和装备加成确定有效等级，再查找本次施放所用的分支和主手学派。',
    '技能定义、加点与装备加成',
    '有效等级、分支与附魔',
    'UUmbraSweepAbility::ActivateAbility',
  ],
  [
    '施放快照',
    '保留剑气发出时的进攻属性',
    '剑气飞向敌人需要时间。施放时，系统把本次攻击所用的伤害区间、附魔和进攻加成保存为一份快照。即使飞行途中角色的属性发生变化，已经发出的剑气仍沿用这份数据。',
    '角色的进攻属性、技能参数',
    '随投射物保存的施放快照',
    'UmbraSkillDamage::Capture',
  ],
  [
    '命中目标',
    '从投射物取得命中信息',
    '投射物记录已经命中的目标，避免同一道剑气对同一个敌人重复造成伤害。选择贯穿分支后，第二、第三次命中会按先后顺序调整伤害，再分别提交结算。',
    '命中对象、接触位置与施放快照',
    '针对当前目标的伤害请求',
    'AUmbraSkillProjectile::ApplyContact',
  ],
  [
    '伤害结算',
    '按命中时的防御结算',
    '攻击方使用施放时保存的数据，防御方则使用命中时的护甲、魔法抗性和专项抗性。各类伤害分别减免后汇总，再依次处理护盾、韧性与生命。',
    '伤害请求与目标当前防御',
    '护盾、韧性和生命的实际变化',
    'UUmbraTypedDamageExecution::Execute_Implementation',
  ],
  [
    '命中反馈',
    '根据结算结果触发后续效果',
    '系统根据命中前的元素状态和本次结算结果检查元素反应与威能的触发条件。毒火爆炸会发起单独的范围伤害请求，这次请求不能再次引发同样的爆炸。',
    '命中前的状态、本次伤害及吸收量',
    '状态变化、伤害数字与受击音效',
    'UUmbraAttributeSet::PostGameplayEffectExecute',
  ],
]
function architecture247() {
  const box = (x, y, w, t, sub = '') =>
    `<g transform="translate(${x} ${y})"><rect width="${w}" height="${sub ? 72 : 54}" rx="3"/><text x="${w / 2}" y="${sub ? 29 : 34}">${t}</text>${sub ? `<text class="sub247" x="${w / 2}" y="54">${sub}</text>` : ''}</g>`
  const line = (d) => `<path d="${d}" marker-end="url(#tip247)"/>`
  return `<figure class="map247"><svg role="img" aria-labelledby="maptitle247 mapdesc247" viewBox="0 0 560 436">
 <title id="maptitle247">角色数据如何进入战斗与界面</title><desc id="mapdesc247">配置数据分别提供给成长、装备和技能系统。三者共同决定角色属性和技能状态。界面显示当前状态，战斗结算还会读取目标防御。</desc>
 <defs><marker id="tip247" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 8,4 0,8"/></marker></defs>
 ${box(99, 1, 362, '配置数据', '数据资产、曲线表与角色蓝图')}
 ${line('M280 73V92H92V112')}${line('M280 73V112')}${line('M280 92H468V112')}
 ${box(6, 114, 172, '角色成长')}${box(194, 114, 172, '背包与装备')}${box(382, 114, 172, '职业技能')}
 ${line('M92 168V188H192V208')}${line('M280 168V208')}${line('M468 168V188H368V208')}
 <g class="central247">${box(99, 210, 362, '角色属性与技能状态', 'Gameplay Ability System')}</g>
 ${line('M192 282V311H92V351')}${line('M368 282V311H280V351')}
 ${box(6, 353, 172, '界面显示', '面板与技能说明')}${box(194, 353, 172, '战斗结算', '伤害与状态变化')}
 ${box(390, 294, 164, '目标防御')}${line('M472 348V389H368')}
 </svg><figcaption>箭头表示数据流向。界面和战斗系统分别读取角色数据。</figcaption></figure>`
}
const project = `<nav class="sysnav" aria-label="项目资料章节">${sections247.map((t, i) => `<button data-tech247="${i}">${t}</button>`).join('')}</nav>
${start247(0)}
<div class="cols"><div><dl>${[
  ['开发引擎', 'Unreal Engine 5.8'],
  ['程序实现', 'C++ 与蓝图'],
  ['开发工具', 'JetBrains Rider'],
  ['验证环境', 'Windows 64 位'],
]
  .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
  .join('')}</dl></div>
<div class="optic">${photo247('level', '虚幻编辑器中的巨魔首领场地')}</div></div>
<h3>制作说明</h3><p>角色成长、物品管理、技能施放和敌人行为主要用 C++ 实现。蓝图负责把角色模型、动画、特效和界面接入游戏。角色属性、技能和持续效果由虚幻引擎的 Gameplay Ability System（GAS）管理。</p></div>
${start247(1)}
<div class="cols"><div><h3>角色数据由谁保存</h3>
<p>战士和游侠各有自己的 PlayerState。它持有成长、背包、装备和能力系统等组件。切换出战角色后，控制器接管另一名角色，两人的加点和配装仍然各自保留。</p>
<h3>换上一件装备之后</h3><p>背包里的每件物品都有自己的词缀和强化等级。穿戴时，装备组件汇总当前生效的属性和威能，派生属性组件再计算攻击力、法术强度和各类伤害区间。</p>
<p>角色面板显示更新后的数值。技能说明和战斗系统也从同一份角色数据取得计算所需的参数。</p>
<h3>地牢与敌人</h3><p>地牢控制器记录已完成的遭遇，管理屏障和奖励箱。敌人自身负责选择攻击动作，受击后的燃烧、冻结和中毒则由状态组件处理。</p></div>${architecture247()}</div>
<details><summary>查看主要类与职责</summary><p>Umbra 是 TMODE 的工程名，也用于 C++ 类名前缀。</p>
${table243(
  ['类名', '职责'],
  [
    ['AUmbraPlayerState', '持有角色状态和各项组件'],
    ['UUmbraProgressionComponent', '经验、升级与技能点分配'],
    ['UUmbraInventoryComponent', '物品实例与背包管理'],
    ['UUmbraEquipmentComponent', '穿戴校验与装备快照'],
    ['UUmbraDerivedStatsComponent', '汇总派生属性'],
    ['UUmbraAbilitySystemComponent', '管理技能及持续效果'],
    ['UUmbraAttributeSet', '保存属性并处理伤害结果'],
    ['UUmbraEnemyStatusComponent', '处理敌人的元素状态'],
  ],
)}</details></div>
${start247(2)}
<p>调整一档武器补正，只需修改数据资产中的系数。要改变角色每升一级获得的点数，则修改成长表。下面三组配置取自虚幻编辑器。</p>
${tabs247(
  'config247',
  asset247.map((a) => a[1]),
)}
<div class="cols"><div id="assetText247" aria-live="polite"></div><div class="optic" id="assetPhoto247"></div></div></div>
${start247(3)}
<h3>从施放斩切波到剑气命中</h3><p>剑气离开角色时，伤害还没有全部确定。沿着下图可以查看哪些数据在施放时保存，哪些要等到命中敌人后才能取得。</p>
<div class="chartbox" id="process247">
<div class="path247" aria-label="斩切波的处理阶段" role="group">${stages247.map(([s], i) => `<button>${s}</button>`).join('')}</div>
<div id="result247" aria-live="polite"></div>
<div class="choices" id="controls247"><button>上一步</button><small></small><button>下一步</button></div></div>
<p><a href="/works/tmode/attributes/#sim">查看斩切波伤害计算器 →</a></p>
<details><summary>受击音效如何选择</summary><div class="cols"><div><p>箭矢命中金属和木材时，音效库会按箭矢和目标材质查找相应的声音。即使角色中途换了武器，飞出去的箭仍按箭矢处理。</p><p>一次技能也可以分阶段配置声音。跃击震地的落地冲击和后续地面效果各有自己的音效。命中反馈由伤害结算触发，播放声音不会再次造成伤害。</p></div><div class="optic">${photo247('audio', '音效库中的伤害反馈配置入口')}</div></div></details></div>
${start247(4)}
<div class="cols"><div><h3>完整演示</h3><p>从角色养成、装备选择到最后的巨魔首领战。</p>${watch}</div>
<div><h3>作品档案</h3><p>按内容或拍摄场景查找游戏截图、实战短片和测试录像。</p><a href="/works/tmode/archive/">浏览作品档案 →</a></div></div>
<details><summary>制作与素材来源</summary><p>TMODE 由 kfkssq 制作，开发过程中使用了 AI 编程工具。角色和场景使用了第三方美术资源，其中包括 Epic Games 的 Paragon 角色 Greystone 与 Sparrow。</p></details></div>`
function tabs247(id, labels) {
  return `<div class="choices" id="${id}">${labels.map((t) => `<button>${t}</button>`).join('')}</div>`
}

export { project as html }
import { viewer } from './viewer.js'
export function mount() {
  function init247() {
    const root = $('#project'),
      nav = all('[data-tech247]'),
      units = all('#project .unit')
    function select(group, i) {
      group.forEach((b, n) => b.setAttribute('aria-pressed', n === i))
    }
    function mark(i) {
      select(nav, i)
      const b = nav[i],
        bar = b.parentElement
      if (
        b.offsetLeft < bar.scrollLeft ||
        b.offsetLeft + b.offsetWidth > bar.scrollLeft + bar.clientWidth
      )
        bar.scrollLeft = b.offsetLeft - 6
    }
    function jump(i) {
      units[i].scrollIntoView({ behavior: 'instant', block: 'start' })
      mark(i)
    }
    nav.forEach((b, i) => (b.onclick = () => jump(i)))
    function link() {
      if (root.hidden) return
      if (/^#tech[0-4]$/.test(location.hash)) jump(+location.hash.at(-1))
      else mark(0)
    }
    addEventListener('hashchange', link)
    addEventListener(
      'scroll',
      () => {
        if (root.hidden) return
        let i = 0
        units.forEach((u, j) => {
          if (u.getBoundingClientRect().top < 140) i = j
        })
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
          i = 4
        mark(i)
      },
      { passive: true },
    )
    const configs = all('#config247 button')
    function display(i) {
      select(configs, i)
      const [id, name, key, a, b, note, source] = asset247[i]
      $('#assetText247').innerHTML =
        `<h3>${key}</h3><p>${a}</p><p>${b}</p><small>相关实现　<code>${source.replace('::', '::<wbr>')}</code></small>`
      $('#assetPhoto247').innerHTML = photo247(id, note)
    }
    configs.forEach((b, i) => (b.onclick = () => display(i)))
    const steps = all('.path247 button'),
      [prev, next] = all('#controls247 button')
    let current = 0
    function show(i) {
      current = i
      select(steps, i)
      prev.disabled = i === 0
      next.disabled = i === steps.length - 1
      $('#controls247 small').textContent = `${i + 1} / ${steps.length}`
      const [, title, copy, input, output, fn] = stages247[i]
      $('#result247').innerHTML =
        `<div><h3>${title}</h3><p>${copy}</p></div><dl><dt>输入</dt><dd>${input}</dd><dt>输出</dt><dd>${output}</dd><dt>实现</dt><dd><code>${fn.replace('::', '::<wbr>')}</code></dd></dl>`
    }
    steps.forEach((b, i) => (b.onclick = () => show(i)))
    prev.onclick = () => show(current - 1)
    next.onclick = () => show(current + 1)
    display(0)
    show(0)
    link()
  }
  init247()

  viewer({})
}
