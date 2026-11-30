export const MEDIA_TYPES = [
  { id: 'all', label: '全部作品', short: '全部' },
  { id: 'image', label: '图像', short: '图像' },
  { id: 'video', label: '影像', short: '影像' },
  { id: 'audio', label: '声音', short: '声音' },
  { id: '3d', label: '3D', short: '3D' },
  { id: 'text', label: '文字', short: '文字' },
  { id: 'code', label: '代码', short: '代码' },
];

export const STARTER_WORKS = [
  {
    id: 'w-001', title: 'The shape of silence', creator: 'Mira Sol', handle: '@mira.sol', type: 'image',
    model: 'Midjourney · v7', prompt: 'A monumental translucent red glass sculpture floating in a quiet midnight sea, editorial art direction, deep grain, cinematic long exposure, a single point of warm light.',
    description: '把安静做成有重量的东西。玻璃、海面与一束几乎要熄灭的光。', likes: 1284, variant: 'silence', featured: true, date: '2026-11-28', tags: ['超现实', '电影感', '玻璃'],
  },
  {
    id: 'w-002', title: 'A quiet collision', creator: 'Noah / Studio N', handle: '@studion', type: 'video',
    model: 'Runway · Gen-4', prompt: 'A slow-motion collision between two clouds of colored pigment underwater, macro lens, tactile film grain, suspended particles, no hard cuts.',
    description: '两团颜色在水下相遇，像两个平行宇宙突然决定握手。', likes: 956, variant: 'collision', featured: true, date: '2026-11-27', duration: '00:18', tags: ['动态影像', '流体', '实验'],
  },
  {
    id: 'w-003', title: 'SILT / field notes 01', creator: 'Ari K.', handle: '@ari.wav', type: 'audio',
    model: 'Suno · v5', prompt: 'An ambient soundscape made from imagined underwater field recordings, soft tape hiss, distant bells, granular textures, slowly shifting from darkness into light.',
    description: '一封从海底寄来的声音明信片。戴上耳机，让它慢慢展开。', likes: 683, variant: 'silt', featured: false, date: '2026-11-26', duration: '02:41', tags: ['氛围', '声景', '合成器'],
  },
  {
    id: 'w-004', title: 'Object 04: Halo', creator: 'Xela Forms', handle: '@xela.forms', type: '3d',
    model: 'Spline AI', prompt: 'A chrome and porcelain kinetic sculpture, impossible loop, soft studio lighting, pale acid green reflection, floating in a seamless black room.',
    description: '一个无法被现实几何解释的循环体。光线沿着边界缓慢移动。', likes: 1230, variant: 'halo', featured: true, date: '2026-11-25', tags: ['雕塑', '铬', '可交互'],
  },
  {
    id: 'w-005', title: 'After the last garden', creator: 'Lumen 04', handle: '@lumen.04', type: 'text',
    model: 'Claude · Sonnet', prompt: 'Write a 160-word speculative microfiction about a city that grows one final garden. Avoid dystopian clichés; make the ending tender, specific, and quietly hopeful.',
    description: '城市把最后一块土地留给了花。后来，人们开始忘记谁先提出这个主意。', likes: 431, variant: 'garden', featured: false, date: '2026-11-24', tags: ['微小说', '未来', '温柔'],
    excerpt: '最后一座花园没有围墙。\n\n人们每天经过它，起初只是为了抄近路。后来有人留下了一把椅子，再后来，椅子旁边多出一只搪瓷杯。\n\n没有人记得第一朵花是什么时候开的。',
  },
  {
    id: 'w-006', title: 'Orbit / generative study', creator: 'Koto Studio', handle: '@koto.codes', type: 'code',
    model: 'Claude Code', prompt: 'Build a generative orbital system in canvas. Use seeded randomness, 3 depth layers, pointer-reactive parallax, reduced-motion support, and a restrained black / acid palette.',
    description: '一段会呼吸的轨道系统。随机数有种子，所以每次打开都能回到同一片宇宙。', likes: 791, variant: 'orbit', featured: true, date: '2026-11-23', tags: ['Creative coding', 'Canvas', '开源'],
    language: 'JSX',
  },
  {
    id: 'w-007', title: 'Soft ruin / study 08', creator: 'Mira Sol', handle: '@mira.sol', type: 'image',
    model: 'Flux.1 Kontext', prompt: 'An abandoned brutalist greenhouse reclaimed by oversized soft pink flowers, hazy morning sunlight, architectural photography, tactile 35mm texture.',
    description: '混凝土没有消失，它只是学会了和花一起生活。', likes: 542, variant: 'ruin', featured: false, date: '2026-11-22', tags: ['建筑', '植物', '柔光'],
  },
  {
    id: 'w-008', title: 'SIGNAL / 0007', creator: 'Ari K.', handle: '@ari.wav', type: 'audio',
    model: 'Udio · 2.2', prompt: 'A 90-second instrumental from a radio station on a distant planet: modular synth, brushed metal percussion, one recurring three-note motif, no vocals.',
    description: '来自一颗尚未命名的行星的夜间广播。', likes: 319, variant: 'signal', featured: false, date: '2026-11-21', duration: '01:32', tags: ['电子', '器乐', '太空'],
  },
  {
    id: 'w-009', title: 'A room for the moon', creator: 'Studio N', handle: '@studion', type: 'video',
    model: 'Kling · 2.6', prompt: 'A miniature room built around a glowing moon, camera slowly orbits the diorama, visible paper texture, soft shadows, magical realism, 12 seconds.',
    description: '把月亮放进房间以后，夜晚就有了可以坐下来的地方。', likes: 870, variant: 'moonroom', featured: false, date: '2026-11-20', duration: '00:12', tags: ['微缩', '梦境', '定格感'],
  },
  {
    id: 'w-010', title: 'Moss / material library', creator: 'Xela Forms', handle: '@xela.forms', type: '3d',
    model: 'Meshy · 5', prompt: 'A set of tactile material studies: moss-covered stone, translucent amber resin, brushed aluminum. Neutral gallery lighting, turntable render.',
    description: '三种材质，三种时间。可旋转查看表面的微小变化。', likes: 612, variant: 'moss', featured: false, date: '2026-11-19', tags: ['材质研究', '自然', '渲染'],
  },
  {
    id: 'w-011', title: 'Notes on becoming', creator: 'Lumen 04', handle: '@lumen.04', type: 'text',
    model: 'Gemini · 2.5 Pro', prompt: 'Write a short prose poem about becoming someone new without abandoning your past self. Use images of weather and handwritten maps. Under 120 words.',
    description: '关于变化的一页短笺。', likes: 284, variant: 'becoming', featured: false, date: '2026-11-18', tags: ['诗歌', '自我', '片段'],
    excerpt: '我没有离开旧的自己。\n\n只是把那张画错的地图折起来，放进了口袋。天气转晴的时候，纸边缘透出一点蓝。',
  },
  {
    id: 'w-012', title: 'Tidal type / variable font', creator: 'Koto Studio', handle: '@koto.codes', type: 'code',
    model: 'Cursor · Composer', prompt: 'Create an interactive variable type specimen. Letters gently deform like a tide when the pointer moves, with keyboard-accessible controls and a responsive layout.',
    description: '字母在鼠标附近像水一样偏移。一个关于字体和潮汐的互动实验。', likes: 455, variant: 'tidal', featured: false, date: '2026-11-17', tags: ['Typography', '交互', '实验'],
    language: 'CSS / JS',
  },
];
