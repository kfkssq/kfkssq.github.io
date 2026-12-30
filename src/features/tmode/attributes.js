import {
  title,
  $,
  all,
  img,
  pic,
  film,
  choices,
  optics,
  table243,
  caption,
} from './shared.js'
import config243 from '../../data/tmode/balance.json'
import { defaults243, presets243, simulate243 } from './damage'
function damage243() {
  const fields = (title, keys) =>
    '<fieldset><legend>' +
    title +
    '</legend>' +
    keys
      .map(
        ([id, t, min = 0, max = 1000]) =>
          `<label>${t}<input required type="number" step="${['lv', 'rank', 'str', 'dex', 'int', 'faith', 'upgrade', 'offup'].includes(id) ? 1 : 'any'}" min="${min}" max="${max}" name="${id}" value="${defaults243[id]}"></label>`,
      )
      .join('') +
    '</fieldset>'
  return `<p>一次命中可以同时包含多个伤害类型。护甲减免斩击、钝击和穿刺伤害，魔法抗性减免火焰、闪电、寒冷、神圣、毒素和暗影伤害。每种伤害还要分别计算目标的专项抗性。</p>
<div class="flow"><div>伤害来源<small>基础值与武器区间</small></div><b>→</b><div>进攻倍率<small>增伤、暴击与易伤</small></div><b>→</b><div>目标防御<small>防御、抗性与格挡</small></div><b>→</b><div>实际承伤<small>护盾、韧性与生命</small></div></div>
<div class="cols textcols"><div><h3>普通攻击</h3><p>普通攻击按各伤害类型的区间分别取值，再按主手基础攻速折算单次伤害。攻击周期也按主手基础攻速缩放，角色攻速加成进一步提高攻击频率。</p></div><div><h3>直接伤害技能</h3><p>技能按施放时的攻击属性和命中时的目标防御计算伤害。采用武器继承的技能将物理分量归入技能指定的物理类型，各元素保留原类型。武器贡献已计入时，不再叠加整份面板攻击力。</p></div></div>
<p>每种伤害的基础值由该类型的基础伤害、攻击力乘攻击系数、法术强度乘法强系数相加得到。以下拆分适用于直接继承武器区间、无物理转换且附魔为直伤的技能。</p><div class="formula">物理伤害 = 技能基础值 + 武器物理分量 × 武器系数<br>武器元素伤害 = 对应元素分量 × 武器系数<br>直接附魔伤害 = 附魔基础值 + 法术强度 × 附魔系数</div>
<h3>加法增伤与独立倍率</h3><p>同一类型的适用增伤相加得到 A。独立倍率相乘得到 X，属于同一倍率组的加成先加总增量，再作为一个倍率。允许暴击的混合命中共享一次暴击判定。基础暴击倍率 C 为 1.5，目标易伤时倍率 V 为 1.2，条件不成立时取 1。</p>
<div class="formula">增幅后伤害 = 原始伤害 × (1 + A) × X × C × V</div>
<div class="cols"><div><h3>防御与抗性</h3><p>防御系数 K 取决于攻击者等级。防御值不低于零，专项抗性 r 限制在 0% 至 70%。相同防御值面对更高等级的攻击者时，提供的减免比例更低。</p><div class="formula">K = 100 + 10 × 攻击者等级<br>保留比例 R = K ÷ (K + 防御值) × (1 − r)</div></div><div class="chartbox"><h3>防御值与减伤率</h3><div id="dcurve"></div><small>横轴为防御值，专项抗性设为零。</small></div></div>
<h3>一次命中的结算</h3><p>可闪避的直伤若被闪避，整次伤害取消。格挡成功时，所有分量乘以格挡后的保留比例 B。其余情况下 B 为 1。各分量分别计算减免，再汇总。无敌、首领保护与雾门等条件可能阻止扣血。允许结算时，护盾先吸收伤害，剩余部分先扣除敌人韧性，再扣除生命。部分持续伤害有独立规则。</p>
<div class="formula">减免后总伤害 = Σ [ 原始伤害ᵢ × (1 + Aᵢ) × Xᵢ × C × V × Rᵢ × B ]</div>
<details id="calc249"><summary>斩切波伤害计算器</summary><form id="sim"><div class="simtitle"><h3>单次命中</h3><button type="reset">重置 ↺</button></div>
<p>计算一次直接命中的伤害。请分别填入两把武器在 +0 时的伤害区间。区间应已按物品等级和基础攻速换算，尚未计入角色属性补正。副手在强化与补正后计入 50%。预设只切换物理补正，火焰补正固定为 C / C。</p>
<label class="mode249">计算方式 <select id="mode249"><option>实际构筑</option><option>自由计算</option></select></label><small id="school249" aria-live="polite"></small><div class="simbody"><div>
<label>主手物理补正<select name="weapon">${presets243.map(([t, a, b], i) => '<option value="' + i + '">' + t + '　' + a + ' / ' + b + '</option>').join('')}</select></label>
${fields('角色与技能', [
  ['lv', '角色等级', 1, 30],
  ['rank', '斩切波等级', 1, 10],
  ['str', '力量', 1, 99],
  ['dex', '敏捷', 1, 99],
  ['int', '智力', 1, 99],
  ['faith', '信仰', 1, 99],
])}
${fields('主手固有伤害', [
  ['upgrade', '主手强化', 0, 10],
  ['low', '物理下限'],
  ['high', '物理上限'],
  ['firelo', '火焰下限'],
  ['firehi', '火焰上限'],
])}
<label><input name="ench" type="checkbox" checked> 火焰附魔</label>
<details id="offpanel"><summary>副手武器计入 50%</summary>
<div class="toggles"><label><input type="checkbox" name="off"> 启用副手</label></div>
<div id="offdata" hidden><label>副手物理补正<select name="offweapon">${presets243.map(([t, a, b], i) => '<option value="' + i + '">' + t + '　' + a + ' / ' + b + '</option>').join('')}</select></label>
${fields('副手区间', [
  ['offup', '副手强化', 0, 10],
  ['olow', '物理下限'],
  ['ohigh', '物理上限'],
  ['ofirelo', '火焰下限'],
  ['ofirehi', '火焰上限'],
])}</div></details>
<details><summary>强化前的主手词缀</summary><p>仅演算适用的斩击增伤与独立倍率词缀。下方其他增伤按生效值输入，不重复强化。</p>
${fields('词缀初始值', [
  ['affix', '斩击增伤 %'],
  ['xaffix', '独立倍率 %', 100],
])}</details>
<details><summary>增伤与命中条件</summary>
${fields('增幅参数', [
  ['plus', '斩击增伤 %'],
  ['fireplus', '火焰增伤 %'],
  ['multi', '独立倍率 %', 1],
  ['critplus', '暴击增伤 %'],
  ['vulplus', '易伤增伤 %'],
])}
<div class="toggles"><label><input name="crit" type="checkbox"> 暴击</label><label><input name="vul" type="checkbox"> 易伤</label><label><input name="dodge" type="checkbox"> 闪避</label></div></details>
<details><summary>目标防御与承伤</summary><small>专项抗性超过 70% 时按 70% 计算。格挡减伤为本次实际生效比例。</small>${fields(
    '防御参数',
    [
      ['armor', '护甲'],
      ['mr', '魔法抗性'],
      ['slashres', '斩击抗性 %', 0, 100],
      ['fireres', '火焰抗性 %', 0, 100],
      ['block', '本次格挡减伤 %', 0, 100],
      ['shield', '现有护盾', 0, 99999],
      ['strength', '护盾强度 %'],
      ['tough', '现有韧性', 0, 999999],
      ['health', '当前生命', 1, 999999],
    ],
  )}</details></div>
<div id="result" aria-live="polite"></div></div>
<small>默认值是一组示例。关闭附魔后，仍会计入武器自身的火焰伤害。模型不含额外点伤、分支倍率、持续效果、元素反应、反伤或无敌保护。显示至小数点后两位。</small></form></details></div>`
}
const sysTabs = [
  '角色属性',
  '属性补正',
  '装备系统',
  '装备词缀',
  '传奇威能',
  '伤害计算',
]
const part243 = (i, t) =>
  `<div class="unit" id="sys${i}"><div class="syshead"><small>0${i + 1}　/　属性与装备</small><h2>${t}</h2></div>`
