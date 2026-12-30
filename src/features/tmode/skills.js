import {
  media,
  $,
  all,
  play,
  img,
  pic,
  film,
  choices,
  optics,
  table243,
  image244,
} from './shared.js'
import skills244 from '../../data/tmode/skillsData.json'
const sections244 = [
  '职业技能',
  '技能成长',
  '技能变异',
  '学派附魔',
  '元素反应',
  '技能构筑',
]
const elements244 = ['无学派', '火焰', '闪电', '寒冷', '神圣', '毒素', '暗影']
const slots244 = ['主手', '副手', '头部', '胸部', '手部', '腿部']
const branches244 = [0, 1, 6, 7, 8]
const skillIntro244 = [
  [
    '向指定方向释放剑气，对路径上的敌人造成斩击伤害。',
    'F005',
    '战士施放斩切波',
    'B037',
  ],
  [
    '召唤围绕自身旋转的剑刃。每把剑经过敌人时独立判定命中。',
    'B009',
    '附有毒素的环绕剑',
    'B008',
  ],
  [
    '跃向目标位置，落地时对周围敌人造成钝击伤害。',
    'B049',
    '跃击震地的技能说明（测试关卡）',
  ],
  [
    '按技能等级与最大生命值生成护盾，并提高护甲。具备学派时还可获得对应元素抗性。',
    'B050',
    '坚盾防御的技能说明（测试关卡）',
  ],
  [
    '俯冲至目标位置，对附近敌人造成伤害并回复生命。落地后留下持续伤害的熔岩区域。',
    'B051',
    '凤凰俯冲的技能说明（测试关卡）',
  ],
  [
    '暂时提高暴击率与攻击速度。具备学派时，普通近战攻击与斩切波可获得额外元素伤害。',
    'B052',
    '战意的技能说明（测试关卡）',
  ],
  ['向前连续发射箭矢，每支箭分别判定命中。', 'B054', '神圣连射测试', 'B053'],
  [
    '向指定方向射出一支箭，穿过目标后继续前进。',
    'D026',
    '穿透射击的分裂命中测试',
    'D025',
  ],
  [
    '向指定区域降下箭雨，对范围内的敌人造成伤害。每轮对同一目标判定一次。',
    'B012',
    '地牢中的寒冷箭雨',
  ],
]
const skillName244 = (i) => skills244[i].name
const hero244 = (i) => (i < 6 ? '战士' : '游侠')
const slot244 = (i) => slots244[i % 6]
const pct244 = (n) => +(100 * n).toFixed(3) + '%'
const select244 = (id, list, selected = 0) =>
  `<select id="${id}">${list.map((v, i) => `<option value="${i}" ${i === selected ? 'selected' : ''}>${v}</option>`).join('')}</select>`
const tabs244 = (id, labels, selected = 0) =>
  `<div id="${id}" class="choices">${labels.map((t, i) => `<button data-tab244="${i}" aria-pressed="${selected === i}">${t}</button>`).join('')}</div>`
const start244 = (i) =>
  `<div class="unit" id="skill${i}"><div class="syshead"><small>0${i + 1}　/　技能与学派</small><h2>${sections244[i]}</h2></div>`
