export interface RentalShop {
  id: string
  name: string
  area: string
  address: string
  phone: string
  oneWayReturn: string
  deposit: string
  includedGear: string
  priceSummary: string
  sourceNote: string
}

export interface RentalPreset {
  id: string
  label: string
  dailyRate: number
  tenDayRefPrice: number
  oneWayFeeRef: number
  note: string
}

export interface SupplyPoint {
  id: string
  name: string
  region: string
  type: '商超/餐饮' | '官方驿站' | '车店维修' | '无补给预警'
  lat: number
  lng: number
  note: string
}

export interface NoSupplyZone {
  id: string
  segment: string
  approxKm: number
  waterAdvice: string
  note: string
}

export const RENTAL_SHOPS: RentalShop[] = [
  {
    id: '517-haikou',
    name: '517 骑行驿站（海口店）',
    area: '海口 · 美兰区',
    address: '海口市美兰区新埠岛西苑别墅（出发前在高德核实最新地址）',
    phone: '0898-66217315 / 18976472066',
    oneWayReturn: '支持三亚 517 驿站异地还车（参考费约 45 元/辆）',
    deposit: '约 500 元/辆（完好退回）',
    includedGear: '头盔、货架、防水驮包、码表、车前包、水壶架、随车工具包',
    priceSummary: '21/24速山地：5天约180元 / 8天约270元 / 10天约300–350元；27速油刹：10天约400–450元',
    sourceNote: '公开攻略与豆瓣驿站信息汇总，价格请出发前电话确认'
  },
  {
    id: 'feideng-haikou',
    name: '飞登环岛骑行驿站（海口总店）',
    area: '海口 · 海甸岛',
    address: '海口市美兰区海甸岛人民大道附近（梨园别墅片区）',
    phone: '18189797863',
    oneWayReturn: '全岛多站点联动，支持海口租、三亚还（异地费请电话确认）',
    deposit: '未查到固定金额·电话问',
    includedGear: '美利达/捷安特/喜德盛等品牌车款，基础骑行配件以门店套餐为准',
    priceSummary: '经典27速山地：日租约70元 / 10天约400–540元；高级山地/公路：日租约90元 / 10天约550–680元；电助力约150元/天',
    sourceNote: '来自飞登官网及携程公开信息，旺季建议提前 1–2 周预订'
  },
  {
    id: 'giant-haikou',
    name: '捷安特授权店 / 捷安特旅行社（海口）',
    area: '海口 · 龙华/滨江片区',
    address: '海口龙华区金贸西路/龙昆南路/滨江路一带（以高德实时门店为准）',
    phone: '未查到·电话问',
    oneWayReturn: '视具体门店或跟团服务（4+2保障车多日团支持全程后勤）',
    deposit: '未查到·电话问',
    includedGear: '正品捷安特山地/公路车，具体配件与跟团保障请致电门店',
    priceSummary: '单租车型价格未查到统一公开报价；跟团4+2含住宿通常数千元起',
    sourceNote: '来自捷安特旅行社官网与骑行媒体，请在高德搜索最新门店电话核实'
  },
  {
    id: 'merida-haikou',
    name: '美利达自行车专卖店（海口授权点）',
    area: '海口市区',
    address: '请以高德地图检索“美利达 海口”最新地址为准',
    phone: '未查到·电话问',
    oneWayReturn: '未查到·电话问（部分门店仅限原店还车）',
    deposit: '未查到·电话问',
    includedGear: '公爵、挑战者等经典远行车系（是否含驮包工具需确认）',
    priceSummary: '未查到统一公开报价·电话问（参考区间同级约 400–650 元/10天）',
    sourceNote: '出发前务必电话确认是否有合适车架尺码及可否异地还车'
  },
  {
    id: 'own-bike',
    name: '自带公路车 / 山地车（高铁/物流托运）',
    area: '全国出发 → 海口',
    address: '海口站 / 海口东站 / 新海港附近组车',
    phone: '无需租车店电话（托运询中铁快运/顺丰等）',
    oneWayReturn: '无异地还车费（需考虑返程打包纸箱或车袋）',
    deposit: '0 元',
    includedGear: '自带锁鞋、10L 尾包、横梁包、备胎与随车内六角',
    priceSummary: '租金 0 元；单程装车箱/托运物流参考约 150–300 元（视重量距离）',
    sourceNote: '海口新海港附近适合直接组车出发，车盒可寄放回程酒店或驿站'
  }
]