const primary = ['力量', '敏捷', '智力', '信仰']
const substats = [
  [
    '生命与资源',
    '每秒回复的生命由固定值和最大生命的一定比例相加得出。资源按每秒固定点数恢复。两者都不能自然恢复到上限以上，治疗加成也不提高自然恢复速度。',
  ],
  [
    '攻击力与法术强度',
    '攻击力（AD）汇总斩击、钝击与穿刺的物理贡献。法术强度（AP）汇总各元素贡献。面板使用区间均值，攻击结算保留不同类型的上下限。',
  ],
  [
    '攻击速度与移动速度',
    '普攻周期等于基础周期除以角色攻速与主手武器基础攻速的乘积。移速以每秒移动的厘米数表示。攻速对技能动作的影响由具体技能决定。',
  ],
  [
    '暴击、易伤与类型增伤',
    '可以暴击的攻击按暴击率判定。暴击时，暴击伤害词缀计入加法区。对易伤目标的增伤也计入加法区，但仅在目标易伤时生效。类型增伤只提高对应类型的伤害。',
  ],
  [
    '护甲、魔法抗性与专项抗性',
    '护甲削减物理伤害，魔法抗性削减元素伤害。九种专项抗性分别削减对应类型的伤害。两层减免按比例相乘。',
  ],
  [
    '闪避、格挡与荆棘',
    '可闪避的直伤先判定闪避，成功后整次命中取消。未闪避时再判定格挡，格挡减伤作用于本次全部分量。实际损失生命或护盾后，荆棘可反击一次，造成钝击伤害。反击不触发连锁反击。',
  ],
  [
    '技能急速、冷却缩减与资源消耗',
    '采用通用冷却规则的技能，冷却时间 = 基础冷却 ×（1 − 冷却缩减）÷（1 + 技能急速 ÷ 100）。冷却缩减限制在 0% 至 35%，急速最低按 0 计算。已开始的冷却不因换装重新计算。降低资源消耗可以减少每次施放技能所需的资源。',
  ],
  [
    '治疗与护盾',
    '治疗加成提高适用的主动治疗量。护盾生成影响新获得的盾量，护盾强度改变承伤时的消耗。吸收同等伤害所需的盾量为伤害 ÷（1 + 护盾强度）。',
  ],
  [
    '幸运一击',
    '有效直伤造成生命或护盾损失后，每个目标判定一次幸运一击，与暴击独立。只削减韧性的命中、持续伤害和荆棘反击都不会触发幸运一击。具体收益由装备威能提供。',
  ],
]
const powers = [
  [
    '吞噬',
    'C001',
    '普通敌人提供 1 层，精英和普通巨魔提供 3 层，首领提供 10 层。每层使体型增大 1%，最多增大 100%。每次击杀额外获得目标最大生命的 1% 作为生命上限，并恢复等量生命。死亡、卸下或离开副本时清空。',
    '游侠实战中，16 秒内层数由 6 增至 18，生命上限由 737 增至 840。两项收益分别计算。',
    'VDevour',
    '观看实战',
  ],
  [
    '吸血',
    'C003',
    '伤害提高 20%，按实际造成的生命伤害回复 20% 的生命。只打掉护盾的部分不参与吸血。',
    '只要装备带有「吸血」，穿在哪个部位都能生效。',
    'V12',
    '吸血回复测试',
  ],
  [
    '反甲',
    'C007',
    '护甲提高 20%，获得相当于自身最大生命 5% 的荆棘。最大生命变化时，额外荆棘随之更新。',
    '与吞噬同时生效时，击杀带来的额外生命上限也会提高荆棘。',
  ],
  [
    '源泉',
    'C005',
    '幸运一击几率提高 10 个百分点。幸运一击时回复最大资源的 10%，每 0.5 秒最多触发一次。',
    '资源已满时不消耗触发机会。',
  ],
  [
    '时间流',
    'C019',
    '幸运一击几率提高 10 个百分点。幸运一击时，所有正在冷却的技能剩余冷却时间减少 1 秒，每秒最多触发一次。',
    '剩余时间不足 1 秒的技能立即就绪。',
  ],
  [
    '回响',
    'C020',
    '穿透射击及分裂箭碰到墙壁时弹射，未撞墙时在射程尽头折返。最多弹射 3 次，弹射后伤害为原来的 80%。',
    '分裂来自技能树，回响改变箭矢的后续轨迹。',
  ],
  [
    '金光闪闪',
    'C021',
    '攻击速度提高 20%，伤害提高 20%。',
    '攻速作用于攻击节奏，伤害倍率独立参与伤害结算。',
  ],
]
const eqInfo = [
  [
    'C009',
    '武器',
    '基础伤害按类型显示区间，武器攻速决定攻击节奏。补正等级决定主属性对物理与元素伤害的贡献。',
  ],
  [
    'C015',
    '防具',
    '护甲与魔法抗性来自装备固有属性。精铸预览分别列出基础防御和可强化词缀的变化。',
  ],
  [
    'C031',
    '遗物',
    '范围技能等级词缀对符合分类的技能生效。技能等级变化后，技能说明按有效等级更新。',
  ],
]
const build =
  `<nav class="sysnav" aria-label="属性与装备章节">${sysTabs.map((t, i) => '<button data-unit="' + i + '">' + t + '</button>').join('')}</nav>` +
  part243(0, '角色属性') +
  `
<div class="cols"><div><h3>主要属性</h3><p>战士和游侠分别升级，最高 30 级。两人初始各有 10 点属性点和 10 点技能点可供分配。每次升级获得 3 点属性点和 1 点技能点。</p><p>力量和敏捷提高已有的物理伤害，智力和信仰提高已有的元素伤害。每加一点能提高多少伤害，取决于当前点数和装备的补正等级。</p>
${table243(
  ['属性', '补正对象', '面板汇总'],
  [
    ['力量、敏捷', '物理伤害', '攻击力 AD'],
    ['智力、信仰', '元素伤害', '法术强度 AP'],
  ],
)}<a class="jump249" href="#sim">斩切波伤害计算器 ↓</a>${film('V01', '混合加点测试')}</div>
${optics(
  [
    ['A003', '战士'],
    ['A004', '游侠'],
    ['A002', '升级与加点'],
  ],
  'heroes',
)}</div>
<details><summary>角色基础属性与生命成长</summary>
<p>以下为单人主地牢的角色基础值，尚未计入自由加点、装备与临时效果。四项主属性依次为力量、敏捷、智力、信仰。</p>
${table243(
  [
    '角色',
    '四项主属性',
    '护甲 / 魔抗',
    '暴击率',
    '生命回复 / 秒',
    '移速（厘米 / 秒）',
  ],
  [
    ['战士', '12 / 10 / 10 / 8', '15 / 5', '10%', '5', '500'],
    ['游侠', '8 / 14 / 10 / 8', '5 / 5', '15%', '3', '525'],
  ],
)}
${table243(
  ['基础生命', '1 级', '2 级', '3 级', '4 级', '5 级'],
  [
    ['战士', 800, 900, 1010, 1130, 1260],
    ['游侠', 620, 695, 775, 860, 950],
  ],
)}
<p>从 6 级起，以各角色 5 级生命为基准，加上通用生命曲线从 5 级到当前等级的增量。</p></details>
<div class="flow"><div>属性收益<small>由点数与曲线确定</small></div><b>×</b><div>补正系数<small>决定伤害增幅</small></div><b>→</b><div>补正后伤害<small>分别作用于武器和点伤</small></div><b>→</b><div>面板与技能<small>汇总均值、保留区间</small></div></div>
<div class="cols"><div><h3>次要属性</h3><p>角色的基础属性、装备词缀和持续效果共同影响防御、恢复、技能冷却和各类效果的触发几率。</p>${substats.map(([t, p]) => '<details><summary>' + t + '</summary><p>' + p + '</p></details>').join('')}</div>
<div>${optics(
    [
      ['A017', '属性上段'],
      ['A018', '属性中段'],
      ['A019', '属性下段'],
      ['A013', '防御与抗性'],
    ],
    'secondary',
  )}<small>测试关卡中的属性面板</small></div></div></div>` +
  part243(1, '属性补正') +
  `
<div class="cols"><div><h3>伤害区间与补正等级</h3><p>武器基础伤害由模板、物品等级、强化和基础攻速共同决定。带学派的武器将基础伤害区间按比例分为物理与元素两部分。物理和魔法补正分别作用于两个区间的上下限。</p><p>补正等级决定系数，属性点数决定收益曲线的取值。物理和魔法各有一套曲线与系数表。装备若没有某项属性的补正，提高这项属性就不会增加该装备的伤害。</p>
${table243(
  ['补正等级', 'D', 'C', 'B', 'A', 'S'],
  config243.grades.map((g, i) => [i ? '魔法' : '物理', ...Object.values(g)]),
)}
</div><div class="chartbox"><h3>单项属性对伤害的增幅</h3><label>补正等级 <select id="grade">${['D', 'C', 'B', 'A', 'S'].map((k) => '<option ' + (k === 'C' ? 'selected' : '') + '>' + k + '</option>').join('')}</select></label><div id="scurve"></div><label>属性点数 <input id="points" type="range" min="1" max="99" value="25"><output id="pointval"></output></label><p id="gains"></p></div></div>
<div class="formula">物理倍率 = 1 +（力量系数 × 力量收益 + 敏捷系数 × 敏捷收益）÷ 100<br>魔法倍率 = 1 +（智力系数 × 智力收益 + 信仰系数 × 信仰收益）÷ 100</div>
<div class="cols"><div><h3>攻击力与法术强度</h3><p>主手和副手武器先各自按基础攻速折算伤害，再按各自的补正等级计算属性加成。两名角色都计入主手伤害的 100% 和副手伤害的 50%。强化只改变武器固有值与可强化词缀，不改变角色补正系数。装备点伤按伤害类型单独补正，不套用主手攻速与副手折扣。</p><p>物理伤害汇总为攻击力，元素伤害汇总为法术强度。两项面板值都先计算百分比加成，再加上固定点数。</p></div>${optics(
    [
      ['B036', '火焰主手'],
      ['B040', '寒冷主手'],
      ['A021', '攻击面板'],
    ],
    'weapons',
  )}</div>
<details><summary>对照四项属性各增加 5 点后的面板与技能伤害</summary><div class="cols"><div><p>本组测试使用同一把火焰主手。为比较单项收益，将四项属性统一设为 10，每次只提高一项。下方为录制时的面板值与斩切波说明区间。</p>${choices('属性', ['初始', '力量 +5', '敏捷 +5', '智力 +5', '信仰 +5'])}<div id="values" aria-live="polite"></div><div id="delta"></div>${film('V06', '逐项加点测试')}</div><div><figure id="stat"></figure><div id="skillphoto"></div></div></div></details></div>` +
  part243(2, '装备系统') +
  `
<div class="cols"><div><h3>装备部位与穿戴条件</h3><p>每名角色有十个装备位。主手、副手、头部、胸部、手部和腿部各占一位，另外四个是通用遗物槽。四件遗物可以自由混装、互换位置。</p><p>穿戴装备时，角色等级须达到物品等级。武器没有额外的属性要求。角色存活时，换装若改变生命上限，剩余生命的百分比保持不变。</p><p>战士和游侠的装备相互独立，物品可以在两人之间转移。装备可通过击败敌人、开启宝箱与商人交易获得。</p>${film('V05', '穿戴等级测试')}${film('V13', '交易与物品转移测试')}${film('VChest', '实机开箱')}</div>${optics(
    [
      ['E003', '队伍配装'],
      ['C024', '等级不足'],
      ['C025', '达到等级'],
      ['E009', '商人交易'],
    ],
    'party',
  )}</div>
<details><summary>查看武器、防具与遗物的标注实例</summary><div class="cols"><div><div class="choices">${eqInfo.map((r, i) => '<button data-item="' + i + '">' + r[1] + '</button>').join('')}</div><ol class="readitem"></ol></div><div id="itemphoto"></div></div></details>
<h3>物品等级、品质与生成</h3><p>装备模板限定种类与固有属性。物品等级影响基础数值和词缀品阶分布，品质决定随机词缀数量及最低品阶保障。独特装备的数值词缀中至少一条达到 T5。普通模式下，T6 只向物品等级达到 5 的独特装备开放。装备来源限定可抽取的品质范围。地牢敌人的掉落先确定品质，宝箱与商人另有指定规则。</p>
${table243(
  ['装备品质', '普通', '魔法', '稀有', '史诗', '传奇', '独特'],
  [
    ['随机词缀数', ...config243.counts],
    ['数值词缀 T3 及以上保底', '—', '—', '—', '至少 1 条', '至少 2 条', '全部'],
  ],
)}
<details><summary>地牢宝箱与商人</summary><p>起始宝箱提供 1 级稀有主手和带威能的传奇胸甲。中途三处宝箱分别按主手与副手、副手与胸部、头部与腿部的组合生成奖励。终点宝箱从不同模板中选取两件 5 级独特装备。</p><p>商人按学派与六个常规部位生成 4 级稀有装备，另有按威能配置的传奇遗物。</p></details>
<div class="cols"><div><h3>精铸与材料</h3><p>精铸可将装备从 +0 提升至 +10。武器固有伤害、护甲与魔法抗性按初始值分段累加，满级为初值的两倍。属性补正等级保持不变。</p><p>可强化词缀每级增加初始值的 5%，不重新抽取。技能等级、冷却缩减和资源消耗降低不受强化影响。</p>${film('V09', '精铸测试')}</div>${optics(
    [
      ['C028', '强化预览'],
      ['C029', '强化后'],
      ['C027', '材料不足'],
    ],
    'forge',
  )}</div>
<details><summary>强化倍率、材料与金币</summary>
${table243(
  ['强化等级', ...config243.upgrade.map((_, i) => '+' + i)],
  [
    ['固有值倍率', ...config243.upgrade],
    [
      '适用词缀倍率',
      ...config243.upgrade.map((_, i) => (1 + config243.rate * i).toFixed(2)),
    ],
    ['普通材料数量', '—', 2, 2, 3, 3, 4, 4, 5, 5, 8, 1],
    ['失色材料数量', '—', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
)}
<p>每两级为一档，每级分别增加初值的 8%、9%、10%、11%、12%。点伤区间的两端分别取整。独立倍率词缀仅放大超出 1 的部分，初始倍率 1.20 在 +10 时为 1.30。</p><p>传奇与独特装备消耗失色系列材料，其余使用普通系列。升至 +10 时各使用一块对应的终阶石。</p><p>单次金币费用 = 60 × 目标强化等级 × 物品等级分组系数。物品等级 1–10、11–20、21–30 对应系数 1、2、3。</p></details></div>` +
  part243(3, '装备词缀') +
  `
<div class="cols"><div><h3>词缀池与品阶</h3><p>生成装备时按部位、词缀类别、权重与互斥组筛选候选项，确定品阶后在对应区间取值。技能急速与冷却缩减互斥。九种固定点伤共享互斥组，每件随机装备最多一条。</p><p>固定点伤加入对应伤害区间。攻击力与法术强度词缀改变面板，类型增伤在命中结算时应用。技能等级词缀只对已解锁、已学会且类别相符的技能生效。加成同时反映在技能说明和实际施放中，不改变已学等级，也不影响药水和冲刺。</p>${film('V11', '范围技能等级加成前后对照')}</div>${optics(
    [
      ['C010', '武器词缀'],
      ['C030', '核心技能'],
      ['C031', '范围技能'],
      ['C023', '威能与词缀'],
    ],
    'tiers',
  )}</div>
<details id="aff249"><summary>查看完整词缀表与品阶范围</summary><p>表内为强化前的配置值。点伤列出区间中点，T1 至 T6 的两端分别向外扩展 1、1、1、2、2、4 点。荆棘按同级武器基准折算为固定点数。生命恢复为每秒最大生命百分比。</p>
<div class="affbar"><select id="family" aria-label="词缀类别">${['全部类别', '攻击', '防御', '通用', '点伤', '技能'].map((x) => '<option>' + x + '</option>').join('')}</select><input id="lookup" type="search" placeholder="搜索词缀或部位" aria-label="搜索词缀或部位"><label><input type="checkbox" id="suspended"> 显示不再随机生成的词缀</label><small id="hits"></small></div><div id="afflist"></div>
<p>部位列只列出词缀自身的部位限制，实际生成还受装备与来源规则约束。幸运一击几率的随机权重为零，仍可由威能提供。</p></details>
<div class="cols"><div><h3>装备与学派</h3><p>武器的学派由平均伤害最高的元素决定，比较时不计角色属性补正。所有元素伤害都为零时，武器没有学派。带随机元素转换的武器会把 25% 至 40% 的基础伤害转为主元素伤害。其他装备先比较单项元素点伤，取数值最高的元素。没有点伤时，比较各项元素增伤与同档参考值的比值。没有元素增伤时，才比较专项抗性。数值相同的情况下，依次优先选择火焰、闪电、寒冷、神圣、毒素、暗影。</p><p>遗物不参与六个常规技能槽的学派判定。部分生存技能的学派由第一件遗物决定。</p><a href="/works/tmode/skills/#skill3">查看各技能的学派来源 →</a></div>${optics(
    [
      ['B044', '混合配装'],
      ['B045', '主手技能'],
      ['B046', '技能施放'],
    ],
    'mixed',
  )}</div></div>` +
  part243(4, '传奇威能') +
  `
<p>穿上带有传奇威能的装备即可获得该威能。相同威能不会叠加。卸下最后一件带有该威能的装备后，持续效果消失。</p>
<div class="choices" id="picks">${powers.map((r, i) => '<button data-power="' + i + '">' + r[0] + '</button>').join('')}</div><div id="powercontent" class="cols"></div>
<details><summary>吞噬与反甲的属性联动</summary><p>吞噬根据敌人的最大生命增加自身生命上限。反甲持续读取当前生命上限，转化其中的 5% 为荆棘。两者同时生效时，每增加 100 点生命上限，反甲提供的荆棘就增加 5 点。</p></details></div>` +
  part243(5, '伤害计算') +
  damage243()

