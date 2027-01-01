export interface LatLngPoint {
  lat: number
  lng: number
  name: string
}

export interface RouteLegRef {
  id: string
  reverse?: boolean
}

export interface RouteDay {
  dayNumber: number
  title: string
  fromName: string
  toName: string
  fromCoord: LatLngPoint
  toCoord: LatLngPoint
  viaCoord?: LatLngPoint
  distanceKm: number
  elevationGainM: number
  legs: RouteLegRef[]
  stayStopId: string
  coastalNote?: string
  inlandDetourReason?: string
  splitAdvice?: string
  highlights: string[]
  pitfalls: string[]
  supplyWarning?: string
}

export interface RoutePlan {
  days: number
  label: string
  summary: string
  items: RouteDay[]
}

export interface HainanRoute {
  id: string
  name: string
  shortName: string
  direction: string
  totalDistanceKm: number
  officialRefNote: string
  difficulty: '休闲入门' | '经典进阶' | '爬坡挑战' | '硬核全能'
  summary: string
  defaultDays: number
  dayOptions: number[]
  plans: Record<number, RoutePlan>
}

export interface OfficialStation {
  id: string
  name: string
  city: string
  kind: '官方起点' | '旅游驿站' | '观景地标'
  lat: number
  lng: number
  note: string
}

export interface SafetyPitfall {
  id: string
  title: string
  level: '高危' | '注意' | '贴士'
  detail: string
}

export const OFFICIAL_START: LatLngPoint & { address: string } = {
  name: '新海港广场（官方 0km 起点）',
  address: '海口市秀英区粤海大道2号新海港码头客运枢纽站东北侧',
  lat: 20.046,
  lng: 110.148
}

export const DAY_COLORS: string[] = [
  '#38bdf8', // sky
  '#818cf8', // indigo
  '#a78bfa', // violet
  '#fb7185', // rose
  '#fb923c', // orange
  '#facc15', // amber
  '#4ade80', // green
  '#2dd4bf', // teal
  '#f472b6', // pink
  '#60a5fa', // blue
  '#c084fc', // purple
  '#34d399', // emerald
  '#fbbf24', // gold
  '#f87171'  // red
]

export const OFFICIAL_STATIONS: OfficialStation[] = [
  { id: 'st-0km', name: '新海港广场（0km 起点）', city: '海口', kind: '官方起点', lat: 20.046, lng: 110.148, note: '海南环岛旅游公路官方零公里起点与起讫点标石所在地' },
  { id: 'st-donggang', name: '东港觅古驿站', city: '海口', kind: '旅游驿站', lat: 20.015, lng: 110.482, note: '紧邻江东新区与东寨港生态片区' },
  { id: 'st-qiaotou', name: '薯香桥头驿站', city: '澄迈', kind: '旅游驿站', lat: 19.972, lng: 109.855, note: '澄迈桥头地瓜产区特色驿站' },
  { id: 'st-caiqiao', name: '彩桥遗梦驿站', city: '临高', kind: '旅游驿站', lat: 19.955, lng: 109.622, note: '临高沿海古渔村风貌观景节点' },
  { id: 'st-huoshan', name: '火山海岸驿站', city: '儋州', kind: '旅游驿站', lat: 19.863, lng: 109.266, note: '峨蔓火山岩海岸线核心打卡点' },
  { id: 'st-daner', name: '儋耳追光驿站', city: '儋州', kind: '旅游驿站', lat: 19.566, lng: 109.146, note: '首批重点驿站，主打西部落日与古盐田周边风光' },
  { id: 'st-haiwei', name: '海尾守望驿站', city: '昌江', kind: '旅游驿站', lat: 19.442, lng: 108.842, note: '衔接海尾湿地公园与棋子湾的补给驿站' },
  { id: 'st-qizi', name: '闲敲棋子驿站', city: '昌江', kind: '旅游驿站', lat: 19.361, lng: 108.778, note: '棋子湾畔特色驿站，日落景观绝佳' },
  { id: 'st-jinyue', name: '金月彩霞驿站', city: '东方', kind: '旅游驿站', lat: 18.885, lng: 108.648, note: '位于东方南部沿海黄金落日带' },
  { id: 'st-yingge', name: '莺歌踏浪驿站', city: '乐东', kind: '旅游驿站', lat: 18.5085, lng: 108.6915, note: '首批重点“超级”驿站，盐田湿地与波浪形地标建筑' },
  { id: 'st-yazhou', name: '崖州红韵驿站', city: '三亚', kind: '旅游驿站', lat: 18.356, lng: 109.168, note: '毗邻崖州古城，串联西线与三亚湾' },
  { id: 'st-haitang', name: '海棠花语驿站', city: '三亚', kind: '旅游驿站', lat: 18.368, lng: 109.756, note: '海棠湾滨海休闲节点' },
  { id: 'st-xiangshui', name: '春澜香水驿站', city: '陵水', kind: '旅游驿站', lat: 18.5582, lng: 110.1235, note: '香水湾观景台旁，可远眺分界洲岛与牛岭' },
  { id: 'st-riyue', name: '日月逐浪驿站', city: '万宁', kind: '旅游驿站', lat: 18.6215, lng: 110.219, note: '依托日月湾冲浪胜地，东线人气最高驿站之一' },
  { id: 'st-shanqin', name: '山钦蓝梦驿站', city: '万宁', kind: '旅游驿站', lat: 18.888, lng: 110.506, note: '靠近山钦湾黑礁石与燕子洞海蚀奇观' },
  { id: 'st-yudai', name: '流金玉带驿站', city: '琼海', kind: '旅游驿站', lat: 19.1415, lng: 110.5865, note: '博鳌玉带滩南侧滨海驿站' },
  { id: 'st-tanmen', name: '鱼跃潭门驿站', city: '琼海', kind: '旅游驿站', lat: 19.236, lng: 110.614, note: '潭门渔港南海渔文化特色节点' },
  { id: 'st-longlou', name: '龙楼揽月驿站', city: '文昌', kind: '旅游驿站', lat: 19.654, lng: 110.975, note: '文昌航天发射场所在片区特色驿站' },
  { id: 'st-mulan', name: '木兰波光驿站', city: '文昌', kind: '旅游驿站', lat: 20.132, lng: 110.695, note: '海南岛最北端木兰湾灯塔风车海岸' }
]

export const SAFETY_PITFALLS: SafetyPitfall[] = [
  {
    id: 'g98',
    title: '严禁误入 G98 海南环岛高速',
    level: '高危',
    detail: '虽然海南高速不设收费站，但 G98 全线对自行车禁行且车速极快、几乎看不到海。高德/百度导航务必选择「骑行模式」或开启「不走高速」，并按当日节点分段导航。'
  },
  {
    id: 'shiji',
    title: '海口世纪大桥自行车通行受限与强横风',
    level: '高危',
    detail: '世纪大桥坡陡风大且非机动车道通行规定存在调整风险，如海口市区跨甸请优先走人民桥或按交警指引绕行；新海港广场出发向西直接沿滨海大道骑行无需经过世纪大桥。'
  },
  {
    id: 'supply-gap',
    title: '西南海岸与雨林段补给空白',
    level: '注意',
    detail: '东方感恩角→利章港→岭头港→龙沐湾（~45km）、月亮湾→木兰湾（~30km）、阿陀岭（~35km）及尖峰岭→霸王岭（~45km）商铺极少，务必在上一个大镇灌满水壶并备能量胶。'
  },
  {
    id: 'night',
    title: '严禁夜骑（无路灯村道与碎石风险）',
    level: '高危',
    detail: '环岛旅游公路多段穿过乡镇与海堤，夜间缺乏路灯且常有电动车逆行、流浪犬与碎石。建议 07:00–07:30 出发，17:00 前抵达住宿点；日落前务必收车。'
  },
  {
    id: 'rainforest',
    title: '雨林湿滑、长下坡刹车热衰减与蚊虫',
    level: '注意',
    detail: '中线五指山/阿陀岭及环热带雨林公路坡陡弯急，雨后路面极易打滑。下坡前检查刹车皮/来令片，点刹控速勿长拖刹车；备防风衣应对山区温差与强降雨。'
  },
  {
    id: 'monsoon',
    title: '季节风向策略（11月–次年4月东北季风）',
    level: '贴士',
    detail: '冬季环岛西进东出（逆时针）通常西线顺风/偏顺风，东线北上顶风明显，挑战感强；若想轻松顺风体验，可考虑东进西出或将东线南下作为主力。'
  }
]

