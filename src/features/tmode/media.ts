import records from '../../data/tmode/media.json'
type Entry = [string, string, string, string, string, number]
export const items: Entry[] = records.map((r) => [
  r.id,
  r.category,
  r.title,
  r.origin,
  '/' + r.thumb,
  r.duration,
])
export const media: Record<string, string> = Object.fromEntries(
  records.map((r) => [r.id, '/' + r.file]),
)
export const preview249: Record<string, string> = Object.fromEntries(
  records.filter((r) => r.preview).map((r) => [r.id, '/' + r.preview]),
)
for (let i = 0; i < 4; i++)
  media['step245' + i] = '/combat245/step' + i + '.jpg'
export const index248 = new Map(items.map((row) => [row[0], row]))
export const origin249: Record<string, string> = {
  V02: '测试截图对照',
  V11: '测试截图对照',
  V03: '测试关卡脚本命中',
  V04: '测试关卡脚本命中',
  V07: '测试录像含接口施放',
  V08: '测试录像含接口施放',
  V14: '测试录像含接口施放',
}

for (const [key, , , source] of items) {
  const labels: Record<string, string> = {
    接口施放: '接口施放测试',
    脚本命中: '脚本命中测试',
    模拟输入: '模拟输入测试',
    地牢测试录像: '地牢测试录像',
  }
  const label = labels[source]
  if (label) origin249[key] = label
}
Object.assign(origin249, {
  VEcho: '临时装备快照与接口施放',
  VSchools: '换装测试，含脚本施放',
  VCamp: '地牢测试，脚本触发死亡',
  VClear: '地牢测试，脚本施加伤害',
  VGuard: '模拟输入与受击测试',
  VSwap: '换装测试，脚本施毒与施放',
  VHall: '主地牢测试取景',
})
export const sources248 = ['游戏实机', '机制测试', '编辑器']
export const source248 = (k: string) =>
  k === '实机' ? sources248[0] : k === '编辑器' ? sources248[2] : sources248[1]
export const label248 = (k: string) =>
  (
    ({
      截图串联: '测试截图对照',
      图文与实录: '测试图文与录像',
      连续测试: '连续命中测试',
      地牢测试: '地牢测试',
      手录测试: '手动测试',
    }) as Record<string, string>
  )[k] || source248(k)