const mixes244 = ['毒素', '神圣', '火焰', '闪电', '火焰', '火焰']
const gear = `<nav class="sysnav" aria-label="技能与学派章节">${sections244.map((t, i) => `<button data-jump244="${i}">${t}</button>`).join('')}</nav>
${start244(0)}
<p>战士与游侠分别拥有六项和三项职业技能。两名角色独立学习技能、分配技能点，均可使用治疗药水与闪烁冲刺。</p><a class="jump249" href="#designer244">技能构筑演示器 ↓</a>
<div class="cols"><div>${tabs244('prof244', ['战士', '游侠'])}<div id="roster244"></div><div id="bio244" aria-live="polite"></div></div><div id="heroPhoto244"></div></div>
<details><summary>九项职业技能的装备位与基础参数</summary>${table243(
  ['角色', '技能', '学派来源', '基础消耗', '基础冷却'],
  skills244.map((v, i) => [
    hero244(i),
    v.name,
    i === 4 ? '固定火焰' : slot244(i),
    v.cost || '—',
    v.cd ? v.cd + ' 秒' : '—',
  ]),
)}<p>表中列出基础消耗和冷却时间，实际数值还受角色属性影响。两名角色共用的治疗药水和闪烁冲刺不计入职业技能。</p></details>
</div>
${start244(1)}
<div class="cols"><div><h3>已学等级与有效等级</h3><p>每名角色起初有 10 点技能点，每升一级再获得 1 点。投入技能点可以学习技能或提高基础等级，最高升至 10 级。</p><p>装备可以提高同类技能的有效等级。技能说明和实际施放都按加成后的等级计算。卸下装备后，加成消失，已投入的技能点保持不变。未学会或尚未解锁的技能、治疗药水和闪烁冲刺都不享受这项加成。</p>
<p><a href="/works/tmode/attributes/#sys5">查看完整伤害计算 →</a></p></div>
<details><summary>查看各级技能的成长系数</summary><div class="chartbox"><label>技能 ${select244(
  'rankSkill244',
  skills244.map((v) => v.name),
)}</label><div id="rankChart244"></div><label>基础等级<input id="rank244" type="range" min="1" max="10" value="1"><output id="rankNum244"></output></label><div id="rankValues244"></div><small>图中只列出各等级的基础值。实际伤害还取决于分支倍率、命中次数、武器伤害区间和目标防御。</small></div></details></div>
<details><summary>增益节点与重置规则</summary><div class="cols"><div><p>斩切波与环绕剑各有三个增益节点。每次投入 1 点，每个节点最多 3 级。游侠的三项弓技只开放两条互斥的变异分支。</p>
${table243(
  ['节点', '斩切波每级加成', '环绕剑每级加成'],
  [
    ['Ⅰ', '疾波提高速度 10%', '迅旋提高转速 10%'],
    ['Ⅱ', '延锋增加射程 8%', '恒持延长 1 秒'],
    ['Ⅲ', '宽刃增加宽度 6%', '锋锐提高伤害 5%'],
  ],
)}
<p>重置返还分支投入的点数，保留技能本体等级。测试中的斩切波先升级一次，再投入一点增益并选择一条变异。重置后，剩余技能点从 7 回到 9。</p>${film('V08', '升级、变异与重置测试')}</div>
<div>${optics(
  [
    ['D015', '初始'],
    ['D016', '升级'],
    ['D017', '增益'],
    ['D018', '变异'],
    ['D020', '重置'],
  ],
  'levelPics244',
)}<small>测试关卡中的斩切波</small></div></div></details>
<details><summary>装备与技能等级对照</summary>${optics(
  [
    ['D023', '穿戴前'],
    ['D024', '穿戴后'],
    ['C031', '遗物词缀'],
  ],
  'rankPics244',
)}<small>环绕剑的地牢测试与装备词缀</small></details></div>
${start244(2)}
<p>有五项职业技能可以变异。每项技能都有两条分支，花费 1 点技能点即可选择其中一条。变异会改变剑刃数量、攻击范围、弹道或施放节奏，不会改变装备赋予的学派。</p>
${tabs244('branchTabs244', branches244.map(skillName244), 3)}
<div id="comparison244"></div>
<div class="flow"><div>技能本体<small>攻击方式</small></div><b>＋</b><div>增益节点<small>参数成长</small></div><b>＋</b><div>互斥变异<small>行为与形态</small></div><b>＋</b><div>装备学派<small>元素与增益</small></div></div></div>
${start244(3)}
<div class="cols"><div><h3>技能槽与装备部位</h3><p>每个常规技能槽对应一个装备部位。换装不会改变已投入的技能点和选定的变异分支。攻击技能可以获得元素伤害，坚盾防御与战意则获得相应的学派增益。</p><p>四个遗物槽不参与常规六槽的学派判定。凤凰俯冲固定为火焰。</p><a href="/works/tmode/attributes/#sys3">查看装备学派的判定规则 →</a></div>
<div>${table243(
  ['槽位', '部位', '战士', '游侠'],
  slots244.map((t, i) => [
    i + 1,
    t,
    skillName244(i) + (i === 4 ? '（固定火焰）' : ''),
    i < 3 ? skillName244(i + 6) : '—',
  ]),
)}</div></div>
<h3>六种学派下的斩切波</h3><p>武器自身的元素伤害和装备提供的固定点伤都计入武器伤害。技能的直接附魔伤害则按技能等级和法术强度另算。同种元素的伤害可以相加，能否施加状态或触发反应仍取决于技能本身。</p>
<div class="formula">直接附魔伤害 = 当前等级的附魔基础值 + 法术强度 × 附魔系数</div>
${tabs244('school244', elements244, 1)}
<div class="cols"><div id="schoolInfo244"></div><div id="schoolPhoto244"></div></div>${media.VSwap ? film('VSwap', '从闪电换到火焰') : ''}${film('VSchools', '四种主手装备下的斩切波')}<small>依次装备火焰、闪电、神圣和暗影武器。首段目标已被施加中毒状态，武器数值各不相同。</small>
<details><summary>更多职业技能的学派对照</summary><div class="cols"><div><h3>环绕剑实战</h3>${optics(
  [
    ['B005', '火焰'],
    ['B007', '寒冷'],
    ['B009', '毒素'],
  ],
  'orbSchool244',
)}</div><div><h3>连射测试</h3>${optics(
  [
    ['B053', '神圣说明'],
    ['B054', '神圣命中'],
    ['B055', '暗影说明'],
    ['B056', '暗影命中'],
  ],
  'rapidSchool244',
)}</div></div>${film('V14', '连射与穿透射击测试')}</details></div>
${start244(4)}
<div class="cols"><div><h3>目标状态</h3><p>元素反应取决于目标在命中前的状态和本次攻击的元素。敌人仍有韧性时，通常不会受到新的元素状态影响。普通巨魔是例外，它仍可燃烧或中毒，但不会被冻结。</p>
${table243(
  ['状态', '对应学派', '基础时长'],
  [
    ['燃烧', '火焰', '7.5 秒'],
    ['冻结', '寒冷', '5 秒'],
    ['中毒', '毒素', '10 秒'],
  ],
)}<small>技能或周期效果可覆盖基础时长。</small></div>
<div>${image244('PoisonFire', '游侠在地牢中引爆毒素')}${film('VPoison', '观看地牢实战')}</div></div>
<div class="cols"><div><h3>冰火相消</h3><p>玩家的火焰攻击命中冻结目标时会解除冻结。寒冷攻击命中燃烧目标时会扑灭火焰并中止后续的燃烧伤害。这次攻击已经造成的伤害仍然保留，目标也不会立刻转为燃烧或冻结。</p>
<h3>毒火爆炸</h3><p>中毒后受到火击，或燃烧后受到毒击，在造成生命伤害并满足触发条件时消耗原状态，对附近目标造成火焰伤害。爆炸不会递归引发同一反应。</p>
<div class="formula">反应基础值 = 触发来源基数 × 50%<br>爆炸半径 2.2 米，最短触发间隔 0.15 秒</div>
<small>计算时使用触发反应的技能提供的基础值。目标损失的生命和画面上的伤害数字都不能代替这个值。</small></div>
<div>${optics(
  [
    ['B026', '冻结'],
    ['B027', '解除冻结'],
    ['B028', '燃烧'],
    ['B029', '解除燃烧'],
    ['B030', '中毒'],
    ['B031', '爆炸波及'],
  ],
  'reactPic244',
)}<small>命中测试中的状态变化</small>${film('V03', '冰火相消的双向测试')}${film('V04', '先毒后火')}${film('VReverse', '先火后毒')}</div></div>
<details><summary>查看六次命中与两个目标的生命变化</summary><p>测试关卡中的两个目标相距约 1.55 米。每次攻击的输入值均为 55，测试时已排除护盾、韧性和生命恢复的影响。选择一次命中，查看两个目标剩余的生命。</p>
${tabs244('steps244', ['初始', '1 寒冷', '2 火焰', '3 火焰', '4 寒冷', '5 毒素', '6 火焰'], 6)}
<div id="meter244" aria-live="polite"></div><small>这六次命中展示了两种顺序的冰火相消，以及先中毒、后遇火引发的爆炸。另一段「先火后毒」录像单独验证了反向触发，邻近目标的生命从 260 降至 232.5。</small></details></div>
${start244(5)}
<details><summary>查看一套混合学派配装</summary><p>同一套装备可以给不同技能提供不同学派。以下战士配装的主手为毒素，副手为神圣，头部为火焰，胸部为闪电。选择技能查看当时的说明与学派标识。</p>
<div class="cols"><div id="mixedInfo244">${tabs244('mix244', ['整套装备', ...skills244.slice(0, 6).map((s) => s.name)])}<p id="mixText244"></p>${film('V07', '更换主手后的技能测试')}</div><div id="mixPhoto244"></div></div>
</details><div id="designer244"><h3>技能构筑演示器</h3><p>选择技能、变异与学派。穿透射击还可叠加「回响」。图示呈现攻击范围与运动方式。学派对伤害或增益的影响列在下表。</p>
<div class="cols"><div id="pick244">
<label>职业 ${select244('role244', ['战士', '游侠'], 1)}</label><label>技能 <select id="pickSkill244"></select></label>
<div id="pickBranch244"></div><div id="pickSchool244"></div>
<div id="pickPower244"><label><input type="checkbox" id="echo244"> 传奇威能「回响」</label></div>
</div><div><div class="chartbox" id="stage244"></div><div class="stagebar"><small>技能轨迹示意图</small><button id="replay244">重播 ↻</button></div></div></div>
<div id="pickResult244" aria-live="polite"></div></div>
</div>`