const P = {
  haikou: { lat: 20.046, lng: 110.148, name: '新海港广场（0km起点）' },
  lingao: { lat: 20.008, lng: 109.713, name: '临高角/调楼镇' },
  yangpu: { lat: 19.708, lng: 109.188, name: '洋浦千年古盐田' },
  qiziwan: { lat: 19.357, lng: 108.77, name: '昌江棋子湾' },
  dongfang: { lat: 19.102, lng: 108.625, name: '东方市（鱼鳞洲）' },
  longmuwan: { lat: 18.61, lng: 108.758, name: '乐东龙沐湾' },
  yinggehai: { lat: 18.514, lng: 108.698, name: '乐东莺歌海' },
  sanya: { lat: 18.258, lng: 109.495, name: '三亚湾' },
  lingshui: { lat: 18.508, lng: 110.036, name: '陵水县城' },
  xinglong: { lat: 18.738, lng: 110.211, name: '万宁兴隆镇' },
  boao: { lat: 19.158, lng: 110.585, name: '琼海博鳌镇' },
  longlou: { lat: 19.654, lng: 110.975, name: '文昌龙楼镇' },
  mulanwan: { lat: 20.155, lng: 110.684, name: '文昌木兰湾' },
  puqian: { lat: 20.025, lng: 110.579, name: '文昌铺前镇' },
  tunchang: { lat: 19.352, lng: 110.103, name: '屯昌县城' },
  qiongzhong: { lat: 19.035, lng: 109.839, name: '琼中营根镇' },
  wuzhishan: { lat: 18.775, lng: 109.517, name: '五指山市' },
  baoting: { lat: 18.636, lng: 109.702, name: '保亭县城' },
  jianfengling: { lat: 18.708, lng: 108.842, name: '乐东尖峰岭' },
  bawangling: { lat: 19.122, lng: 109.086, name: '昌江霸王岭' },
  baisha: { lat: 19.225, lng: 109.452, name: '白沙牙叉镇' },
  ganenjiao: { lat: 18.854, lng: 108.645, name: '感恩角/利章港沿海线' },
  shimeiwan: { lat: 18.665, lng: 110.289, name: '石梅湾/日月湾' },
  mulanVia: { lat: 20.155, lng: 110.684, name: '木兰湾灯塔' }
}

// ---------- Route 1: 西进东出（全岛环线）----------
// 10-day exact distances matching spec: 74 / 97 / 91 / 133 / 108 / 88 / 87 / 54 / 97 / 160 = 989 km
const w2e10: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 临高角',
    fromName: '海口 · 新海港广场（0km起点）',
    toName: '临高（调楼镇/县城）',
    fromCoord: P.haikou,
    toCoord: P.lingao,
    distanceKm: 74,
    elevationGainM: 220,
    legs: [{ id: 'haikou-lingao' }],
    stayStopId: 'lingao',
    coastalNote: '从官方零公里起点出发，经澄迈老城/桥头沿海公路直达临高角，全程避开世纪大桥与 G98。',
    highlights: ['新海港广场 0km 标石打卡', '薯香桥头驿站', '临高角灯塔落日'],
    pitfalls: ['出城阶段大车较多', '切勿被导航带入 G98 高速']
  },
  {
    dayNumber: 2,
    title: '临高角 → 洋浦古盐田/海花岛',
    fromName: '临高角',
    toName: '洋浦 / 海花岛',
    fromCoord: P.lingao,
    toCoord: P.yangpu,
    distanceKm: 97,
    elevationGainM: 310,
    legs: [{ id: 'lingao-yangpu' }],
    stayStopId: 'yangpu',
    coastalNote: '经光村银滩、峨蔓火山海岸、龙门激浪至洋浦千年古盐田。',
    highlights: ['火山海岸驿站', '龙门激浪海蚀崖', '洋浦千年古盐田倒影'],
    pitfalls: ['礁石区禁穿锁鞋攀爬', '部分村道接驳偶有碎石']
  },
  {
    dayNumber: 3,
    title: '洋浦 → 昌江棋子湾',
    fromName: '洋浦 / 海花岛',
    toName: '昌江棋子湾',
    fromCoord: P.yangpu,
    toCoord: P.qiziwan,
    distanceKm: 91,
    elevationGainM: 280,
    legs: [{ id: 'yangpu-qiziwan' }],
    stayStopId: 'qiziwan',
    coastalNote: '穿过儋耳追光驿站、海尾国家湿地公园与海岛 7 号彩虹路。',
    highlights: ['儋耳追光驿站', '海岛 7 号彩虹路', '棋子湾黑色礁石落日'],
    pitfalls: ['海尾→棋子湾约 25km 商铺稀少'],
    supplyWarning: '海尾镇离开后务必补足 1.5L 水再前往棋子湾'
  },
  {
    dayNumber: 4,
    title: '棋子湾 → 东方鱼鳞洲 → 莺歌海',
    fromName: '昌江棋子湾',
    toName: '乐东莺歌海',
    fromCoord: P.qiziwan,
    toCoord: P.yinggehai,
    viaCoord: P.ganenjiao,
    distanceKm: 133,
    elevationGainM: 360,
    legs: [{ id: 'qiziwan-dongfang' }, { id: 'dongfang-longmuwan' }, { id: 'longmuwan-yinggehai' }],
    stayStopId: 'yinggehai',
    coastalNote: '沿海优先：东方鱼鳞洲→感恩角→利章港→岭头港→龙沐湾走滨海旅游公路，不绕内陆 G225。',
    splitAdvice: '偏长路段（133 km）· 建议拆分：方案A 住东方（55 + 78 km，商超车店齐全）｜方案B 住龙沐湾（119 + 14 km，直面落日海滩）。',
    highlights: ['东方鱼鳞洲风车灯塔', '感恩角/利章港原生态渔港', '龙沐湾与莺歌踏浪驿站'],
    pitfalls: ['西南段风大暴晒', '莺歌海旅社少且收餐早'],
    supplyWarning: '东方八所镇为最后大补给城市，感恩角→龙沐湾约 45km 几乎无商铺，备足 2L 水。'
  },
  {
    dayNumber: 5,
    title: '莺歌海 → 崖州古城 → 三亚湾',
    fromName: '乐东莺歌海',
    toName: '三亚湾',
    fromCoord: P.yinggehai,
    toCoord: P.sanya,
    distanceKm: 108,
    elevationGainM: 330,
    legs: [{ id: 'yinggehai-sanya' }],
    stayStopId: 'sanya',
    inlandDetourReason: '九所→崖州段及进入三亚市区前需借道 G225/城市主干道，因沿海部分区域为盐场、港池、部队/景区管控区，无连续滨海非机动车道。',
    highlights: ['崖州古城文明门', '天涯镇蓝白小巷', '三亚湾椰梦长廊日落'],
    pitfalls: ['三亚市区车流密集注意控速', '旺季住宿价格暴涨需提前锁房']
  },
  {
    dayNumber: 6,
    title: '三亚湾 → 海棠湾 → 陵水',
    fromName: '三亚湾',
    toName: '陵水县城',
    fromCoord: P.sanya,
    toCoord: P.lingshui,
    distanceKm: 88,
    elevationGainM: 340,
    legs: [{ id: 'sanya-lingshui' }],
    stayStopId: 'lingshui',
    inlandDetourReason: '三亚市区出城→亚龙湾外围需借道城市道路/G223，因一线海湾多被度假酒店与沙滩封闭隔断。',
    highlights: ['海棠花语驿站', '清水湾自由灯塔', '陵水酸粉美食'],
    pitfalls: ['出三亚方向起伏渐多', '防晒补水不可大意']
  },
  {
    dayNumber: 7,
    title: '陵水 → 牛岭 → 日月湾/石梅湾 → 兴隆',
    fromName: '陵水县城',
    toName: '万宁兴隆镇',
    fromCoord: P.lingshui,
    toCoord: P.xinglong,
    viaCoord: P.shimeiwan,
    distanceKm: 87,
    elevationGainM: 620,
    legs: [{ id: 'lingshui-xinglong' }],
    stayStopId: 'xinglong',
    inlandDetourReason: '陵水→兴隆需翻越牛岭并切入兴隆盆地，此处山海紧逼、无平地绕行海堤路，属必须经过的经典爬坡段。',
    highlights: ['春澜香水驿站', '日月湾最美滨海 S 弯', '石梅湾凤凰九里书屋', '兴隆南洋咖啡与温泉'],
    pitfalls: ['牛岭长下坡注意控速', '日月湾午后打卡游客及汽车极多']
  },
  {
    dayNumber: 8,
    title: '兴隆 → 神州半岛/山钦湾 → 博鳌',
    fromName: '万宁兴隆镇',
    toName: '琼海博鳌镇',
    fromCoord: P.xinglong,
    toCoord: P.boao,
    distanceKm: 54,
    elevationGainM: 210,
    legs: [{ id: 'xinglong-boao' }],
    stayStopId: 'boao',
    coastalNote: '休闲短里程日，可顺道绕行神州半岛红白灯塔与山钦湾燕子洞。',
    highlights: ['神州半岛红白灯塔', '山钦蓝梦驿站', '博鳌「海的故事」'],
    pitfalls: ['神州半岛往返需增加约 10km', '注意东北季风迎风消耗']
  },
  {
    dayNumber: 9,
    title: '博鳌 → 潭门 → 清澜大桥 → 文昌龙楼',
    fromName: '琼海博鳌镇',
    toName: '文昌龙楼镇',
    fromCoord: P.boao,
    toCoord: P.longlou,
    distanceKm: 97,
    elevationGainM: 290,
    legs: [{ id: 'boao-longlou' }],
    stayStopId: 'longlou',
    coastalNote: '经鱼跃潭门驿站、清澜大桥与东郊椰林抵达航天小镇龙楼。',
    highlights: ['潭门渔港人文风光', '清澜大桥斜拉索', '东郊椰林', '龙楼揽月驿站'],
    pitfalls: ['清澜大桥侧风明显', '遇火箭发射日需提前数周订房']
  },
  {
    dayNumber: 10,
    title: '龙楼 → 木兰湾 → 铺前 → 新海港广场（闭环）',
    fromName: '文昌龙楼镇',
    toName: '海口 · 新海港广场（终点闭环）',
    fromCoord: P.longlou,
    toCoord: P.haikou,
    viaCoord: P.mulanVia,
    distanceKm: 160,
    elevationGainM: 380,
    legs: [{ id: 'longlou-mulanwan' }, { id: 'mulanwan-puqian' }, { id: 'puqian-haikou' }],
    stayStopId: 'haikou',
    coastalNote: '经石头公园、月亮湾、木兰湾灯塔风车海岸、铺前老街、海文大桥回到新海港广场 0km 起点完成全岛闭环。',
    splitAdvice: '偏长路段（160 km）· 建议拆分：方案A 住木兰湾（84 + 76 km，灯塔日出）｜方案B 住铺前（104 + 56 km，老街糟粕醋休整）。',
    highlights: ['文昌石头公园', '木兰湾灯塔与风车阵', '铺前老街糟粕醋', '海文大桥冲刺闭环'],
    pitfalls: ['月亮湾→木兰湾风力强劲', '海口回程避免强风走世纪大桥'],
    supplyWarning: '龙楼镇出城后至木兰湾补给稀疏，至少备 1.5–2L 水。'
  }
]