export { build as html }
import { viewer } from './viewer.js'
export function mount() {
  function choose(name, i) {
    all('[data-set="' + name + '"]').forEach((b, j) =>
      b.setAttribute('aria-pressed', j === i),
    )
    if (name === '属性') {
      const a = ['初始', '力量', '敏捷', '智力', '信仰'][i],
        phys = i === 1 || i === 2,
        magic = i >= 3
      $('#stat').innerHTML = caption(
        ['A020', 'A022', 'A025', 'A026', 'A029'][i],
        i ? a + ' +5' : '四项属性均为 10',
      )
      $('#values').innerHTML =
        `<div class="numbers"><span>攻击力<b>${phys ? '56.42' : '49.41'}</b></span><span>法术强度<b>${magic ? '30.00' : '26.68'}</b></span><span>斩击伤害<b>${phys ? '93.2 – 124.8' : '85.3 – 113'}</b></span><span>火焰伤害<b>${magic ? '51.2 – 68' : '46.4 – 61.4'}</b></span></div><p>${i ? a + '从 10 提高到 15，' + (phys ? '斩击伤害提高，火焰伤害不变。' : '火焰伤害提高，斩击伤害不变。') : '四项属性均为 10。选择一项，观察加点后的变化。'}</p>`
    }
  }
  choose('属性', 0)
  function init243() {
    const root = $('#build'),
      num = (n) => n.toFixed(2),
      range = (r) => r.map(num).join(' – ')
    const press = (b) =>
      [...b.parentNode.children].forEach((v) =>
        v.setAttribute('aria-pressed', v === b),
      )
    const go = (i) => {
      const b = all('[data-unit]')[i]
      press(b)
      const nav = b.parentNode
      if (
        b.offsetLeft < nav.scrollLeft ||
        b.offsetLeft + b.offsetWidth > nav.scrollLeft + nav.clientWidth
      )
        nav.scrollLeft = b.offsetLeft - 5
    }
    function jump(i) {
      go(i)
      $('#sys' + i).scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button')
      if (!b) return
      const { unit, photo, power, item } = b.dataset
      if (unit !== undefined) jump(+unit)
      if (photo) {
        press(b)
        b.closest('.optic').querySelector('figure').innerHTML = pic(
          photo,
          b.textContent,
        )
      }
      if (item !== undefined) {
        press(b)
        const [id, t] = eqInfo[item]
        const [x, marks] = [
          [
            39,
            [
              [16, '斗士大斧，史诗品质，物品等级 2，暗影学派。'],
              [35, '基础伤害 77–102，分为钝击 48–64 与暗影 29–38。'],
              [51, '基础攻速为每秒 0.85 次。力量与智力的补正等级均为 A。'],
              [67, '四条词缀分别提供资源恢复、荆棘、资源消耗降低与攻击速度。'],
            ],
          ],
          [
            34,
            [
              [32, '防具精铸预览，强化等级由 0 提升至 1。'],
              [50, '护甲由 22 提高到 24，魔法抗性由 11 提高到 12。'],
              [59, '火焰点伤上限由 10 提高到 11，范围技能等级保持 +1。'],
              [77, '界面下方列出本次精铸需要的材料与金币。'],
            ],
          ],
          [
            50,
            [
              [20, '腐败翼剑徽章，传奇遗物，物品等级 4。'],
              [37, '火焰点伤 8–10，装备属于火焰学派。'],
              [46, '其余三条词缀提供资源恢复、护盾强度和范围技能等级。'],
              [57, '传奇威能「金光闪闪」提高攻击速度和伤害。'],
            ],
          ],
        ][item]
        $('.readitem').innerHTML = marks
          .map(([y, text]) => '<li>' + text + '</li>')
          .join('')
        $('#itemphoto').innerHTML =
          pic(id, t) +
          marks
            .map(
              ([y], i) =>
                '<span aria-hidden="true" style="left:' +
                x +
                '%;top:' +
                y +
                '%">' +
                (i + 1) +
                '</span>',
            )
            .join('')
      }
      if (power !== undefined) {
        press(b)
        const [t, id, text, note, v, action] = powers[power]
        $('#powercontent').innerHTML =
          '<div><h3>' +
          t +
          '</h3><p>' +
          text +
          '</p><p>' +
          note +
          '</p>' +
          (v ? film(v, action) : '') +
          '</div>' +
          pic(id, t)
      }
    })
    $('#picks button').click()
    $('[data-item]').click()
    const selectStat = (i) => {
      $('#delta').textContent =
        i === 0
          ? '加点前，四项属性均为 10'
          : i < 3
            ? '攻击力 +7.01，斩击下限 +7.9，上限 +11.8'
            : '法术强度 +3.32，火焰下限 +4.8，上限 +6.6'
      $('#skillphoto').innerHTML = i
        ? '<button class="film" data-src="' +
          (i < 3 ? 'A023' : 'A027') +
          '" aria-label="同组加点后的技能说明">查看同组技能区间 ↗</button>'
        : ''
    }
    all('[data-set="属性"]').forEach((b, i) =>
      b.addEventListener('click', () => selectStat(i)),
    )
    selectStat(0)
    function renderAff(event) {
      if (event) $('#aff249').open = true
      const fc = $('#family'),
        q = $('#lookup').value.trim()
      const rows = config243.affixes.filter(
        ([n, c, s, on]) =>
          (on || $('#suspended').checked) &&
          (!fc.selectedIndex || fc.value === c) &&
          (n + s).includes(q),
      )
      $('#hits').textContent = rows.length + ' 条'
      $('#afflist').innerHTML = rows.length
        ? table243(
            ['词缀', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', '适用部位'],
            rows.map(([n, c, s, on, v]) => [
              n + (on ? '' : '（不再随机生成）'),
              ...v,
              s,
            ]),
          )
        : '没有匹配的词缀'
    }
    all('.affbar input,.affbar select').forEach(
      (el) => (el.oninput = renderAff),
    )
    renderAff()
    function plot(id, series, start, end, step, top, mark) {
      const X = (i) => 44 + (466 * (i - start)) / (end - start),
        Y = (v) => 208 - (188 * v) / top
      let g = ''
      for (let j = 0; j <= 4; j++) {
        const y = Y((j * top) / 4)
        g +=
          '<path stroke="#d9d8d4" d="M44 ' +
          y +
          'h466"/><text x="37" y="' +
          (y + 4) +
          '" text-anchor="end">' +
          (j * top) / 4 +
          '%</text>'
      }
      for (const x of step)
        g +=
          '<text x="' + X(x) + '" y="231" text-anchor="middle">' + x + '</text>'
      if (mark)
        g +=
          '<path stroke="#999" stroke-dasharray="3 3" d="M' +
          X(mark) +
          ' 20V208"/>'
      const cls = ['#244e77', '#a25136', '#625b72']
      series.forEach(([label, fn], j) => {
        let line = ''
        for (let i = start; i <= end; i++) line += X(i) + ',' + Y(fn(i)) + ' '
        g +=
          '<polyline points="' +
          line +
          '" stroke="' +
          cls[j] +
          '" stroke-width="2.6" fill="none"/>'
        if (mark)
          g +=
            '<circle cx="' +
            X(mark) +
            '" cy="' +
            Y(fn(mark)) +
            '" r="4" fill="' +
            cls[j] +
            '"/>'
      })
      $(id).innerHTML =
        '<svg viewBox="0 0 535 243" role="img" aria-label="' +
        series.map((s) => s[0]).join('、') +
        '曲线">' +
        g +
        '</svg><div class="legends">' +
        series
          .map(
            ([s], i) => '<span style="color:' + cls[i] + '">━ ' + s + '</span>',
          )
          .join('') +
        '</div>'
    }
    const updateCurve = () => {
      const g = $('#grade').value,
        n = +$('#points').value
      const series = ['物理', '魔法'].map((s, j) => [
        s,
        (i) =>
          (config243.grades[j][g] * config243.curves[j * 2][i] * 100) /
          config243.K[j],
      ])
      plot(
        '#scurve',
        series,
        1,
        99,
        [1, 10, 25, 40, 60, 80, 99],
        Math.ceil(Math.max(...series.map((s) => s[1](99))) / 40) * 40,
        n,
      )
      $('#pointval').textContent = n
      $('#gains').textContent = series
        .map(([s, f]) => s + ' +' + num(f(n)) + '%')
        .join('　')
    }
    $('#grade').onchange = $('#points').oninput = updateCurve
    updateCurve()
    plot(
      '#dcurve',
      [1, 10, 30].map((l) => [
        l + ' 级',
        (x) => (100 * x) / (100 + 10 * l + x),
      ]),
      0,
      600,
      [0, 100, 200, 300, 400, 500, 600],
      100,
    )
    const form = $('#sim'),
      out = $('#result')
    function render() {
      const enabled = form.elements.off.checked
      $('#offdata').hidden = !enabled
      all('#offdata input,#offdata select').forEach(
        (el) => (el.disabled = !enabled),
      )
      const auto = $('#mode249').selectedIndex === 0
      const ench = form.elements.ench
      if (auto) ench.checked = +form.elements.firehi.value > 0
      ench.disabled = auto
      $('#school249').textContent = auto
        ? '此处只计算物理与火焰伤害。斩切波随主手' +
          (ench.checked ? '获得火焰附魔。' : '保持无学派。')
        : '可单独开关火焰附魔，比较它对伤害的影响。部分组合仅用于计算。'
      const x = { ...defaults243, ench: ench.checked }
      for (const el of form.elements)
        if (el.name && !el.disabled)
          x[el.name] = el.type === 'checkbox' ? el.checked : +el.value
      if (
        !form.checkValidity() ||
        x.high < x.low ||
        x.firehi < x.firelo ||
        (enabled && (x.ohigh < x.olow || x.ofirehi < x.ofirelo))
      ) {
        out.textContent = '请检查输入范围。伤害上限须大于或等于下限。'
        return
      }
      const {
          main,
          off,
          physical,
          fire,
          affixFactor,
          m,
          ad,
          ap,
          en,
          k,
          cv,
          X,
          B,
          s,
          f,
          sum,
          hp,
          used,
          tough,
        } = simulate243(x),
        r = config243.ranks,
        i = x.rank - 1
      out.innerHTML =
        '<small>预计生命损失</small><strong>' +
        range(hp) +
        '</strong><p>攻击力 ' +
        num(ad) +
        '　 法术强度 ' +
        num(ap) +
        '</p>' +
        table243(
          ['阶段', '斩击', '火焰'],
          [
            ['主手贡献', range(main.physical), range(main.fire)],
            ...(x.off
              ? [['副手贡献', range(off.physical), range(off.fire)]]
              : []),
            ['原始区间', range(s.raw), range(f.raw)],
            ['进攻增幅后', range(s.boosted), range(f.boosted)],
            ['防御保留率', num(s.R * 100) + '%', num(f.R * 100) + '%'],
            ['命中结算', range(s.final), range(f.final)],
          ],
        ) +
        '<p>减免后总伤害　' +
        range(sum) +
        '<br>消耗护盾　' +
        range(used) +
        '<br>消耗韧性　' +
        range(tough) +
        '</p><details ' +
        (out.querySelector('details[open]') ? 'open' : '') +
        '><summary>分步计算</summary><p>主手固有值 × ' +
        num(main.factor) +
        '，物理补正 × ' +
        main.p.toFixed(4) +
        (x.off
          ? '<br>副手固有值 × ' +
            num(config243.upgrade[x.offup]) +
            ' × 50%，物理补正 × ' +
            off.p.toFixed(4)
          : '') +
        '<br>火焰补正 × ' +
        m.toFixed(4) +
        '，主手词缀增量 × ' +
        num(affixFactor) +
        '<br>斩击 = ' +
        r.Base[i] +
        ' + [' +
        range(physical) +
        '] × ' +
        r.AD[i] +
        '<br>附魔 = ' +
        (x.ench
          ? r.Element[i] + ' + ' + num(ap) + ' × ' + r.AP[i] + ' = ' + num(en)
          : '0') +
        '<br>火焰 = [' +
        range(fire) +
        '] × ' +
        r.AD[i] +
        ' + ' +
        num(en) +
        '</p><p>加法增伤 A　斩击 ' +
        num(s.A * 100) +
        '% / 火焰 ' +
        num(f.A * 100) +
        '%<br>独立倍率 X = ' +
        num(X) +
        '，C × V = ' +
        num(cv) +
        '<br>K = ' +
        k +
        '，' +
        (x.dodge ? '闪避成功，本次伤害取消' : '格挡保留比例 B = ' + num(B)) +
        '<br>护盾最多吸收 ' +
        num(x.shield * (1 + x.strength / 100)) +
        ' 点伤害</p></details>'
    }
    form.addEventListener('input', render)
    form.onreset = () => queueMicrotask(render)
    form.onsubmit = (e) => e.preventDefault()
    render()
    const track = () => {
      if (!root.hidden) {
        let i = 0
        all('#build .unit').forEach((el, j) => {
          if (el.getBoundingClientRect().top <= 145) i = j
        })
        go(i)
      }
    }
    window.addEventListener('scroll', track, { passive: true })
    track()
    function link() {
      const id = location.hash.slice(1)
      if (/^sys[0-5]$/.test(id)) jump(+id.at(-1))
      else if (id === 'sim') {
        go(5)
        $('#calc249').open = true
        $('#sim').scrollIntoView({ behavior: 'instant' })
      } else if (!root.hidden) go(0)
    }
    addEventListener('hashchange', link)
    link()
    for (const a of all('a[href="#sim"]'))
      a.addEventListener('click', () => {
        if (location.hash === '#sim') link()
      })
    form.addEventListener(
      'invalid',
      (e) => {
        const d = e.target.closest('details')
        if (d) d.open = true
      },
      true,
    )
  }
  init243()

  viewer({ choose })
}
