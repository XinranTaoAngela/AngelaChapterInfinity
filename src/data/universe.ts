import type { SketchKind } from '../components/Sketch'

export const regions = [
  { id: 'work', title: 'work experience', chinese: '认真做事区', note: 'experience, education, papers & skills', icon: 'work', x: 50, y: 45 },
  { id: 'ideas', title: 'ideas in progress', chinese: '正在思考', note: 'AI, products & open questions', icon: 'idea', x: 77, y: 69 },
  { id: 'me', title: 'the human', chinese: '关于我', note: 'a face behind the thoughts', icon: 'camera', x: 20, y: 25 },
  { id: 'cat', title: 'Jessica the cat', chinese: '猫占领的地方', note: 'a tiny companion', icon: 'cat', x: 82, y: 24 },
  { id: 'life', title: 'little joys', chinese: '快乐发生区', note: 'things I do just because', icon: 'play', x: 20, y: 70 },
  { id: 'wonder', title: 'what if…', chinese: '不明活动区', note: 'please leave logic at the door', icon: 'planet', x: 49, y: 85 },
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