const w2e12: RouteDay[] = [
  ...w2e10.slice(0, 3),
  {
    dayNumber: 4,
    title: '棋子湾 → 东方鱼鳞洲（拆出轻松日）',
    fromName: '昌江棋子湾',
    toName: '东方市（八所镇）',
    fromCoord: P.qiziwan,
    toCoord: P.dongfang,
    distanceKm: 55,
    elevationGainM: 140,
    legs: [{ id: 'qiziwan-dongfang' }],
    stayStopId: 'dongfang',
    coastalNote: '拆分方案 A 前半段，下午早到东方补给修车，傍晚从容拍鱼鳞洲风车落日。',
    highlights: ['东方八所镇大补给', '鱼鳞洲风车灯塔橘子海'],
    pitfalls: ['海风大注意停稳单车']
  },
  {
    dayNumber: 5,
    title: '东方 → 感恩角 → 龙沐湾 → 莺歌海',
    fromName: '东方市（鱼鳞洲）',
    toName: '乐东莺歌海',
    fromCoord: P.dongfang,
    toCoord: P.yinggehai,
    viaCoord: P.ganenjiao,
    distanceKm: 78,
    elevationGainM: 220,
    legs: [{ id: 'dongfang-longmuwan' }, { id: 'longmuwan-yinggehai' }],
    stayStopId: 'yinggehai',
    coastalNote: '全程沿海优先走感恩角/利章港/岭头港/龙沐湾，不绕 G225。',
    highlights: ['感恩角岬角', '利章港渔船', '龙沐湾与莺歌踏浪驿站'],
    pitfalls: ['补给极少务必在东方灌满双水壶'],
    supplyWarning: '约 45km 原生态荒野沿海，无大型商超。'
  },
  { ...w2e10[4], dayNumber: 6 },
  { ...w2e10[5], dayNumber: 7 },
  { ...w2e10[6], dayNumber: 8 },
  { ...w2e10[7], dayNumber: 9 },
  { ...w2e10[8], dayNumber: 10 },
  {
    dayNumber: 11,
    title: '龙楼 → 石头公园 → 木兰湾（拆出看灯塔）',
    fromName: '文昌龙楼镇',
    toName: '文昌木兰湾',
    fromCoord: P.longlou,
    toCoord: P.mulanwan,
    distanceKm: 84,
    elevationGainM: 210,
    legs: [{ id: 'longlou-mulanwan' }],
    stayStopId: 'mulanwan',
    coastalNote: '拆分 D10 方案 A 前半段，慢逛月亮湾与木兰湾风车海岸。',
    highlights: ['石头公园', '月亮湾', '木兰波光驿站灯塔'],
    pitfalls: ['木兰湾住宿餐饮选择较少需提前订房'],
    supplyWarning: '龙楼出镇后备 1.5–2L 水。'
  },
  {
    dayNumber: 12,
    title: '木兰湾 → 铺前 → 海文大桥 → 新海港闭环',
    fromName: '文昌木兰湾',
    toName: '海口 · 新海港广场（闭环）',
    fromCoord: P.mulanwan,
    toCoord: P.haikou,
    distanceKm: 76,
    elevationGainM: 170,
    legs: [{ id: 'mulanwan-puqian' }, { id: 'puqian-haikou' }],
    stayStopId: 'haikou',
    coastalNote: '铺前老街吃糟粕醋，经海文大桥返回新海港广场完成闭环。',
    highlights: ['铺前骑楼老街', '海文大桥', '新海港 0km 闭环庆祝'],
    pitfalls: ['避开世纪大桥强横风']
  }
]

const w2e8: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 临高 → 洋浦（长日合并）',
    fromName: '新海港广场',
    toName: '洋浦 / 海花岛',
    fromCoord: P.haikou,
    toCoord: P.yangpu,
    distanceKm: 171,
    elevationGainM: 530,
    legs: [{ id: 'haikou-lingao' }, { id: 'lingao-yangpu' }],
    stayStopId: 'yangpu',
    splitAdvice: '紧凑 8 天版偏长日，体能一般建议切换 10 天或 12 天版。',
    highlights: ['新海港起点', '临高角灯塔', '洋浦古盐田'],
    pitfalls: ['切忌拖到天黑']
  },
  { ...w2e10[2], dayNumber: 2 },
  { ...w2e10[3], dayNumber: 3 },
  { ...w2e10[4], dayNumber: 4 },
  {
    dayNumber: 5,
    title: '三亚湾 → 陵水 → 日月湾 → 兴隆',
    fromName: '三亚湾',
    toName: '万宁兴隆镇',
    fromCoord: P.sanya,
    toCoord: P.xinglong,
    distanceKm: 175,
    elevationGainM: 960,
    legs: [{ id: 'sanya-lingshui' }, { id: 'lingshui-xinglong' }],
    stayStopId: 'xinglong',
    inlandDetourReason: '三亚出城借道城市干道；陵水→兴隆需翻越牛岭。',
    splitAdvice: '当日里程 175km 且含牛岭爬坡，体能消耗极大。',
    highlights: ['清水湾', '牛岭', '日月湾', '石梅湾'],
    pitfalls: ['务必清晨 06:30 前出发']
  },
  { ...w2e10[7], dayNumber: 6 },
  { ...w2e10[8], dayNumber: 7 },
  { ...w2e10[9], dayNumber: 8 }
]

const w2e14: RouteDay[] = [
  w2e12[0],
  w2e12[1],
  w2e12[2],
  w2e12[3],
  {
    dayNumber: 5,
    title: '东方 → 感恩角 → 龙沐湾（看最美落日）',
    fromName: '东方市',
    toName: '乐东龙沐湾',
    fromCoord: P.dongfang,
    toCoord: P.longmuwan,
    viaCoord: P.ganenjiao,
    distanceKm: 64,
    elevationGainM: 180,
    legs: [{ id: 'dongfang-longmuwan' }],
    stayStopId: 'longmuwan',
    coastalNote: '沿海走感恩角/利章港/岭头港直抵龙沐湾。',
    highlights: ['感恩角', '龙沐湾日落'],
    pitfalls: ['无补给荒野沿海 45km'],
    supplyWarning: '东方补足 2L 水。'
  },
  {
    dayNumber: 6,
    title: '龙沐湾 → 莺歌海 → 崖州 → 三亚湾',
    fromName: '乐东龙沐湾',
    toName: '三亚湾',
    fromCoord: P.longmuwan,
    toCoord: P.sanya,
    distanceKm: 122,
    elevationGainM: 370,
    legs: [{ id: 'longmuwan-yinggehai' }, { id: 'yinggehai-sanya' }],
    stayStopId: 'sanya',
    inlandDetourReason: '九所→崖州及进入三亚市区前需借道 G225/城市道路。',
    highlights: ['莺歌海盐场', '崖州古城', '三亚湾'],
    pitfalls: ['注意午后防晒与市区车流']
  },
  {
    dayNumber: 7,
    title: '三亚休整日（美食/鹿回头/保养车辆）',
    fromName: '三亚湾',
    toName: '三亚湾（休整）',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['鹿回头俯瞰全城', '第一市场海鲜与清补凉', '检查刹车/胎压/洗链条'],
    pitfalls: ['鹿回头景区禁骑入内']
  },
  { ...w2e10[5], dayNumber: 8 },
  { ...w2e10[6], dayNumber: 9 },
  {
    dayNumber: 10,
    title: '兴隆/万宁休整日（咖啡/冲浪）',
    fromName: '万宁兴隆',
    toName: '万宁兴隆（休整）',
    fromCoord: P.xinglong,
    toCoord: P.xinglong,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'xinglong',
    highlights: ['兴隆咖啡与植物园', '日月湾冲浪发呆'],
    pitfalls: ['周末冲浪客多需早订房']
  },
  { ...w2e10[7], dayNumber: 11 },
  { ...w2e10[8], dayNumber: 12 },
  {
    dayNumber: 13,
    title: '龙楼 → 木兰湾 → 铺前古镇',
    fromName: '文昌龙楼镇',
    toName: '文昌铺前镇',
    fromCoord: P.longlou,
    toCoord: P.puqian,
    viaCoord: P.mulanVia,
    distanceKm: 104,
    elevationGainM: 250,
    legs: [{ id: 'longlou-mulanwan' }, { id: 'mulanwan-puqian' }],
    stayStopId: 'puqian',
    coastalNote: '拆分 D10 方案 B 前半段（104 + 56 km）。',
    highlights: ['石头公园', '木兰湾风车', '铺前糟粕醋'],
    pitfalls: ['月亮湾→木兰湾强侧风']
  },
  {
    dayNumber: 14,
    title: '铺前 → 海文大桥 → 新海港广场闭环',
    fromName: '文昌铺前镇',
    toName: '海口 · 新海港广场（闭环）',
    fromCoord: P.puqian,
    toCoord: P.haikou,
    distanceKm: 56,
    elevationGainM: 130,
    legs: [{ id: 'puqian-haikou' }],
    stayStopId: 'haikou',
    highlights: ['海文大桥', '新海港 0km 收官'],
    pitfalls: ['避开世纪大桥']
  }
]

