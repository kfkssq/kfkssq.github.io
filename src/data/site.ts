export const title = 'The Most Overrated Dungeon Ever'
export const work = '/works/tmode/'
export const chapters = [
  { id: 'overview', name: '作品概览', path: work },
  { id: 'build', name: '属性与装备', path: work + 'attributes/' },
  { id: 'gear', name: '技能与学派', path: work + 'skills/' },
  { id: 'dungeon', name: '战斗与地牢', path: work + 'combat/' },
  { id: 'project', name: '项目资料', path: work + 'project/' },
  { id: 'archive', name: '作品档案', path: work + 'archive/' },
] as const
export type Chapter = (typeof chapters)[number]['id']
