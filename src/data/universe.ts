import type { SketchKind } from '../components/Sketch'

export const regions = [
  { id: 'me', title: 'the human', chinese: '关于我', note: 'a face behind the thoughts', icon: 'camera', x: 25, y: 27 },
  { id: 'cat', title: 'Jessica the cat', chinese: '猫占领的地方', note: 'clearly, this is the priority', icon: 'cat', x: 69, y: 25 },
  { id: 'life', title: 'little joys', chinese: '快乐发生区', note: 'things I do just because', icon: 'play', x: 18, y: 61 },
  { id: 'ideas', title: 'in progress', chinese: '正在思考', note: 'AI, products & open questions', icon: 'idea', x: 49, y: 48 },
  { id: 'work', title: 'things I build', chinese: '认真做事区', note: 'a little more left-brained', icon: 'work', x: 79, y: 59 },
  { id: 'wonder', title: 'what if…', chinese: '不明活动区', note: 'please leave logic at the door', icon: 'planet', x: 48, y: 83 },
] satisfies { id: string; title: string; chinese: string; note: string; icon: SketchKind; x: number; y: number }[]

export type RegionId = typeof regions[number]['id']
export type Place = 'home' | 'mind' | 'contact' | RegionId
export const validPlaces = ['home', 'mind', 'contact', ...regions.map(region => region.id)]
export const hobbies = [
  { id: 'travel', label: 'Travel', chinese: '去别处看看', icon: 'travel' },
  { id: 'puzzle', label: 'Puzzles', chinese: '一片一片，慢慢来', icon: 'puzzle' },
  { id: 'lego', label: 'LEGO', chinese: '用双手搭一个世界', icon: 'play' },
  { id: 'dive', label: 'Diving', chinese: '在水面以下', icon: 'dive' },
  { id: 'craft', label: 'Handmade', chinese: '把想法变成实物', icon: 'craft' },
] satisfies { id: string; label: string; chinese: string; icon: SketchKind }[]