// ---------- Route 2: 东进西出（顺时针全岛环线）----------
const e2w10: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 铺前 → 木兰湾 → 文昌龙楼',
    fromName: '新海港广场（0km起点）',
    toName: '文昌龙楼镇',
    fromCoord: P.haikou,
    toCoord: P.longlou,
    viaCoord: P.mulanVia,
    distanceKm: 160,
    elevationGainM: 380,
    legs: [{ id: 'puqian-haikou', reverse: true }, { id: 'mulanwan-puqian', reverse: true }, { id: 'longlou-mulanwan', reverse: true }],
    stayStopId: 'longlou',
    coastalNote: '顺时针东线首日直奔木兰湾风车海岸与石头公园。',
    splitAdvice: '偏长路段（160 km）· 建议拆分：方案A 住铺前（56 + 104 km）｜方案B 住木兰湾（76 + 84 km）。',
    highlights: ['海文大桥', '铺前糟粕醋', '木兰湾灯塔', '石头公园'],
    pitfalls: ['首日破百六十耗力大，建议改选 12 天版'],
    supplyWarning: '木兰湾→月亮湾段商铺稀少。'
  },
  {
    dayNumber: 2,
    title: '龙楼 → 清澜大桥 → 潭门 → 博鳌',
    fromName: '文昌龙楼镇',
    toName: '琼海博鳌镇',
    fromCoord: P.longlou,
    toCoord: P.boao,
    distanceKm: 97,
    elevationGainM: 290,
    legs: [{ id: 'boao-longlou', reverse: true }],
    stayStopId: 'boao',
    highlights: ['东郊椰林', '清澜大桥', '鱼跃潭门驿站'],
    pitfalls: ['清澜大桥横风']
  },
  {
    dayNumber: 3,
    title: '博鳌 → 山钦湾 → 万宁兴隆',
    fromName: '琼海博鳌镇',
    toName: '万宁兴隆镇',
    fromCoord: P.boao,
    toCoord: P.xinglong,
    distanceKm: 54,
    elevationGainM: 210,
    legs: [{ id: 'xinglong-boao', reverse: true }],
    stayStopId: 'xinglong',
    highlights: ['博鳌海的故事', '山钦蓝梦驿站', '兴隆咖啡'],
    pitfalls: ['下崖注意防滑']
  },
  {
    dayNumber: 4,
    title: '兴隆 → 石梅湾/日月湾 → 牛岭 → 陵水',
    fromName: '万宁兴隆镇',
    toName: '陵水县城',
    fromCoord: P.xinglong,
    toCoord: P.lingshui,
    distanceKm: 87,
    elevationGainM: 620,
    legs: [{ id: 'lingshui-xinglong', reverse: true }],
    stayStopId: 'lingshui',
    inlandDetourReason: '兴隆→陵水需翻越牛岭山脊路段。',
    highlights: ['石梅湾书屋', '日月湾 S 弯', '春澜香水驿站'],
    pitfalls: ['牛岭起伏陡坡注意节奏']
  },
  {
    dayNumber: 5,
    title: '陵水 → 清水湾 → 海棠湾 → 三亚湾',
    fromName: '陵水县城',
    toName: '三亚湾',
    fromCoord: P.lingshui,
    toCoord: P.sanya,
    distanceKm: 88,
    elevationGainM: 340,
    legs: [{ id: 'sanya-lingshui', reverse: true }],
    stayStopId: 'sanya',
    inlandDetourReason: '亚龙湾外围进三亚市区借道 G223/市政路。',
    highlights: ['清水湾自由灯塔', '海棠花语驿站', '椰梦长廊日落'],
    pitfalls: ['进三亚车流大']
  },
  {
    dayNumber: 6,
    title: '三亚湾 → 天涯镇 → 崖州古城 → 莺歌海',
    fromName: '三亚湾',
    toName: '乐东莺歌海',
    fromCoord: P.sanya,
    toCoord: P.yinggehai,
    distanceKm: 108,
    elevationGainM: 330,
    legs: [{ id: 'yinggehai-sanya', reverse: true }],
    stayStopId: 'yinggehai',
    inlandDetourReason: '三亚出城及崖州→九所段借道 G225。',
    highlights: ['天涯镇蓝白巷', '崖州古城', '莺歌踏浪驿站'],
    pitfalls: ['西线风向注意调整配速']
  },
  {
    dayNumber: 7,
    title: '莺歌海 → 龙沐湾 → 感恩角 → 棋子湾',
    fromName: '乐东莺歌海',
    toName: '昌江棋子湾',
    fromCoord: P.yinggehai,
    toCoord: P.qiziwan,
    viaCoord: P.ganenjiao,
    distanceKm: 133,
    elevationGainM: 360,
    legs: [{ id: 'longmuwan-yinggehai', reverse: true }, { id: 'dongfang-longmuwan', reverse: true }, { id: 'qiziwan-dongfang', reverse: true }],
    stayStopId: 'qiziwan',
    coastalNote: '沿海走龙沐湾→岭头港→利章港→感恩角→鱼鳞洲，不绕 G225。',
    splitAdvice: '偏长路段（133 km）· 建议拆分：住东方（78 + 55 km）或住龙沐湾（14 + 119 km）。',
    highlights: ['龙沐湾', '感恩角', '鱼鳞洲风车灯塔'],
    pitfalls: ['西南段补给极少'],
    supplyWarning: '龙沐湾后备足 2L 水。'
  },
  {
    dayNumber: 8,
    title: '棋子湾 → 海尾湿地 → 洋浦/海花岛',
    fromName: '昌江棋子湾',
    toName: '洋浦 / 海花岛',
    fromCoord: P.qiziwan,
    toCoord: P.yangpu,
    distanceKm: 91,
    elevationGainM: 280,
    legs: [{ id: 'yangpu-qiziwan', reverse: true }],
    stayStopId: 'yangpu',
    highlights: ['海岛 7 号彩虹路', '儋耳追光驿站', '海花岛'],
    pitfalls: ['海尾前无补给']
  },
  {
    dayNumber: 9,
    title: '洋浦 → 火山海岸 → 临高角',
    fromName: '洋浦 / 海花岛',
    toName: '临高角',
    fromCoord: P.yangpu,
    toCoord: P.lingao,
    distanceKm: 97,
    elevationGainM: 310,
    legs: [{ id: 'lingao-yangpu', reverse: true }],
    stayStopId: 'lingao',
    highlights: ['洋浦千年古盐田', '龙门激浪', '峨蔓火山海岸'],
    pitfalls: ['村道转弯减速']
  },
  {
    dayNumber: 10,
    title: '临高角 → 澄迈老城 → 新海港广场闭环',
    fromName: '临高角',
    toName: '海口 · 新海港广场（闭环）',
    fromCoord: P.lingao,
    toCoord: P.haikou,
    distanceKm: 74,
    elevationGainM: 220,
    legs: [{ id: 'haikou-lingao', reverse: true }],
    stayStopId: 'haikou',
    highlights: ['薯香桥头驿站', '西海岸滨海大道', '新海港 0km 闭环'],
    pitfalls: ['进城车流渐密']
  }
]

