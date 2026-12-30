import config243 from '../../data/tmode/balance.json'
export const defaults243 = {
  upgrade: 0,
  offup: 0,
  olow: 20,
  ohigh: 30,
  ofirelo: 0,
  ofirehi: 0,
  tough: 0,
  health: 1000,
  affix: 0,
  xaffix: 100,
  lv: 5,
  rank: 1,
  str: 10,
  dex: 10,
  int: 10,
  faith: 10,
  low: 35,
  high: 52,
  firelo: 15,
  firehi: 22,
  plus: 0,
  fireplus: 0,
  critplus: 0,
  vulplus: 0,
  multi: 100,
  armor: 100,
  mr: 80,
  slashres: 10,
  fireres: 20,
  block: 0,
  shield: 0,
  strength: 0,
}
export const presets243 = [
  ['单手剑', 'C', 'C'],
  ['单手斧', 'B', 'D'],
  ['打刀', 'D', 'B'],
  ['双手斧', 'A', '无'],
  ['匕首', '无', 'A'],
]
export type Inputs = typeof defaults243 & {
  weapon: number
  offweapon: number
  off: boolean
  crit: boolean
  vul: boolean
  ench: boolean
  dodge: boolean
}
export function simulate243(x: Inputs) {
  const { grades, K, curves, rules: r, ranks: t } = config243
  const i = x.rank - 1
  const m = 1 + (grades[1].C * (curves[2][x.int] + curves[3][x.faith])) / K[1]
  function hand(
    preset: number,
    level: number,
    weight: number,
    physical: number[],
    fire: number[],
  ) {
    const [, a, b] = presets243[preset]
    const p =
      1 +
      (((grades[0] as Record<string, number>)[a] ?? 0) * curves[0][x.str] +
        ((grades[0] as Record<string, number>)[b] ?? 0) * curves[1][x.dex]) /
        K[0]
    const factor = config243.upgrade[level] * weight
    return {
      p,
      factor,
      physical: physical.map((v) => v * p * factor),
      fire: fire.map((v) => v * m * factor),
    }
  }
  const main = hand(
    x.weapon,
    x.upgrade,
    1,
    [x.low, x.high],
    [x.firelo, x.firehi],
  )
  const off = hand(
    x.offweapon || 0,
    x.offup,
    x.off ? config243.offhand : 0,
    [x.olow, x.ohigh],
    [x.ofirelo, x.ofirehi],
  )
  const merge = (key: 'physical' | 'fire') =>
    main[key].map((v, j) => v + off[key][j])
  const physical = merge('physical'),
    fire = merge('fire')
  const avg = (v: number[]) => (v[0] + v[1]) / 2
  const ad = avg(physical),
    ap = avg(fire)
  const affixFactor = 1 + config243.rate * x.upgrade
  const en = x.ench ? t.Element[i] + ap * t.AP[i] : 0
  const k = r.defense_k + x.lv * r.defense_k_per_attacker_level
  const cv =
    (x.crit ? r.base_critical_multiplier : 1) *
    (x.vul ? r.base_vulnerable_multiplier : 1)
  const X = (x.multi / 100) * (1 + (x.xaffix / 100 - 1) * affixFactor),
    B = x.dodge ? 0 : 1 - x.block / 100
  const channel = (raw: number[], inc: number, def: number, res: number) => {
    const A = (inc + (x.crit ? x.critplus : 0) + (x.vul ? x.vulplus : 0)) / 100
    const R =
      (k / (k + def)) * (1 - Math.min(r.maximum_type_resistance, res / 100))
    const boosted = raw.map((v) => v * (1 + A) * X * cv)
    return { raw, A, R, boosted, final: boosted.map((v) => v * R * B) }
  }
  const s = channel(
    physical.map((v) => t.Base[i] + v * t.AD[i]),
    x.plus + x.affix * affixFactor,
    x.armor,
    x.slashres,
  )
  const f = channel(
    fire.map((v) => v * t.AD[i] + en),
    x.fireplus,
    x.mr,
    x.fireres,
  )
  const sum = s.final.map((v, j) => v + f.final[j]),
    absorb = x.shield * (1 + x.strength / 100)
  const afterShield = sum.map((v) => Math.max(0, v - absorb))
  const tough = afterShield.map((v) => Math.min(x.tough, v))
  return {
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
    tough,
    hp: afterShield.map((v) => Math.min(x.health, Math.max(0, v - x.tough))),
    used: sum.map((v) => Math.min(x.shield, v / (1 + x.strength / 100))),
  }
}