export const RENTAL_PRESETS: RentalPreset[] = [
  {
    id: 'mtb-24',
    label: '山地车 24速（经济）',
    dailyRate: 35,
    tenDayRefPrice: 330,
    oneWayFeeRef: 45,
    note: '适合平路与休闲节奏，通常含头盔、货架、驮包'
  },
  {
    id: 'mtb-27',
    label: '27–30速油刹山地车（主流）',
    dailyRate: 45,
    tenDayRefPrice: 430,
    oneWayFeeRef: 45,
    note: '制动更稳，适合雨林起伏及牛岭/阿陀岭长下坡'
  },
  {
    id: 'road-bike',
    label: '公路车（进阶）',
    dailyRate: 62,
    tenDayRefPrice: 580,
    oneWayFeeRef: 60,
    note: '巡航效率高，建议配 28C 以上外胎与备胎应付村道碎石'
  },
  {
    id: 'ebike',
    label: '电助力单车（轻松）',
    dailyRate: 150,
    tenDayRefPrice: 1500,
    oneWayFeeRef: 80,
    note: '公开参考约 150 元/天，爬坡省力但需每天规划充电'
  },
  {
    id: 'own',
    label: '自带车辆（无租金）',
    dailyRate: 0,
    tenDayRefPrice: 0,
    oneWayFeeRef: 0,
    note: '租金计 0 元，往返托运与耗材费用请另计'
  }
]

export const SUPPLY_POINTS: SupplyPoint[] = [
  { id: 'sp-xinhaigang', name: '新海港广场 / 粤海大道便利区', region: '海口', type: '官方驿站', lat: 20.0460, lng: 110.1480, note: '官方 0km 起点，周边餐饮与免税商圈便利店齐全' },
  { id: 'sp-517-hk', name: '517 驿站海口租车维修点', region: '海口', type: '车店维修', lat: 20.0685, lng: 110.3545, note: '租车、调变速、买内胎与补给打包（0898-66217315）' },
  { id: 'sp-laocheng', name: '澄迈老城/桥头镇', region: '西线', type: '商超/餐饮', lat: 19.9550, lng: 109.9850, note: '西线出城后第一个大镇，适合早饭与补水' },
  { id: 'sp-lingao', name: '临高县城/调楼镇', region: '西线', type: '商超/餐饮', lat: 19.9125, lng: 109.6895, note: '餐饮超市药店齐全，调楼镇沿线只有小卖部' },
  { id: 'sp-eman', name: '儋州峨蔓镇/火山海岸驿站', region: '西线', type: '官方驿站', lat: 19.8630, lng: 109.2660, note: '看海补水歇脚点，正餐建议到洋浦/海花岛' },
  { id: 'sp-yangpu', name: '洋浦/海花岛商圈', region: '西线', type: '商超/餐饮', lat: 19.7082, lng: 109.1885, note: '西线重要补给节点，有便利店、餐饮及简易汽摩补气' },
  { id: 'sp-haiwei', name: '海尾镇/海尾守望驿站', region: '西线', type: '官方驿站', lat: 19.4420, lng: 108.8420, note: '棋子湾北侧唯一像样补给镇，往南荒凉' },
  { id: 'sp-dongfang', name: '东方八所镇（万达/车店）', region: '西南线', type: '车店维修', lat: 19.1012, lng: 108.6520, note: '西南线最大补给城市，务必在此补满水与零食再走感恩角' },
  { id: 'sp-ganenjiao', name: '感恩角→利章港→岭头港', region: '西南线', type: '无补给预警', lat: 18.7890, lng: 108.6790, note: '原生态渔港沿海公路，商店极少，强烈建议随车备 2L 水' },
  { id: 'sp-longmuwan', name: '龙沐湾/佛罗镇', region: '西南线', type: '商超/餐饮', lat: 18.6120, lng: 108.7585, note: '有小区底商便利店和海鲜店，佛罗镇配套更接地气' },
  { id: 'sp-yinggehai', name: '莺歌踏浪驿站/莺歌海镇', region: '西南线', type: '官方驿站', lat: 18.5142, lng: 108.6980, note: '盐场小镇有小卖部与排档，傍晚餐馆收摊偏早' },
  { id: 'sp-yazhou', name: '崖州古城/九所镇', region: '西南线', type: '商超/餐饮', lat: 18.3560, lng: 109.1680, note: '进三亚前的成熟大镇，喝水吃粉歇脚方便' },
  { id: 'sp-sanya-repair', name: '三亚市区/517 驿站还车点', region: '三亚', type: '车店维修', lat: 18.2575, lng: 109.5035, note: '全岛维修、补胎、保养与异地还车最完善的城市' },
  { id: 'sp-lingshui', name: '陵水县城', region: '东线', type: '商超/餐饮', lat: 18.5065, lng: 110.0375, note: '翻牛岭前补充碳水与电解质水的好地方' },
  { id: 'sp-riyuewan', name: '日月湾冲浪区/日月逐浪驿站', region: '东线', type: '官方驿站', lat: 18.6225, lng: 110.2205, note: '咖啡、椰子、便利店密集，氛围极佳' },
  { id: 'sp-boao', name: '博鳌镇/潭门渔港', region: '东线', type: '商超/餐饮', lat: 19.1585, lng: 110.5855, note: '补给密集，清补凉与海鲜粥丰富' },
  { id: 'sp-longlou', name: '文昌龙楼镇', region: '东北线', type: '商超/餐饮', lat: 19.6545, lng: 110.9750, note: '前往月亮湾与木兰湾荒野沿海前最后的大补给镇' },
  { id: 'sp-mulan-gap', name: '月亮湾→木兰湾北岸', region: '东北线', type: '无补给预警', lat: 19.9600, lng: 110.8200, note: '风车海岸风光绝美但沿途商铺稀疏，备足水与防晒' },
  { id: 'sp-puqian', name: '铺前老街', region: '东北线', type: '商超/餐饮', lat: 20.0252, lng: 110.5795, note: '过海文大桥前最后一站，糟粕醋与茶店很适合午休' },
  { id: 'sp-qiongzhong', name: '琼中营根镇', region: '中线雨林', type: '商超/餐饮', lat: 19.0352, lng: 109.8390, note: '爬五指山阿陀岭前最后大型商超，建议备能量胶与巧克力' },
  { id: 'sp-atuoling', name: '阿陀岭盘山爬坡段', region: '中线雨林', type: '无补给预警', lat: 18.8850, lng: 109.6850, note: '长爬坡加湿滑弯道，中间几乎无便利店，出发前灌满双水壶' },
  { id: 'sp-wuzhishan', name: '五指山市区', region: '中线雨林', type: '车店维修', lat: 18.7755, lng: 109.5170, note: '中线最大补给城市，下坡前检查刹车来令片/刹车皮' }
]