const e2w12: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 海文大桥 → 铺前古镇',
    fromName: '新海港广场',
    toName: '文昌铺前镇',
    fromCoord: P.haikou,
    toCoord: P.puqian,
    distanceKm: 56,
    elevationGainM: 130,
    legs: [{ id: 'puqian-haikou', reverse: true }],
    stayStopId: 'puqian',
    highlights: ['东港觅古驿站', '海文大桥', '铺前糟粕醋'],
    pitfalls: ['避开世纪大桥']
  },
  {
    dayNumber: 2,
    title: '铺前 → 木兰湾 → 月亮湾 → 龙楼',
    fromName: '文昌铺前镇',
    toName: '文昌龙楼镇',
    fromCoord: P.puqian,
    toCoord: P.longlou,
    viaCoord: P.mulanVia,
    distanceKm: 104,
    elevationGainM: 250,
    legs: [{ id: 'mulanwan-puqian', reverse: true }, { id: 'longlou-mulanwan', reverse: true }],
    stayStopId: 'longlou',
    highlights: ['木兰湾灯塔风车', '石头公园'],
    pitfalls: ['补给少提前买水']
  },
  { ...e2w10[1], dayNumber: 3 },
  { ...e2w10[2], dayNumber: 4 },
  { ...e2w10[3], dayNumber: 5 },
  { ...e2w10[4], dayNumber: 6 },
  { ...e2w10[5], dayNumber: 7 },
  {
    dayNumber: 8,
    title: '莺歌海 → 龙沐湾 → 东方鱼鳞洲',
    fromName: '乐东莺歌海',
    toName: '东方市（八所镇）',
    fromCoord: P.yinggehai,
    toCoord: P.dongfang,
    viaCoord: P.ganenjiao,
    distanceKm: 78,
    elevationGainM: 220,
    legs: [{ id: 'longmuwan-yinggehai', reverse: true }, { id: 'dongfang-longmuwan', reverse: true }],
    stayStopId: 'dongfang',
    coastalNote: '顺沿海旅游公路经龙沐湾/岭头港/利章港/感恩角。',
    highlights: ['龙沐湾', '感恩角', '鱼鳞洲落日'],
    pitfalls: ['45km 补给空白段'],
    supplyWarning: '莺歌海/龙沐湾补足 2L 水。'
  },
  {
    dayNumber: 9,
    title: '东方 → 昌江棋子湾',
    fromName: '东方市',
    toName: '昌江棋子湾',
    fromCoord: P.dongfang,
    toCoord: P.qiziwan,
    distanceKm: 55,
    elevationGainM: 140,
    legs: [{ id: 'qiziwan-dongfang', reverse: true }],
    stayStopId: 'qiziwan',
    highlights: ['闲敲棋子驿站', '棋子湾礁石'],
    pitfalls: ['海风大注意防晒']
  },
  { ...e2w10[7], dayNumber: 10 },
  { ...e2w10[8], dayNumber: 11 },
  { ...e2w10[9], dayNumber: 12 }
]

const e2w8: RouteDay[] = [
  e2w10[0],
  e2w10[1],
  {
    dayNumber: 3,
    title: '博鳌 → 兴隆 → 日月湾 → 陵水',
    fromName: '琼海博鳌镇',
    toName: '陵水县城',
    fromCoord: P.boao,
    toCoord: P.lingshui,
    distanceKm: 141,
    elevationGainM: 830,
    legs: [{ id: 'xinglong-boao', reverse: true }, { id: 'lingshui-xinglong', reverse: true }],
    stayStopId: 'lingshui',
    inlandDetourReason: '含牛岭翻坡路段。',
    splitAdvice: '紧凑 8 天版合并日（141 km）。',
    highlights: ['山钦湾', '石梅湾', '日月湾'],
    pitfalls: ['早出发控体能']
  },
  { ...e2w10[4], dayNumber: 4 },
  { ...e2w10[5], dayNumber: 5 },
  { ...e2w10[6], dayNumber: 6 },
  {
    dayNumber: 7,
    title: '棋子湾 → 洋浦 → 临高',
    fromName: '昌江棋子湾',
    toName: '临高角',
    fromCoord: P.qiziwan,
    toCoord: P.lingao,
    distanceKm: 188,
    elevationGainM: 590,
    legs: [{ id: 'yangpu-qiziwan', reverse: true }, { id: 'lingao-yangpu', reverse: true }],
    stayStopId: 'lingao',
    splitAdvice: '超长合并日（188 km），建议改选 10 天或 12 天版。',
    highlights: ['海花岛', '古盐田', '火山海岸'],
    pitfalls: ['极易天黑夜骑，仅限进阶车手']
  },
  { ...e2w10[9], dayNumber: 8 }
]

const e2w14: RouteDay[] = [
  e2w12[0],
  e2w12[1],
  { ...e2w10[1], dayNumber: 3 },
  { ...e2w10[2], dayNumber: 4 },
  {
    dayNumber: 5,
    title: '万宁兴隆休整日（咖啡/冲浪）',
    fromName: '万宁兴隆',
    toName: '万宁兴隆（休整）',
    fromCoord: P.xinglong,
    toCoord: P.xinglong,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'xinglong',
    highlights: ['兴隆温泉', '日月湾冲浪'],
    pitfalls: ['旺季提前锁房']
  },
  { ...e2w10[3], dayNumber: 6 },
  { ...e2w10[4], dayNumber: 7 },
  {
    dayNumber: 8,
    title: '三亚休整日',
    fromName: '三亚湾',
    toName: '三亚湾（休整）',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['鹿回头', '第一市场', '车店保养'],
    pitfalls: ['景区禁骑']
  },
  { ...e2w10[5], dayNumber: 9 },
  { ...e2w12[7], dayNumber: 10 },
  { ...e2w12[8], dayNumber: 11 },
  { ...e2w10[7], dayNumber: 12 },
  { ...e2w10[8], dayNumber: 13 },
  { ...e2w10[9], dayNumber: 14 }
]

// ---------- Route 3: 东线半岛（海口 → 三亚经典精华）----------
const eastPen6: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 铺前老街',
    fromName: '新海港广场（0km起点）',
    toName: '文昌铺前镇',
    fromCoord: P.haikou,
    toCoord: P.puqian,
    distanceKm: 56,
    elevationGainM: 130,
    legs: [{ id: 'puqian-haikou', reverse: true }],
    stayStopId: 'puqian',
    highlights: ['海文大桥', '铺前糟粕醋老街'],
    pitfalls: ['避开世纪大桥']
  },
  {
    dayNumber: 2,
    title: '铺前 → 木兰湾 → 石头公园 → 龙楼',
    fromName: '文昌铺前镇',
    toName: '文昌龙楼镇',
    fromCoord: P.puqian,
    toCoord: P.longlou,
    viaCoord: P.mulanVia,
    distanceKm: 104,
    elevationGainM: 250,
    legs: [{ id: 'mulanwan-puqian', reverse: true }, { id: 'longlou-mulanwan', reverse: true }],
    stayStopId: 'longlou',
    highlights: ['木兰湾灯塔', '月亮湾', '石头公园'],
    pitfalls: ['木兰湾强侧风']
  },
  {
    dayNumber: 3,
    title: '龙楼 → 清澜大桥 → 潭门 → 博鳌',
    fromName: '文昌龙楼镇',
    toName: '琼海博鳌镇',
    fromCoord: P.longlou,
    toCoord: P.boao,
    distanceKm: 97,
    elevationGainM: 290,
    legs: [{ id: 'boao-longlou', reverse: true }],
    stayStopId: 'boao',
    highlights: ['东郊椰林', '清澜大桥', '博鳌海的故事'],
    pitfalls: ['清澜大桥侧风']
  },
  {
    dayNumber: 4,
    title: '博鳌 → 山钦湾 → 万宁兴隆',
    fromName: '琼海博鳌镇',
    toName: '万宁兴隆镇',
    fromCoord: P.boao,
    toCoord: P.xinglong,
    distanceKm: 54,
    elevationGainM: 210,
    legs: [{ id: 'xinglong-boao', reverse: true }],
    stayStopId: 'xinglong',
    highlights: ['神州半岛灯塔', '山钦蓝梦驿站', '兴隆咖啡'],
    pitfalls: ['注意补水防晒']
  },
  {
    dayNumber: 5,
    title: '兴隆 → 石梅湾/日月湾 → 牛岭 → 陵水',
    fromName: '万宁兴隆镇',
    toName: '陵水县城',
    fromCoord: P.xinglong,
    toCoord: P.lingshui,
    distanceKm: 87,
    elevationGainM: 620,
    legs: [{ id: 'lingshui-xinglong', reverse: true }],
    stayStopId: 'lingshui',
    inlandDetourReason: '需翻越牛岭山脊。',
    highlights: ['日月湾 S 弯', '石梅湾书屋', '香水湾'],
    pitfalls: ['日月湾人车密集']
  },
  {
    dayNumber: 6,
    title: '陵水 → 清水湾 → 海棠湾 → 三亚湾（还车）',
    fromName: '陵水县城',
    toName: '三亚湾',
    fromCoord: P.lingshui,
    toCoord: P.sanya,
    distanceKm: 88,
    elevationGainM: 340,
    legs: [{ id: 'sanya-lingshui', reverse: true }],
    stayStopId: 'sanya',
    inlandDetourReason: '三亚湾/亚龙湾外围借道 G223 市政道路。',
    highlights: ['清水湾自由灯塔', '三亚湾椰梦长廊'],
    pitfalls: ['提前预约异地还车']
  }
]

const eastPen5: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 铺前 → 木兰湾 → 龙楼',
    fromName: '新海港广场',
    toName: '文昌龙楼镇',
    fromCoord: P.haikou,
    toCoord: P.longlou,
    viaCoord: P.mulanVia,
    distanceKm: 160,
    elevationGainM: 380,
    legs: [{ id: 'puqian-haikou', reverse: true }, { id: 'mulanwan-puqian', reverse: true }, { id: 'longlou-mulanwan', reverse: true }],
    stayStopId: 'longlou',
    splitAdvice: '偏长首日（160 km），若时间充裕建议选 6 天或 7 天版拆分铺前/木兰湾。',
    highlights: ['海文大桥', '木兰湾灯塔', '石头公园'],
    pitfalls: ['早发车防夜骑']
  },
  { ...eastPen6[2], dayNumber: 2 },
  { ...eastPen6[3], dayNumber: 3 },
  { ...eastPen6[4], dayNumber: 4 },
  { ...eastPen6[5], dayNumber: 5 }
]