export { gear as html }
import { viewer } from './viewer.js'
export function mount() {
  function variants244(i) {
    const b = skills244[i].b,
      p = pct244
    return (
      {
        0: [
          [
            '三锋剑气',
            `同时释放三道剑气，每道造成原伤害的 ${p(b.SpreadDamage)}。同一敌人只受一次伤害。`,
            'D019',
            '单目标施放测试',
          ],
          [
            '贯穿剑气',
            `最多穿过三个目标，依次造成 100%、${p(b.PierceSecondDamage)}、${p(b.PierceThirdDamage)} 的伤害。`,
            'D022',
            '本次只命中一个目标，未展示连续命中的衰减。',
          ],
        ],
        1: [
          [
            '多剑环绕',
            `三把剑分别判定命中，每把剑造成原伤害的 ${p(b.MultiSwordDamage)}。`,
            'D007',
            '环绕剑的数量节点',
          ],
          [
            '巨型环绕剑',
            `剑身与命中半径放大至 ${b.GiantVisualScale} 倍，轨道半径不变。伤害为原来的 ${p(b.GiantSwordDamage)}。`,
            'D008',
            '巨型环绕剑的分支说明',
          ],
        ],
        6: [
          [
            '弹射',
            `命中后在 ${b.BowBounceRange / 100} 米内寻找另一目标，弹射一次，造成 ${p(b.BowBounceDamage)} 伤害。不可穿墙。`,
            'D010',
            '解锁弹射后的技能树',
          ],
          [
            '加速',
            `射击动作与出箭节奏提高至 ${b.BowRapidSpeed} 倍，箭数、伤害和冷却不变。`,
          ],
        ],
        7: [
          [
            '分裂',
            `主箭经过新目标时向两侧各分出一箭，每支造成 ${p(b.BowSplitDamage)} 伤害。次级箭不再分裂。`,
            'D026',
            '训练目标命中测试',
          ],
          [
            '巨箭',
            `箭体放大至 ${b.BowGiantScale} 倍，碰撞半径放大至 ${b.BowGiantRadiusScale} 倍，伤害不变。`,
            'D028',
            '训练目标命中测试',
          ],
        ],
        8: [
          [
            '持续箭雨',
            `同一区域落下 ${b.RainWaveCount} 轮箭雨，每轮间隔 ${b.RainWaveInterval} 秒。每轮伤害为原来的 ${p(b.RainWaveDamage)}。`,
          ],
          [
            '巨箭雨',
            `扩大箭体与杀伤范围，保留箭矢数量，伤害为原来的 ${p(b.RainGiantDamage)}。`,
          ],
        ],
      }[i] || []
    )
  }
  function init244() {
    const root = $('#gear'),
      q = (id) => $('#' + id),
      put = (id, html) => (q(id).innerHTML = html)
    function bind(id, fn, index = 0) {
      const el = q(id)
      function choose(n) {
        ;[...el.children].forEach((b, j) =>
          b.setAttribute('aria-pressed', j === n),
        )
        fn(n)
      }
      el.onclick = (e) => {
        const b = e.target.closest('[data-tab244]')
        if (b) choose(+b.dataset.tab244)
      }
      choose(index)
    }
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-photo]')
      if (b) {
        ;[...b.parentNode.children].forEach((v) =>
          v.setAttribute('aria-pressed', b === v),
        )
        b.closest('.optic').querySelector('figure').innerHTML = pic(
          b.dataset.photo,
          b.textContent,
        )
      }
    })
    bind('prof244', (role) => {
      const indexes = role ? [6, 7, 8] : [0, 1, 2, 3, 4, 5]
      put(
        'roster244',
        tabs244(
          'spells244',
          indexes.map(
            (i) =>
              `<img src="/optimized${skills244[i].icon.replace(/\.png$/, '.webp')}" alt="" decoding="async">${skillName244(i)}`,
          ),
        ),
      )
      bind('spells244', (n) => {
        const i = indexes[n],
          d = skills244[i],
          [desc, img, label, tree] = skillIntro244[i]
        put(
          'bio244',
          `<h3>${d.name}</h3><p>${desc}</p>${table243(['学派来源', '基础消耗', '基础冷却'], [[i === 4 ? '固定火焰' : slot244(i), d.cost || '—', d.cd ? d.cd + ' 秒' : '—']])}<small>${
            variants244(i).length
              ? '变异分支　' +
                variants244(i)
                  .map((r) => r[0])
                  .join('、')
              : '无变异分支'
          }</small>${tree ? `<button class="film" data-src="${tree}" aria-label="${d.name}的技能说明">查看技能说明 ↗</button>` : ''}`,
        )
        const showcase = [
          'VSchools',
          'VOrbit',
          'VLeap',
          'VGuard',
          'VPhoenix',
          'VFocus',
          'VR0',
          'VR1',
          'VR2',
        ][i]
        put(
          'heroPhoto244',
          image244(img, label) +
            (media[showcase] && i >= 2 && i <= 5
              ? film(showcase, d.name + '施放测试')
              : ''),
        )
      })
    })
    const rank = () => {
      const i = +q('rankSkill244').value,
        n = +q('rank244').value,
        r = skills244[i].r
      const labels = {
        Base: i === 3 ? '基础护盾' : '基础伤害',
        AD: '武器系数',
        AP: '法强系数',
        Element: i === 5 ? '附伤基础值' : '附魔基础值',
        Armor: '护甲系数',
        ElementResistance: '对应元素抗性',
        Health: '最大生命系数',
        Critical: '暴击率加成',
        Speed: '攻速加成',
      }
      const keys = Object.keys(r),
        fmt = (k, x) =>
          ['Base', 'Element'].includes(k) ? +x.toFixed(3) : pct244(x)
      const k = keys[0],
        vals = r[k],
        max = vals.at(-1),
        X = (j) => 45 + j * 49,
        Y = (v) => 176 - (152 * v) / max
      const chart = `<svg viewBox="0 0 515 215" role="img" aria-label="${labels[k]}随等级的变化">${[0, 0.5, 1].map((t) => `<path d="M45 ${Y(t * max)}H486" stroke="#d6d5d0"/><text x="39" y="${Y(t * max) + 4}" text-anchor="end">${fmt(k, t * max)}</text>`).join('')}<polyline stroke="#244e77" stroke-width="2.5" fill="none" points="${vals.map((v, j) => X(j) + ',' + Y(v)).join(' ')}"/>${vals.map((v, j) => `<circle cx="${X(j)}" cy="${Y(v)}" r="${n === j + 1 ? 6 : 3}" fill="${n === j + 1 ? '#a25136' : '#244e77'}"/><text x="${X(j)}" y="200" text-anchor="middle">${j + 1}</text>`).join('')}</svg>`
      put(
        'rankChart244',
        '<small>' + labels[k] + '（1 至 10 级）</small>' + chart,
      )
      q('rankNum244').value = n
      put(
        'rankValues244',
        table243(
          ['参数', '1 级', n + ' 级（当前）', '10 级'],
          keys.map((k) => [
            labels[k],
            ...[0, n - 1, 9].map((j) => fmt(k, r[k][j])),
          ]),
        ),
      )
    }
    q('rank244').oninput = q('rankSkill244').onchange = rank
    rank()
    bind(
      'branchTabs244',
      (j) => {
        const i = branches244[j]
        const clip249 = [
          'VWave',
          'VOrbit',
          '',
          '',
          '',
          '',
          'VR0',
          'VR1',
          'VR2',
        ][i]
        put(
          'comparison244',
          '<div class="cols textcols">' +
            variants244(i)
              .map(
                ([t, desc, id, note], idx) =>
                  `<div><h3>${t}</h3><p>${desc}</p>${id ? image244(id, note) : '<div class="diagram244">' + visual244(i, idx + 1, false) + '</div><small>技能轨迹示意图</small>'}</div>`,
              )
              .join('') +
            '</div>' +
            (media[clip249]
              ? film(clip249, skillName244(i) + '分支对照')
              : '') +
            (i === 0
              ? ''
              : i === 7
                ? film('VEcho', '分裂与回响的四组对照') +
                  '<small>回响由临时装备快照启用。对照顺序为普通穿透、仅分裂、仅回响、分裂与回响同时生效。</small>'
                : i === 6
                  ? film('D009', '查看弹射解锁前的说明').replace(play, '')
                  : i === 1
                    ? film('D006', '查看多剑解锁前的说明').replace(play, '')
                    : ''),
        )
      },
      3,
    )
    const mediaBySchool = [
      ['B020'],
      ['B037', 'B036', 'B038', 'B039'],
      ['B015', 'B014'],
      ['B041', 'B040', 'B042', 'B043'],
      ['B017', 'B016'],
      ['B045', 'B044', 'B046', 'B047'],
      ['B019', 'B018'],
    ]
    bind(
      'school244',
      (n) => {
        const element = elements244[n]
        put(
          'schoolInfo244',
          `<h3>斩切波（${element}）</h3><p>${n ? '附魔后，斩切波额外造成' + element + '伤害，剑气仍会造成斩击伤害。' : '主手没有学派时，斩切波不会获得额外的附魔伤害。'}</p><p>${['装备点伤独立计入相应伤害类型。', '对中毒目标可引发爆炸，对冻结目标可解除冻结。', '技能图标显示闪电学派，命中时附加闪电伤害。', '对燃烧目标可解除燃烧。', '技能图标显示神圣学派，命中时附加神圣伤害。', '对燃烧目标可触发毒火爆炸。', '技能图标显示暗影学派，命中时附加暗影伤害。'][n]}</p><small>各组测试使用的武器不同，伤害数值不能直接比较。</small>${film('V02', '六种学派与无学派的测试截图')}`,
        )
        put(
          'schoolPhoto244',
          optics(
            mediaBySchool[n].map((id, j) => [
              id,
              ['技能说明', '装备来源', '实际施放', '命中结果'][j],
            ]),
            'channel244',
          ) + '<small>测试关卡中的战士主手武器</small>',
        )
      },
      1,
    )
    const states = [
      [360, 260, '无', '两名目标均未附加状态。'],
      [305, 260, '冻结', '寒冷命中，目标冻结。'],
      [250, 260, '无', '火击解除冻结，本次伤害保留。'],
      [195, 260, '燃烧', '再次火击，施加燃烧。'],
      [140, 260, '无', '寒冷解除燃烧，后续燃烧伤害停止。'],
      [85, 260, '中毒', '毒素攻击使目标中毒。'],
      [
        2.5,
        232.5,
        '无',
        '火焰引爆毒素，中毒状态消失。主目标损失 82.5 点生命，邻近目标损失 27.5 点。',
      ],
    ]
    bind(
      'steps244',
      (i) => {
        const [a, b, t, d] = states[i]
        put(
          'meter244',
          `<div class="cols textcols">${[
            [a, 360, '主目标（' + (t === '无' ? '无状态' : t) + '）'],
            [b, 260, '邻近目标'],
          ]
            .map(
              ([v, max, name]) =>
                `<div><label>${name}<span>${v} / ${max}</span></label><meter min="0" max="${max}" value="${v}" aria-label="${name}"></meter></div>`,
            )
            .join('')}</div><p>${d}</p>`,
        )
      },
      6,
    )
    bind('mix244', (n) => {
      const j = n - 1
      const text = n
        ? j === 4
          ? '凤凰俯冲固定为火焰学派'
          : skillName244(j) +
            '的' +
            mixes244[j] +
            '学派来自' +
            slot244(j) +
            '装备'
        : '战士装备与技能栏'
      q('mixText244').textContent = text
      put(
        'mixPhoto244',
        image244(
          ['B044', 'B045', 'B048', 'B049', 'B050', 'B051', 'B052'][n],
          text + '（测试关卡）',
        ),
      )
    })
    setupDesigner244(q, put, bind)
    const buttons = all('#gear [data-jump244]')
    function mark(i) {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j))
      const b = buttons[i],
        nav = b.parentNode
      if (
        b.offsetLeft < nav.scrollLeft ||
        b.offsetLeft + b.offsetWidth > nav.scrollLeft + nav.clientWidth
      )
        nav.scrollLeft = b.offsetLeft - 6
    }
    const jump = (id) => {
      q(id).scrollIntoView({ behavior: 'instant', block: 'start' })
      mark(id === 'designer244' ? 5 : +id.at(-1))
    }
    buttons.forEach((b, i) => (b.onclick = () => jump('skill' + i)))
    const link = () => {
      if (!root.hidden) {
        const id = location.hash.slice(1)
        if (/^(skill[0-5]|designer244)$/.test(id)) jump(id)
        else mark(0)
      }
    }
    addEventListener('hashchange', link)
    link()
    addEventListener(
      'scroll',
      () => {
        if (!root.hidden) {
          let i = 0
          all('#gear .unit').forEach((v, j) => {
            if (v.getBoundingClientRect().top < 145) i = j
          })
          mark(i)
        }
      },
      { passive: true },
    )
  }

  function visual244(i, v, echo) {
    const blue = '#244e77',
      rust = '#a25136',
      faint = '#a8adb1'
    const svg = [],
      paths = [],
      targets = []
    function path(d, start = 0, len = 1, color = blue, width = 3) {
      paths.push(
        `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" pathLength="100" class="trace244" style="--begin:${start}s;--duration:${len}s"/>`,
      )
    }
    const ring = (x, y, r, c = blue) =>
      svg.push(
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".06" stroke="${c}" stroke-width="1.3" stroke-dasharray="4 4"/>`,
      )
    function aim(x, y) {
      targets.push(
        `<circle cx="${x}" cy="${y}" r="9" fill="#fcfcfb" stroke="${rust}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="2" fill="${rust}"/>`,
      )
    }
    let px = 48,
      py = 145
    if (i === 7) {
      const w = v === 2 ? 6 : 3
      aim(202, 145)
      aim(350, 145)
      path('M58 145H520', 0, 1.45, blue, w)
      if (v === 1)
        for (const x of [202, 350])
          for (const sign of [-1, 1]) {
            const y = 145 + sign * 105,
              t = x === 202 ? 0.45 : 0.91
            path('M' + x + ' 145 L' + (x + 150) + ' ' + y, t, 0.57, blue, 2)
            if (x === 202) aim(x + 100, 145 + sign * 70)
            if (echo)
              path(
                'M' +
                  (x + 150) +
                  ' ' +
                  y +
                  ' l' +
                  (x === 202 ? 148 : 20) +
                  ' ' +
                  -sign * (x === 202 ? 104 : 14),
                t + 0.57,
                x === 202 ? 0.56 : 0.09,
                rust,
                2,
              )
          }
      if (echo) {
        svg.push(
          '<path d="M170 40H520V250H170" stroke="#85898a" stroke-width="5" fill="none"/>',
        )
        path('M520 145L82 153', 1.45, 1.37, rust, w)
      }
    } else if (i === 0) {
      for (const x of [205, 330, 455]) aim(x, 145)
      if (v === 1)
        for (const y of [108, 182]) {
          aim(205, y)
          path('M58 145L255 ' + (y === 108 ? 103 : 187), 0, 0.8)
        }
      path('M58 145H' + (v === 2 ? 470 : 220), 0, v === 2 ? 1.6 : 0.75)
    } else if (i === 1) {
      px = 280
      ring(px, py, 94, faint)
      aim(280, 51)
      aim(374, 145)
      const count = v === 1 ? 3 : 1
      for (let j = 0; j < count; j++)
        paths.push(
          `<g transform="rotate(${j * 120} 280 145)"><g class="sword244"><path d="M280 51A94 94 0 0 0 186 145" fill="none" stroke="${blue}" opacity=".35" stroke-width="3"/><path transform="translate(280 51) scale(${v === 2 ? 1.5 : 1})" d="M-25 0L-8 -3V-9H-5V-4H17L28 0L17 4H-5V9H-8V3Z" fill="${blue}"/></g></g>`,
        )
    } else if (i === 6) {
      aim(315, 145)
      aim(400, 72)
      for (let j = 0; j < 5; j++) {
        const t = j * (v === 2 ? 0.2 : 0.3),
          y = 145 + (j - 2) * 6
        path('M58 ' + y + ' L315 145', t, 0.7, blue, 2)
        if (v === 1)
          path(
            'M315 145Q395 ' + (139 + j * 5) + ' 400 72',
            t + 0.7,
            0.4,
            rust,
            2,
          )
      }
    } else if (i === 8) {
      const r = v === 2 ? 117 : 84
      ring(347, 152, r)
      aim(302, 123)
      aim(375, 180)
      aim(446, 150)
      for (let wave = 0; wave < (v === 1 ? 3 : 1); wave++)
        for (let j = 0; j < 14; j++) {
          const a = j * 2.4 + wave,
            b = Math.sqrt((j + 0.5) / 14) * r,
            x = 347 + Math.sin(a) * b,
            y = 152 + Math.cos(a) * b
          path(
            'M' + (x - 25) + ' ' + (y - 42) + 'l25 42l-8 -3m8 3l1 -9',
            wave * 0.6 + j * 0.012,
            0.35,
            blue,
            v === 2 ? 4 : 2,
          )
        }
    } else if (i === 2 || i === 4) {
      ring(382, 145, 86, i === 4 ? rust : blue)
      aim(414, 165)
      aim(358, 112)
      path('M58 145Q208 12 382 145', 0, 0.9)
      path('M382 59a86 86 0 1 1 -1 0', 0.9, 0.65, i === 4 ? rust : blue)
    } else {
      px = 280
      ring(px, py, 85)
      if (i === 3)
        path('M280 70L342 92 Q344 183 280 220Q216 183 218 92Z', 0, 1.5)
      else
        for (const x of [240, 280, 320])
          path('M' + x + ' 184v-76l-14 14m14 -14l14 14', (x - 240) / 120, 0.6)
    }
    return `<svg viewBox="0 0 560 290" role="img" aria-label="${skillName244(i)}机制示意"><g stroke="#bbb" opacity=".24">${Array.from({ length: 13 }, (_, j) => '<path d="M' + (40 + j * 40) + ' 20v250"/>').join('')}${Array.from({ length: 7 }, (_, j) => '<path d="M20 ' + (25 + j * 40) + 'h520"/>').join('')}</g>${svg.join('')}${paths.join('')}${targets.join('')}<circle cx="${px}" cy="${py}" r="13" fill="${blue}"/><path d="M${px - 3} ${py - 5}l8 5 -8 5" fill="none" stroke="white" stroke-width="2"/></svg>`
  }
  function setupDesigner244(q, put, bind) {
    let i = 7,
      v = 1,
      e = 1
    const echo = q('echo244')
    function display() {
      const hasEcho = i === 7 && echo.checked
      const variant = variants244(i)[v - 1]
      let note = e ? '增加' + elements244[e] + '附魔伤害。' : '不添加学派附魔。'
      if (i === 3)
        note = e
          ? '额外提供' + elements244[e] + '抗性。'
          : '保留护盾与护甲增益。'
      if (i === 5)
        note = e
          ? '为普通近战攻击和斩切波附加' + elements244[e] + '伤害。'
          : '保留攻速与暴击增益。'
      if (i === 4) note = '固定火焰，手部装备不改变该技能的学派。'
      const data = [
        ['技能本体', skillName244(i), skillIntro244[i][0]],
        [
          '技能变异',
          variant ? variant[0] : '基础形态',
          variant ? variant[1] : '保留技能本体的行为。',
        ],
        ['学派附魔', elements244[e], note],
      ]
      if (i === 7)
        data.push([
          '传奇威能',
          hasEcho ? '回响' : '未启用',
          hasEcho
            ? '主箭与分裂箭均可碰墙弹射，未撞墙则在射程尽头折返。最多弹射 3 次，弹射后伤害为原来的 80%。图中仅示意首次弹射。'
            : '箭矢不会因技能树分裂而获得回响。',
        ])
      put(
        'pickResult244',
        table243(['来源', '当前选择', '作用'], data) +
          '<p>能否触发元素反应，还取决于目标已有的状态和本次攻击的命中条件。</p>',
      )
      put(
        'stage244',
        `<small>${hero244(i)}的${skillName244(i)}（${variant ? variant[0] : '基础形态'}）${hasEcho ? ' ＋ 回响' : ''}</small>${visual244(i, v, hasEcho)}<div class="legends"><span>● 施放者</span>${[3, 5].includes(i) ? '' : '<span>◎ 目标</span>'}${hasEcho ? '<span>━ 首次回弹</span>' : i === 6 && v === 1 ? '<span>━ 弹射</span>' : ''}</div>`,
      )
    }
    function skill(n, initial = false) {
      i = n
      v = initial ? 1 : 0
      e = i === 4 ? 1 : 0
      echo.checked = initial
      echo.disabled = i !== 7
      q('pickPower244').hidden = i !== 7
      const opts = variants244(i)
      put(
        'pickBranch244',
        opts.length
          ? '<small>技能树变异</small>' +
              tabs244('chooseBranch244', ['基础', ...opts.map((r) => r[0])], v)
          : '<p>该技能无变异分支。</p>',
      )
      if (opts.length)
        bind(
          'chooseBranch244',
          (n) => {
            v = n
            display()
          },
          v,
        )
      put(
        'pickSchool244',
        i === 4
          ? '<p>学派固定为火焰</p>'
          : '<small>学派来自' +
              slot244(i) +
              '装备</small>' +
              tabs244('chooseSchool244', elements244, e),
      )
      if (i !== 4)
        bind(
          'chooseSchool244',
          (n) => {
            e = n
            display()
          },
          e,
        )
      display()
    }
    function role(initial) {
      const idx = +q('role244').value ? [6, 7, 8] : [0, 1, 2, 3, 4, 5]
      put(
        'pickSkill244',
        idx
          .map((n) => `<option value="${n}">${skillName244(n)}</option>`)
          .join(''),
      )
      q('pickSkill244').value = initial ? 7 : idx[0]
      skill(+q('pickSkill244').value, initial)
    }
    q('role244').onchange = () => role(false)
    q('pickSkill244').onchange = () => skill(+q('pickSkill244').value)
    echo.onchange = display
    q('replay244').onclick = display
    role(true)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            display()
            observer.disconnect()
          }
        },
        { threshold: 0.25 },
      )
      observer.observe(q('stage244'))
    }
  }
  init244()

  viewer({})
}