export const NO_SUPPLY_ZONES: NoSupplyZone[] = [
  {
    id: 'gap-sw',
    segment: '东方感恩角 → 利章港 → 岭头港 → 龙沐湾',
    approxKm: 45,
    waterAdvice: '至少携带 2L 饮用水/电解质 + 2 份高热量零食',
    note: '原生态海岸与渔村，远离内陆 G225，沿途几乎没有像样超市，且西线海风大、日晒强。'
  },
  {
    id: 'gap-qiziwan',
    segment: '儋耳追光 / 海尾湿地 → 昌江棋子湾',
    approxKm: 25,
    waterAdvice: '携带 1.5L 水',
    note: '海尾镇离开后直抵棋子湾酒店区，中间路段荒凉人少。'
  },
  {
    id: 'gap-mulan',
    segment: '文昌月亮湾 → 木兰湾灯塔',
    approxKm: 30,
    waterAdvice: '龙楼镇补满 1.5–2L 水 + 能量棒',
    note: '东北角风车海岸景色极佳但村镇间距大、侧风强，易脱水。'
  },
  {
    id: 'gap-atuoling',
    segment: '琼中营根镇 → 阿陀岭 → 五指山',
    approxKm: 35,
    waterAdvice: '双水壶 + 盐丸/能量胶 + 轻薄防风衣',
    note: '中线连续盘山爬坡，体力消耗快，山区无稳定商业补给点。'
  },
  {
    id: 'gap-rainforest',
    segment: '尖峰岭 → 霸王岭山林段',
    approxKm: 45,
    waterAdvice: '携带 2L 以上水 + 简易补胎工具',
    note: '国家公园腹地人烟稀少、信号时有时无，切忌独行夜骑，提前下载离线轨迹。'
  }
]