const eastPen7: RouteDay[] = [
  eastPen6[0],
  {
    dayNumber: 2,
    title: '铺前 → 木兰湾灯塔',
    fromName: '文昌铺前镇',
    toName: '文昌木兰湾',
    fromCoord: P.puqian,
    toCoord: P.mulanwan,
    distanceKm: 21,
    elevationGainM: 60,
    legs: [{ id: 'mulanwan-puqian', reverse: true }],
    stayStopId: 'mulanwan',
    highlights: ['木兰波光驿站', '灯塔日落'],
    pitfalls: ['商业较少提前补给']
  },
  {
    dayNumber: 3,
    title: '木兰湾 → 月亮湾 → 龙楼',
    fromName: '文昌木兰湾',
    toName: '文昌龙楼镇',
    fromCoord: P.mulanwan,
    toCoord: P.longlou,
    distanceKm: 84,
    elevationGainM: 210,
    legs: [{ id: 'longlou-mulanwan', reverse: true }],
    stayStopId: 'longlou',
    highlights: ['月亮湾', '石头公园'],
    pitfalls: ['补给少备足水']
  },
  { ...eastPen6[2], dayNumber: 4 },
  { ...eastPen6[3], dayNumber: 5 },
  { ...eastPen6[4], dayNumber: 6 },
  { ...eastPen6[5], dayNumber: 7 }
]

const eastPen10: RouteDay[] = [
  eastPen7[0],
  eastPen7[1],
  eastPen7[2],
  eastPen7[3],
  eastPen7[4],
  {
    dayNumber: 6,
    title: '万宁兴隆休整日（冲浪/咖啡）',
    fromName: '万宁兴隆',
    toName: '万宁兴隆（休整）',
    fromCoord: P.xinglong,
    toCoord: P.xinglong,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'xinglong',
    highlights: ['兴隆咖啡与植物园', '日月湾沙滩'],
    pitfalls: ['注意防晒']
  },
  { ...eastPen6[4], dayNumber: 7 },
  { ...eastPen6[5], dayNumber: 8 },
  {
    dayNumber: 9,
    title: '三亚湾休整日（鹿回头/大东海）',
    fromName: '三亚湾',
    toName: '三亚湾（休整）',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['鹿回头俯瞰', '海鲜美食'],
    pitfalls: ['旺季防拥堵']
  },
  {
    dayNumber: 10,
    title: '三亚自由慢骑 & 异地还车返程',
    fromName: '三亚湾',
    toName: '三亚市区还车点',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 15,
    elevationGainM: 50,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['椰梦长廊晨骑', '验收退押金返程'],
    pitfalls: ['提前沟通车店验收时间']
  }
]

// ---------- Route 4: 中线雨林穿越（海口 → 琼中 → 五指山 → 三亚）----------
const central5: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 定安 → 屯昌',
    fromName: '新海港广场（0km起点）',
    toName: '屯昌县城',
    fromCoord: P.haikou,
    toCoord: P.tunchang,
    distanceKm: 112,
    elevationGainM: 520,
    legs: [{ id: 'haikou-tunchang' }],
    stayStopId: 'tunchang',
    highlights: ['琼北田园风光', '屯昌黑猪肉'],
    pitfalls: ['起伏渐多，适应山地节奏']
  },
  {
    dayNumber: 2,
    title: '屯昌 → 琼中营根镇',
    fromName: '屯昌县城',
    toName: '琼中营根镇',
    fromCoord: P.tunchang,
    toCoord: P.qiongzhong,
    distanceKm: 49,
    elevationGainM: 480,
    legs: [{ id: 'tunchang-qiongzhong' }],
    stayStopId: 'qiongzhong',
    highlights: ['黎苗山村', '百花岭瀑布远眺'],
    pitfalls: ['进入雨林湿度上升']
  },
  {
    dayNumber: 3,
    title: '琼中 → 阿陀岭 → 五指山市',
    fromName: '琼中营根镇',
    toName: '五指山市',
    fromCoord: P.qiongzhong,
    toCoord: P.wuzhishan,
    distanceKm: 82,
    elevationGainM: 1280,
    legs: [{ id: 'qiongzhong-wuzhishan' }],
    stayStopId: 'wuzhishan',
    highlights: ['海南屋脊云海', '阿陀岭盘山公路'],
    pitfalls: ['中线最大爬坡日，湿滑弯道严禁压弯高速放坡'],
    supplyWarning: '琼中城区务必补满双水壶与能量胶。'
  },
  {
    dayNumber: 4,
    title: '五指山 → 保亭（七仙岭温泉）',
    fromName: '五指山市',
    toName: '保亭县城',
    fromCoord: P.wuzhishan,
    toCoord: P.baoting,
    distanceKm: 38,
    elevationGainM: 320,
    legs: [{ id: 'wuzhishan-baoting' }],
    stayStopId: 'baoting',
    highlights: ['下山长坡', '七仙岭温泉解乏'],
    pitfalls: ['下坡前检查刹车皮']
  },
  {
    dayNumber: 5,
    title: '保亭 → 呀诺达/槟榔谷 → 三亚湾',
    fromName: '保亭县城',
    toName: '三亚湾',
    fromCoord: P.baoting,
    toCoord: P.sanya,
    distanceKm: 75,
    elevationGainM: 380,
    legs: [{ id: 'baoting-sanya' }],
    stayStopId: 'sanya',
    highlights: ['槟榔谷黎苗人文', '抵达三亚湾收官'],
    pitfalls: ['进三亚路段车流较多']
  }
]

const central4: RouteDay[] = [
  central5[0],
  central5[1],
  central5[2],
  {
    dayNumber: 4,
    title: '五指山 → 保亭 → 三亚湾',
    fromName: '五指山市',
    toName: '三亚湾',
    fromCoord: P.wuzhishan,
    toCoord: P.sanya,
    distanceKm: 113,
    elevationGainM: 700,
    legs: [{ id: 'wuzhishan-baoting' }, { id: 'baoting-sanya' }],
    stayStopId: 'sanya',
    highlights: ['一路放坡出雨林', '三亚湾日落'],
    pitfalls: ['控制下坡车速']
  }
]

const central6: RouteDay[] = [
  ...central5,
  {
    dayNumber: 6,
    title: '三亚休整 & 还车返程',
    fromName: '三亚湾',
    toName: '三亚湾',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['鹿回头/海鲜休整', '异地还车'],
    pitfalls: ['提前预约验收']
  }
]

const central10: RouteDay[] = [
  central5[0],
  central5[1],
  {
    dayNumber: 3,
    title: '琼中休整（百花岭瀑布/什寒村）',
    fromName: '琼中营根镇',
    toName: '琼中营根镇',
    fromCoord: P.qiongzhong,
    toCoord: P.qiongzhong,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'qiongzhong',
    highlights: ['百花岭瀑布徒步', '什寒村云端黎苗寨'],
    pitfalls: ['石阶湿滑']
  },
  { ...central5[2], dayNumber: 4 },
  {
    dayNumber: 5,
    title: '五指山休整（水满乡茶园/雨林栈道）',
    fromName: '五指山市',
    toName: '五指山市',
    fromCoord: P.wuzhishan,
    toCoord: P.wuzhishan,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'wuzhishan',
    highlights: ['五指山红茶', '雨林栈道'],
    pitfalls: ['带防蚊液']
  },
  { ...central5[3], dayNumber: 6 },
  {
    dayNumber: 7,
    title: '保亭温泉休整日（七仙岭）',
    fromName: '保亭县城',
    toName: '保亭县城',
    fromCoord: P.baoting,
    toCoord: P.baoting,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'baoting',
    highlights: ['天然温泉放松'],
    pitfalls: ['避开正午暴晒爬山']
  },
  { ...central5[4], dayNumber: 8 },
  {
    dayNumber: 9,
    title: '三亚休整日',
    fromName: '三亚湾',
    toName: '三亚湾',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['椰梦长廊日落', '第一市场'],
    pitfalls: ['旺季订房早']
  },
  {
    dayNumber: 10,
    title: '三亚自由慢骑 & 返程',
    fromName: '三亚湾',
    toName: '三亚市区',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 15,
    elevationGainM: 40,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['收官打卡'],
    pitfalls: ['检查随身物品']
  }
]

// ---------- Route 5: 环热带雨林（围绕官方 466km 旅游公路）----------
const rf6: RouteDay[] = [
  {
    dayNumber: 1,
    title: '新海港广场 → 儋州那大 → 白沙',
    fromName: '新海港广场（接驳出发）',
    toName: '白沙牙叉镇',
    fromCoord: P.haikou,
    toCoord: P.baisha,
    distanceKm: 148,
    elevationGainM: 680,
    legs: [{ id: 'haikou-baisha' }],
    stayStopId: 'baisha',
    coastalNote: '接驳前往 2024 年底通车的官方「环热带雨林国家公园旅游公路」（核心主线约 466km）。',
    splitAdvice: '接驳日偏长（148 km），也可选择海口乘车至白沙/琼中作为雨林环线起点。',
    highlights: ['白沙陨石坑茶园'],
    pitfalls: ['进入内陆丘陵起伏增加']
  },
  {
    dayNumber: 2,
    title: '白沙 → 霸王岭（海南长臂猿故乡）',
    fromName: '白沙牙叉镇',
    toName: '昌江霸王岭（七叉镇）',
    fromCoord: P.baisha,
    toCoord: P.bawangling,
    distanceKm: 90,
    elevationGainM: 860,
    legs: [{ id: 'bawangling-baisha', reverse: true }],
    stayStopId: 'bawangling',
    highlights: ['沟谷雨林', '情人谷栈道'],
    pitfalls: ['山路多弯控速'],
    supplyWarning: '白沙出城务必补足水粮。'
  },
  {
    dayNumber: 3,
    title: '霸王岭 → 尖峰岭',
    fromName: '昌江霸王岭',
    toName: '乐东尖峰岭',
    fromCoord: P.bawangling,
    toCoord: P.jianfengling,
    distanceKm: 119,
    elevationGainM: 1120,
    legs: [{ id: 'jianfengling-bawangling', reverse: true }],
    stayStopId: 'jianfengling',
    highlights: ['原始热带雨林', '尖峰岭天池'],
    pitfalls: ['部分山区信号较弱，提前下离线地图'],
    supplyWarning: '霸王岭→尖峰岭约 45km 无稳定商业补给。'
  },
  {
    dayNumber: 4,
    title: '尖峰岭 → 乐东 → 三亚湾',
    fromName: '乐东尖峰岭',
    toName: '三亚湾',
    fromCoord: P.jianfengling,
    toCoord: P.sanya,
    distanceKm: 122,
    elevationGainM: 640,
    legs: [{ id: 'sanya-jianfengling', reverse: true }],
    stayStopId: 'sanya',
    highlights: ['从雨林下切至南海海岸'],
    pitfalls: ['切忌夜骑出山']
  },
  {
    dayNumber: 5,
    title: '三亚 → 保亭 → 琼中（水满乡/五指山）',
    fromName: '三亚湾',
    toName: '琼中营根镇',
    fromCoord: P.sanya,
    toCoord: P.qiongzhong,
    distanceKm: 138,
    elevationGainM: 1180,
    legs: [{ id: 'baoting-sanya', reverse: true }, { id: 'qiongzhong-baoting', reverse: true }],
    stayStopId: 'qiongzhong',
    highlights: ['七仙岭', '水满乡五指山峰景'],
    pitfalls: ['山区阵雨频繁备雨衣']
  },
  {
    dayNumber: 6,
    title: '琼中 → 黎母山 → 白沙（核心闭环）',
    fromName: '琼中营根镇',
    toName: '白沙牙叉镇',
    fromCoord: P.qiongzhong,
    toCoord: P.baisha,
    distanceKm: 112,
    elevationGainM: 880,
    legs: [{ id: 'baisha-qiongzhong', reverse: true }],
    stayStopId: 'baisha',
    highlights: ['黎母山森林片区', '环雨林闭环收官'],
    pitfalls: ['湿滑下坡谨慎压弯']
  }
]

const rf5: RouteDay[] = [
  rf6[1],
  rf6[2],
  rf6[3],
  rf6[4],
  { ...rf6[5], dayNumber: 5 }
].map((d, i) => ({ ...d, dayNumber: i + 1 }))

const rf7: RouteDay[] = [
  rf6[0],
  rf6[1],
  rf6[2],
  rf6[3],
  {
    dayNumber: 5,
    title: '三亚休整日',
    fromName: '三亚湾',
    toName: '三亚湾',
    fromCoord: P.sanya,
    toCoord: P.sanya,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'sanya',
    highlights: ['整备刹车与轮胎', '品尝海鲜'],
    pitfalls: ['切记检查来令片磨损']
  },
  { ...rf6[4], dayNumber: 6 },
  { ...rf6[5], dayNumber: 7 }
]

const rf10: RouteDay[] = [
  rf6[0],
  rf6[1],
  {
    dayNumber: 3,
    title: '霸王岭轻徒步休整',
    fromName: '霸王岭',
    toName: '霸王岭',
    fromCoord: P.bawangling,
    toCoord: P.bawangling,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'bawangling',
    highlights: ['热带雨林栈道'],
    pitfalls: ['防蚊防滑']
  },
  { ...rf6[2], dayNumber: 4 },
  {
    dayNumber: 5,
    title: '尖峰岭天池休整',
    fromName: '尖峰岭',
    toName: '尖峰岭',
    fromCoord: P.jianfengling,
    toCoord: P.jianfengling,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'jianfengling',
    highlights: ['鸣凤谷/天池晨雾'],
    pitfalls: ['早晚凉备外套']
  },
  { ...rf6[3], dayNumber: 6 },
  {
    dayNumber: 7,
    title: '三亚 → 保亭',
    fromName: '三亚湾',
    toName: '保亭县城',
    fromCoord: P.sanya,
    toCoord: P.baoting,
    distanceKm: 75,
    elevationGainM: 380,
    legs: [{ id: 'baoting-sanya', reverse: true }],
    stayStopId: 'baoting',
    highlights: ['七仙岭温泉'],
    pitfalls: ['出城车多']
  },
  {
    dayNumber: 8,
    title: '保亭 → 水满乡 → 五指山',
    fromName: '保亭县城',
    toName: '五指山市',
    fromCoord: P.baoting,
    toCoord: P.wuzhishan,
    distanceKm: 38,
    elevationGainM: 520,
    legs: [{ id: 'wuzhishan-baoting', reverse: true }],
    stayStopId: 'wuzhishan',
    highlights: ['五指山主峰远眺'],
    pitfalls: ['缓上坡控心率']
  },
  {
    dayNumber: 9,
    title: '五指山 → 阿陀岭 → 琼中',
    fromName: '五指山市',
    toName: '琼中营根镇',
    fromCoord: P.wuzhishan,
    toCoord: P.qiongzhong,
    distanceKm: 82,
    elevationGainM: 760,
    legs: [{ id: 'qiongzhong-wuzhishan', reverse: true }],
    stayStopId: 'qiongzhong',
    highlights: ['黎族山寨风光'],
    pitfalls: ['雨雾天减速']
  },
  { ...rf6[5], dayNumber: 10 }
]

// ---------- Route 6: 雨林爬坡大环线（中线南下 + 东线北上闭环）----------
const grand10: RouteDay[] = [
  central5[0],
  central5[1],
  central5[2],
  central5[3],
  central5[4],
  {
    dayNumber: 6,
    title: '三亚湾 → 清水湾 → 陵水',
    fromName: '三亚湾',
    toName: '陵水县城',
    fromCoord: P.sanya,
    toCoord: P.lingshui,
    distanceKm: 88,
    elevationGainM: 340,
    legs: [{ id: 'sanya-lingshui' }],
    stayStopId: 'lingshui',
    inlandDetourReason: '三亚出城借道市政公路/G223。',
    highlights: ['从雨林切换到翡翠海岸线'],
    pitfalls: ['防晒升级']
  },
  {
    dayNumber: 7,
    title: '陵水 → 牛岭 → 日月湾 → 兴隆',
    fromName: '陵水县城',
    toName: '万宁兴隆镇',
    fromCoord: P.lingshui,
    toCoord: P.xinglong,
    distanceKm: 87,
    elevationGainM: 620,
    legs: [{ id: 'lingshui-xinglong' }],
    stayStopId: 'xinglong',
    inlandDetourReason: '翻越牛岭切入兴隆。',
    highlights: ['日月湾 S 弯', '石梅湾', '兴隆咖啡'],
    pitfalls: ['游客车多注意让行']
  },
  {
    dayNumber: 8,
    title: '兴隆 → 山钦湾 → 博鳌',
    fromName: '万宁兴隆镇',
    toName: '琼海博鳌镇',
    fromCoord: P.xinglong,
    toCoord: P.boao,
    distanceKm: 54,
    elevationGainM: 210,
    legs: [{ id: 'xinglong-boao' }],
    stayStopId: 'boao',
    highlights: ['山钦蓝梦驿站', '博鳌海的故事'],
    pitfalls: ['东北季风迎风消耗']
  },
  {
    dayNumber: 9,
    title: '博鳌 → 潭门 → 清澜大桥 → 龙楼',
    fromName: '琼海博鳌镇',
    toName: '文昌龙楼镇',
    fromCoord: P.boao,
    toCoord: P.longlou,
    distanceKm: 97,
    elevationGainM: 290,
    legs: [{ id: 'boao-longlou' }],
    stayStopId: 'longlou',
    highlights: ['潭门渔港', '东郊椰林'],
    pitfalls: ['大桥侧风明显']
  },
  {
    dayNumber: 10,
    title: '龙楼 → 木兰湾 → 铺前 → 新海港闭环',
    fromName: '文昌龙楼镇',
    toName: '海口 · 新海港广场（闭环）',
    fromCoord: P.longlou,
    toCoord: P.haikou,
    viaCoord: P.mulanVia,
    distanceKm: 160,
    elevationGainM: 380,
    legs: [{ id: 'longlou-mulanwan' }, { id: 'mulanwan-puqian' }, { id: 'puqian-haikou' }],
    stayStopId: 'haikou',
    splitAdvice: '偏长路段（160 km）· 建议拆分：住木兰湾（84+76）或住铺前（104+56）。',
    highlights: ['石头公园', '木兰湾灯塔', '海文大桥闭环'],
    pitfalls: ['避开世纪大桥']
  }
]

const grand12: RouteDay[] = [
  ...grand10.slice(0, 9),
  { ...w2e12[10], dayNumber: 10 },
  { ...w2e12[11], dayNumber: 11 },
  {
    dayNumber: 12,
    title: '海口休整还车日',
    fromName: '海口',
    toName: '海口',
    fromCoord: P.haikou,
    toCoord: P.haikou,
    distanceKm: 0,
    elevationGainM: 0,
    legs: [],
    stayStopId: 'haikou',
    highlights: ['骑楼老街庆祝完赛'],
    pitfalls: ['验收退押金']
  }
]

const grand8: RouteDay[] = [
  grand10[0],
  {
    dayNumber: 2,
    title: '屯昌 → 琼中 → 五指山',
    fromName: '屯昌县城',
    toName: '五指山市',
    fromCoord: P.tunchang,
    toCoord: P.wuzhishan,
    distanceKm: 131,
    elevationGainM: 1760,
    legs: [{ id: 'tunchang-qiongzhong' }, { id: 'qiongzhong-wuzhishan' }],
    stayStopId: 'wuzhishan',
    splitAdvice: '高强度爬坡合并日（爬升约 1760m）。',
    highlights: ['阿陀岭登顶'],
    pitfalls: ['留力防抽筋']
  },
  {
    dayNumber: 3,
    title: '五指山 → 保亭 → 三亚湾',
    fromName: '五指山市',
    toName: '三亚湾',
    fromCoord: P.wuzhishan,
    toCoord: P.sanya,
    distanceKm: 113,
    elevationGainM: 700,
    legs: [{ id: 'wuzhishan-baoting' }, { id: 'baoting-sanya' }],
    stayStopId: 'sanya',
    highlights: ['下山进城看海'],
    pitfalls: ['检查刹车']
  },
  { ...grand10[5], dayNumber: 4 },
  { ...grand10[6], dayNumber: 5 },
  { ...grand10[7], dayNumber: 6 },
  { ...grand10[8], dayNumber: 7 },
  { ...grand10[9], dayNumber: 8 }
]

const grand7: RouteDay[] = [
  grand8[0],
  grand8[1],
  grand8[2],
  {
    dayNumber: 4,
    title: '三亚湾 → 陵水 → 日月湾 → 兴隆',
    fromName: '三亚湾',
    toName: '万宁兴隆镇',
    fromCoord: P.sanya,
    toCoord: P.xinglong,
    distanceKm: 175,
    elevationGainM: 960,
    legs: [{ id: 'sanya-lingshui' }, { id: 'lingshui-xinglong' }],
    stayStopId: 'xinglong',
    splitAdvice: '超长合并日（175km），建议切换 10 天版。',
    highlights: ['清水湾', '牛岭', '日月湾'],
    pitfalls: ['务必清晨出发']
  },
  { ...grand10[7], dayNumber: 5 },
  { ...grand10[8], dayNumber: 6 },
  { ...grand10[9], dayNumber: 7 }
]

export const HAINAN_ROUTES: HainanRoute[] = [
  {
    id: 'west-to-east',
    name: '西进东出（全岛环线）',
    shortName: '西进东出',
    direction: '逆时针闭环',
    totalDistanceKm: 989,
    officialRefNote: '官方主线 988km，含节点接驳约 989km',
    difficulty: '经典进阶',
    summary: '新海港广场出发逆时针全环：先走原生态西海岸看日落，再经三亚切入东线网红滨海公路，最后从木兰湾/铺前闭环回起点。',
    defaultDays: 10,
    dayOptions: [8, 10, 12, 14],
    plans: {
      8: { days: 8, label: '8 天紧凑版', summary: '适合有长途耐力的进阶车友，含 2 个 170km+ 合并日', items: w2e8 },
      10: { days: 10, label: '10 天经典版（默认）', summary: '逐日 74/97/91/133/108/88/87/54/97/160 km，D4 与 D10 标注拆分建议', items: w2e10 },
      12: { days: 12, label: '12 天拆分舒适版', summary: '自动拆开 D4（住东方）与 D10（住木兰湾），日均节奏最舒展', items: w2e12 },
      14: { days: 14, label: '14 天慢玩度假版', summary: '拆分长日并增加三亚、万宁双休整日，边骑边拍最出片', items: w2e14 }
    }
  },
  {
    id: 'east-to-west',
    name: '东进西出（全岛环线）',
    shortName: '东进西出',
    direction: '顺时针闭环',
    totalDistanceKm: 989,
    officialRefNote: '官方主线 988km，顺时针闭环',
    difficulty: '经典进阶',
    summary: '先骑最美东海岸（冬季多顺风体验），渐入佳境后再挑战原始大风的西海岸落日线。',
    defaultDays: 10,
    dayOptions: [8, 10, 12, 14],
    plans: {
      8: { days: 8, label: '8 天紧凑版', summary: '高强度快刷全环，含西线长合并日', items: e2w8 },
      10: { days: 10, label: '10 天经典版', summary: '顺时针全环，首日与 D7 含拆分建议', items: e2w10 },
      12: { days: 12, label: '12 天拆分舒适版', summary: '拆开首日铺前与西线东方段', items: e2w12 },
      14: { days: 14, label: '14 天慢玩度假版', summary: '含万宁与三亚休整日', items: e2w14 }
    }
  },
  {
    id: 'east-peninsula',
    name: '东线半岛',
    shortName: '东线半岛',
    direction: '海口 → 三亚',
    totalDistanceKm: 486,
    officialRefNote: '沿东海岸旅游公路约 486km（视绕行半岛而定）',
    difficulty: '休闲入门',
    summary: '最成熟、补给最密集的滨海度假路线，串联木兰湾、石头公园、博鳌、日月湾、清水湾与三亚湾。',
    defaultDays: 6,
    dayOptions: [5, 6, 7, 10],
    plans: {
      5: { days: 5, label: '5 天高效版', summary: '首日直抵龙楼，适合假期紧凑的车友', items: eastPen5 },
      6: { days: 6, label: '6 天经典版', summary: '日均约 81km，最推荐的入门体验节奏', items: eastPen6 },
      7: { days: 7, label: '7 天轻骑版', summary: '专门留出木兰湾灯塔日落一晚', items: eastPen7 },
      10: { days: 10, label: '10 天度假慢骑版', summary: '含兴隆与三亚休整日，轻松看海', items: eastPen10 }
    }
  },
  {
    id: 'central-rainforest',
    name: '中线雨林穿越',
    shortName: '中线雨林',
    direction: '海口 → 五指山 → 三亚',
    totalDistanceKm: 356,
    officialRefNote: '经 G224/山区道路约 356km，爬升密集',
    difficulty: '爬坡挑战',
    summary: '穿越海南岛腹地：屯昌→琼中→阿陀岭→五指山→保亭七仙岭→三亚，森林覆盖率极高，爬坡党最爱。',
    defaultDays: 5,
    dayOptions: [4, 5, 6, 10],
    plans: {
      4: { days: 4, label: '4 天硬核穿越', summary: '五指山直放三亚，节奏紧凑', items: central4 },
      5: { days: 5, label: '5 天经典穿越', summary: '保留保亭温泉休整晚', items: central5 },
      6: { days: 6, label: '6 天含三亚收官', summary: '完赛后留出 1 天休整还车', items: central6 },
      10: { days: 10, label: '10 天雨林深度游', summary: '琼中/五指山/保亭/三亚多点慢玩', items: central10 }
    }
  },
  {
    id: 'rainforest-loop',
    name: '环热带雨林',
    shortName: '环热带雨林',
    direction: '内环山地环线',
    totalDistanceKm: 466,
    officialRefNote: '官方环热带雨林旅游公路主线约 466km（2024年底通车）',
    difficulty: '爬坡挑战',
    summary: '以新近全线通车的「环热带雨林国家公园旅游公路」为核心，串联白沙、霸王岭、尖峰岭、五指山、琼中黎母山。',
    defaultDays: 6,
    dayOptions: [5, 6, 7, 10],
    plans: {
      5: { days: 5, label: '5 天核心环线', summary: '白沙起止核心雨林内环（不含海口接驳）', items: rf5 },
      6: { days: 6, label: '6 天含海口接驳', summary: '新海港广场出发接驳进白沙，完成国家公园大环', items: rf6 },
      7: { days: 7, label: '7 天含三亚休整', summary: '三亚中场休整保养车辆后再翻五指山', items: rf7 },
      10: { days: 10, label: '10 天雨林慢行', summary: '霸王岭/尖峰岭均留出全天轻徒步', items: rf10 }
    }
  },
  {
    id: 'rainforest-climb-grand',
    name: '雨林爬坡大环线',
    shortName: '雨林爬坡大环',
    direction: '中线南下 + 东线北上闭环',
    totalDistanceKm: 842,
    officialRefNote: '中线与东线组合全环约 842km',
    difficulty: '硬核全能',
    summary: '山海双全的高阶挑战：先纵贯五指山/保亭热带雨林到三亚，再沿最美东海岸北上铺前闭环回新海港广场。',
    defaultDays: 10,
    dayOptions: [7, 8, 10, 12],
    plans: {
      7: { days: 7, label: '7 天拉练版', summary: '含阿陀岭+牛岭高强度合并日', items: grand7 },
      8: { days: 8, label: '8 天进阶版', summary: '压缩中线为 3 天直达三亚', items: grand8 },
      10: { days: 10, label: '10 天经典版', summary: '5 天雨林爬坡 + 5 天翡翠海岸，体验极致反差', items: grand10 },
      12: { days: 12, label: '12 天拆分舒适版', summary: '拆开最后一日木兰湾并增设完赛休整日', items: grand12 }
    }
  }
]
