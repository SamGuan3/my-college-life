export type StayTier = '驿站' | '经济' | '舒适'

export type PoiType = '餐饮' | '超市' | '药店' | '车店' | '打卡点'

export interface NearbyPoi {
  type: PoiType
  name: string
  distance: string
  lat: number
  lng: number
}

export interface StayOption {
  id: string
  name: string
  tier: StayTier
  singlePrice: number
  doublePrice: number
  priceNote: string
  hasLaundry: boolean
  laundryInfo: string
  distanceToRouteKm: number
  distanceText: string
  phone: string
  bikeStorage: string
  recommendedLaundry150: boolean
  lat: number
  lng: number
  nearbyPois: NearbyPoi[]
}

export interface StayStop {
  id: string
  cityName: string
  areaNote: string
  options: StayOption[]
}

export const HAINAN_STAYS: Record<string, StayStop> = {
  haikou: {
    id: 'haikou',
    cityName: '海口（起点/终点）',
    areaNote: '靠近新海港广场或海甸岛/美兰区租车点，方便次日发车或还车',
    options: [
      {
        id: 'haikou-517',
        name: '517 骑行驿站（海口新埠岛店）',
        tier: '驿站',
        singlePrice: 55,
        doublePrice: 138,
        priceNote: '公开参考价（床位约45元/晚），旺季浮动',
        hasLaundry: true,
        laundryInfo: '驿站提供自助洗衣与晾晒区（烘干情况请电话核实）',
        distanceToRouteKm: 16.5,
        distanceText: '距新海港起点约 16.5 km（靠海甸/新埠租车区）',
        phone: '0898-66217315 / 18976472066',
        bikeStorage: '室内专用停放区，骑行友好',
        recommendedLaundry150: true,
        lat: 20.0685,
        lng: 110.3545,
        nearbyPois: [
          { type: '车店', name: '517 骑行驿站租车与维修点', distance: '本店', lat: 20.0685, lng: 110.3545 },
          { type: '餐饮', name: '海甸岛海南粉/老爸茶片区', distance: '1.8 km', lat: 20.0612, lng: 110.3410 },
          { type: '超市', name: '万福隆超市（海甸店）', distance: '2.2 km', lat: 20.0568, lng: 110.3350 },
          { type: '打卡点', name: '海口钟楼/骑楼老街', distance: '4.5 km', lat: 20.0445, lng: 110.3396 }
        ]
      },
      {
        id: 'haikou-westcoast-eco',
        name: '新海港/秀英区连锁经济酒店（参考如汉庭/尚客优类）',
        tier: '经济',
        singlePrice: 145,
        doublePrice: 158,
        priceNote: '淡季公开参考价，节假日上浮',
        hasLaundry: true,
        laundryInfo: '主流连锁多配自助洗烘一体机（订房前确认）',
        distanceToRouteKm: 1.8,
        distanceText: '距新海港起点约 1.8 km',
        phone: '未查到·电话问',
        bikeStorage: '通常可与前台沟通推入房间或放监控大堂',
        recommendedLaundry150: true,
        lat: 20.0365,
        lng: 110.1610,
        nearbyPois: [
          { type: '打卡点', name: '新海港广场（官方0km起点）', distance: '1.8 km', lat: 20.0460, lng: 110.1480 },
          { type: '超市', name: 'cdf海口国际免税城周边便利店', distance: '1.2 km', lat: 20.0410, lng: 110.1552 },
          { type: '餐饮', name: '粤海大道简餐/快餐街区', distance: '0.8 km', lat: 20.0320, lng: 110.1585 },
          { type: '药店', name: '秀英片区连锁药房', distance: '2.0 km', lat: 20.0255, lng: 110.1695 }
        ]
      },
      {
        id: 'haikou-comfort',
        name: '海口西海岸滨海大道舒适型酒店',
        tier: '舒适',
        singlePrice: 268,
        doublePrice: 298,
        priceNote: '参考价，11月–4月旺季易涨价',
        hasLaundry: true,
        laundryInfo: '配备自助洗衣房（带烘干）或送洗服务',
        distanceToRouteKm: 3.5,
        distanceText: '距路线约 0.4 km（滨海大道沿线）',
        phone: '未查到·电话问',
        bikeStorage: '室内车库或大堂寄存（提前报备）',
        recommendedLaundry150: false,
        lat: 20.0472,
        lng: 110.2145,
        nearbyPois: [
          { type: '打卡点', name: '假日海滩', distance: '2.5 km', lat: 20.0456, lng: 110.2330 },
          { type: '餐饮', name: '西海岸海鲜大排档', distance: '1.1 km', lat: 20.0422, lng: 110.2215 },
          { type: '超市', name: '旺佳旺超市（西海岸附近）', distance: '3.0 km', lat: 20.0310, lng: 110.2512 }
        ]
      }
    ]
  },
  lingao: {
    id: 'lingao',
    cityName: '临高（调楼镇/临高角）',
    areaNote: '西线首日经典落脚点，镇区民宿多，建议早订并确认单车入室',
    options: [
      {
        id: 'lingao-eco-laundry',
        name: '临高县城连锁经济酒店（如城市便捷/尚客优类）',
        tier: '经济',
        singlePrice: 132,
        doublePrice: 148,
        priceNote: '淡季公开参考价，出发前平台核实',
        hasLaundry: true,
        laundryInfo: '通常配公共自助洗衣房（烘干功能请电话确认）',
        distanceToRouteKm: 8.5,
        distanceText: '距沿海主线约 8.5 km（县城补给全）',
        phone: '未查到·电话问',
        bikeStorage: '一般允许擦净后推入房间',
        recommendedLaundry150: true,
        lat: 19.9125,
        lng: 109.6895,
        nearbyPois: [
          { type: '餐饮', name: '临高县城烤乳猪餐馆街', distance: '0.6 km', lat: 19.9110, lng: 109.6930 },
          { type: '超市', name: '惠丰超市（临城店参考）', distance: '0.5 km', lat: 19.9150, lng: 109.6870 },
          { type: '药店', name: '临城镇中心药店', distance: '0.4 km', lat: 19.9135, lng: 109.6915 },
          { type: '车店', name: '县城单车维修/电动车铺', distance: '0.9 km', lat: 19.9080, lng: 109.6845 }
        ]
      },
      {
        id: 'lingao-diaolou',
        name: '调楼镇蓝色之海民宿 / 骑行合作客栈',
        tier: '驿站',
        singlePrice: 118,
        doublePrice: 140,
        priceNote: '公开游记参考价 130–200 元区间',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（小镇民宿多为家用洗衣机或手洗晾晒）',
        distanceToRouteKm: 0.4,
        distanceText: '距沿海路线约 0.4 km',
        phone: '未查到·电话问',
        bikeStorage: '独立院落或一楼走廊存放，骑友常用点',
        recommendedLaundry150: false,
        lat: 20.0020,
        lng: 109.7215,
        nearbyPois: [
          { type: '打卡点', name: '临高角解放公园/灯塔', distance: '1.6 km', lat: 20.0085, lng: 109.7130 },
          { type: '餐饮', name: '调楼镇海鲜小炒', distance: '0.3 km', lat: 19.9995, lng: 109.7240 },
          { type: '超市', name: '镇区小卖部/便利店', distance: '0.2 km', lat: 20.0010, lng: 109.7220 }
        ]
      },
      {
        id: 'lingao-resort',
        name: '临高碧桂园金沙滩酒店（周边参考）',
        tier: '舒适',
        singlePrice: 310,
        doublePrice: 348,
        priceNote: '公开参考价 300–500 元，淡旺季差异大',
        hasLaundry: true,
        laundryInfo: '提供付费洗熨或自助洗衣设备（以门店为准）',
        distanceToRouteKm: 1.2,
        distanceText: '距环岛旅游公路约 1.2 km',
        phone: '未查到·电话问',
        bikeStorage: '提前沟通前台停放室内行李间或客房',
        recommendedLaundry150: false,
        lat: 19.9912,
        lng: 109.6105,
        nearbyPois: [
          { type: '打卡点', name: '金沙滩海岸线', distance: '0.3 km', lat: 19.9935, lng: 109.6085 },
          { type: '餐饮', name: '酒店及周边简餐', distance: '0.5 km', lat: 19.9890, lng: 109.6130 }
        ]
      }
    ]
  },
  yangpu: {
    id: 'yangpu',
    cityName: '洋浦 / 儋州海花岛',
    areaNote: '海花岛公寓房源多性价比高；洋浦城区生活补给更集中',
    options: [
      {
        id: 'yangpu-haihua-apt',
        name: '儋州海花岛度假公寓（含洗衣机房型参考）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 155,
        priceNote: '公开参考价 100–250 元，淡旺季波动明显',
        hasLaundry: true,
        laundryInfo: '多数公寓房间自带滚筒洗衣机（订房确认是否带烘干）',
        distanceToRouteKm: 2.1,
        distanceText: '距环岛路线约 2.1 km（入岛桥直达）',
        phone: '未查到·电话问',
        bikeStorage: '通常可推进公寓入户玄关或电梯直达房间',
        recommendedLaundry150: true,
        lat: 19.6585,
        lng: 109.1680,
        nearbyPois: [
          { type: '打卡点', name: '海花岛双子沙滩/日落观景点', distance: '1.2 km', lat: 19.6620, lng: 109.1620 },
          { type: '餐饮', name: '海花岛风情饮食街', distance: '0.9 km', lat: 19.6560, lng: 109.1720 },
          { type: '超市', name: '岛内连锁便利店', distance: '0.4 km', lat: 19.6578, lng: 109.1695 },
          { type: '打卡点', name: '洋浦千年古盐田', distance: '11.5 km', lat: 19.7082, lng: 109.1885 }
        ]
      },
      {
        id: 'yangpu-station',
        name: '洋浦干冲区经济旅社 / 骑友驿站合作点',
        tier: '驿站',
        singlePrice: 95,
        doublePrice: 125,
        priceNote: '参考价，靠近古盐田渡口方向',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（部分小旅社无公共烘干机）',
        distanceToRouteKm: 0.6,
        distanceText: '距洋浦古盐田路线约 0.6 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼大厅或院内看管',
        recommendedLaundry150: false,
        lat: 19.7130,
        lng: 109.1950,
        nearbyPois: [
          { type: '打卡点', name: '洋浦千年古盐田', distance: '1.2 km', lat: 19.7082, lng: 109.1885 },
          { type: '餐饮', name: '干冲区海鲜小吃店', distance: '0.3 km', lat: 19.7145, lng: 109.1970 },
          { type: '药店', name: '洋浦便民药店', distance: '0.5 km', lat: 19.7115, lng: 109.1990 }
        ]
      },
      {
        id: 'yangpu-comfort',
        name: '儋州洋浦美居酒店 / 中端商务酒店',
        tier: '舒适',
        singlePrice: 245,
        doublePrice: 278,
        priceNote: '公开参考价 200–350 元区间',
        hasLaundry: true,
        laundryInfo: '配备自助洗烘一体洗衣房',
        distanceToRouteKm: 3.8,
        distanceText: '距沿海线约 3.8 km（洋浦主城区）',
        phone: '未查到·电话问',
        bikeStorage: '可提前联系前台安排室内安全停放',
        recommendedLaundry150: false,
        lat: 19.7365,
        lng: 109.2210,
        nearbyPois: [
          { type: '超市', name: '洋浦城区商超', distance: '0.7 km', lat: 19.7340, lng: 109.2240 },
          { type: '餐饮', name: '新英湾周边餐饮', distance: '1.0 km', lat: 19.7395, lng: 109.2185 },
          { type: '车店', name: '洋浦汽摩/单车补气修理点', distance: '1.4 km', lat: 19.7320, lng: 109.2280 }
        ]
      }
    ]
  },
  qiziwan: {
    id: 'qiziwan',
    cityName: '昌江（棋子湾/昌化镇）',
    areaNote: '棋子湾商业相对集中于酒店群，镇区经济型选择更多',
    options: [
      {
        id: 'qiziwan-eco-laundry',
        name: '昌江棋子湾/昌化镇精选经济民宿（参考得源类）',
        tier: '经济',
        singlePrice: 138,
        doublePrice: 162,
        priceNote: '公开游记参考价 150–280 元区间，淡季约 150–170',
        hasLaundry: true,
        laundryInfo: '特色民宿多备有自助洗衣机（是否带烘干请电话确认）',
        distanceToRouteKm: 0.7,
        distanceText: '距棋子湾路线约 0.7 km',
        phone: '未查到·电话问',
        bikeStorage: '院子宽敞，可推进室内廊道防海风盐雾',
        recommendedLaundry150: true,
        lat: 19.3540,
        lng: 108.7755,
        nearbyPois: [
          { type: '打卡点', name: '棋子湾大角/峻灵王庙礁石区', distance: '1.1 km', lat: 19.3575, lng: 108.7695 },
          { type: '餐饮', name: '昌化镇海鲜烧烤排档', distance: '3.2 km', lat: 19.3310, lng: 108.7420 },
          { type: '超市', name: '棋子湾小卖部/便利店', distance: '0.5 km', lat: 19.3522, lng: 108.7785 }
        ]
      },
      {
        id: 'qiziwan-station',
        name: '昌化镇老街经济宾馆',
        tier: '驿站',
        singlePrice: 98,
        doublePrice: 128,
        priceNote: '参考价，乡镇条件基础',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（无商用自助洗衣房，建议自带速干洗涤剂）',
        distanceToRouteKm: 1.5,
        distanceText: '距主线约 1.5 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼店堂过夜存放',
        recommendedLaundry150: false,
        lat: 19.3325,
        lng: 108.7445,
        nearbyPois: [
          { type: '餐饮', name: '昌化镇夜市/粉店', distance: '0.2 km', lat: 19.3318, lng: 108.7438 },
          { type: '药店', name: '昌化卫生院旁药店', distance: '0.4 km', lat: 19.3340, lng: 108.7460 },
          { type: '超市', name: '镇区百货超市', distance: '0.3 km', lat: 19.3310, lng: 108.7455 }
        ]
      },
      {
        id: 'qiziwan-resort',
        name: '棋子湾开元度假村 / 海上丝路酒店（参考）',
        tier: '舒适',
        singlePrice: 420,
        doublePrice: 468,
        priceNote: '公开参考价 400–800 元+，一线海景度假型',
        hasLaundry: true,
        laundryInfo: '酒店提供送洗服务（收费），部分房型需电话问',
        distanceToRouteKm: 0.5,
        distanceText: '距棋子湾旅游公路约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '需提前联系礼宾部确认寄存方案',
        recommendedLaundry150: false,
        lat: 19.3665,
        lng: 108.7860,
        nearbyPois: [
          { type: '打卡点', name: '闲敲棋子驿站', distance: '1.5 km', lat: 19.3610, lng: 108.7780 },
          { type: '打卡点', name: '棋子湾落日沙滩', distance: '0.2 km', lat: 19.3672, lng: 108.7835 }
        ]
      }
    ]
  },
  dongfang: {
    id: 'dongfang',
    cityName: '东方市（八所镇）',
    areaNote: '西线最大补给城市（高铁站/商超/车店齐全），拆分 D4 优选落脚点',
    options: [
      {
        id: 'dongfang-eco-laundry',
        name: '东方市区主流连锁酒店（如汉庭/如家精选类）',
        tier: '经济',
        singlePrice: 138,
        doublePrice: 158,
        priceNote: '公开参考价，淡季约 140–180 元',
        hasLaundry: true,
        laundryInfo: '标准配置公共自助洗衣房（带烘干机）',
        distanceToRouteKm: 2.2,
        distanceText: '距鱼鳞洲沿海线约 2.2 km（靠万达/高铁商圈）',
        phone: '未查到·电话问',
        bikeStorage: '一般允许擦净车胎推进房间',
        recommendedLaundry150: true,
        lat: 19.1012,
        lng: 108.6520,
        nearbyPois: [
          { type: '超市', name: '东方万达广场/大型超市', distance: '1.5 km', lat: 19.1055, lng: 108.6610 },
          { type: '车店', name: '八所镇捷安特/单车维修点（出发前核实）', distance: '1.2 km', lat: 19.0985, lng: 108.6560 },
          { type: '打卡点', name: '鱼鳞洲风车灯塔', distance: '3.2 km', lat: 19.1015, lng: 108.6245 },
          { type: '药店', name: '八所镇连锁药店', distance: '0.4 km', lat: 19.1002, lng: 108.6535 }
        ]
      },
      {
        id: 'dongfang-station',
        name: '东方八所镇骑行友好快捷宾馆',
        tier: '驿站',
        singlePrice: 105,
        doublePrice: 132,
        priceNote: '参考价，临近国道与市区主干道',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（部分宾馆仅提供顶楼晾晒）',
        distanceToRouteKm: 1.8,
        distanceText: '距鱼鳞洲约 2.8 km',
        phone: '未查到·电话问',
        bikeStorage: '室内一楼停车区',
        recommendedLaundry150: false,
        lat: 19.0940,
        lng: 108.6495,
        nearbyPois: [
          { type: '餐饮', name: '东方烤乳猪/四更烤猪街区', distance: '0.8 km', lat: 19.0962, lng: 108.6540 },
          { type: '超市', name: '八所百货/便民超市', distance: '0.4 km', lat: 19.0950, lng: 108.6480 }
        ]
      },
      {
        id: 'dongfang-comfort',
        name: '东方禾雀花酒店 / 城区商务酒店（参考）',
        tier: '舒适',
        singlePrice: 215,
        doublePrice: 248,
        priceNote: '公开参考价 180–300 元区间',
        hasLaundry: true,
        laundryInfo: '配自助洗衣房（带烘干，以门店实时说明为准）',
        distanceToRouteKm: 2.5,
        distanceText: '距主线约 2.5 km',
        phone: '未查到·电话问',
        bikeStorage: '有停车场与大堂看管，建议提前沟通入室',
        recommendedLaundry150: false,
        lat: 19.1085,
        lng: 108.6650,
        nearbyPois: [
          { type: '餐饮', name: '万达商圈餐饮群', distance: '0.6 km', lat: 19.1055, lng: 108.6610 },
          { type: '超市', name: '万达永辉/生鲜超市', distance: '0.6 km', lat: 19.1060, lng: 108.6618 }
        ]
      }
    ]
  },
  longmuwan: {
    id: 'longmuwan',
    cityName: '乐东 · 龙沐湾',
    areaNote: '中国落日海滩之一，沿海度假公寓常自带洗衣机，拆分 D4 方案 B',
    options: [
      {
        id: 'longmuwan-apt',
        name: '龙沐湾沿海度假公寓（带洗衣机参考）',
        tier: '经济',
        singlePrice: 138,
        doublePrice: 160,
        priceNote: '公开参考价 150–300 元区间（淡季约 150–170）',
        hasLaundry: true,
        laundryInfo: '公寓房型多自带家用洗衣机（阳台可晾晒）',
        distanceToRouteKm: 0.4,
        distanceText: '距沿海旅游公路约 0.4 km',
        phone: '未查到·电话问',
        bikeStorage: '宽敞阳台/玄关可放单车，避开露天海风',
        recommendedLaundry150: true,
        lat: 18.6120,
        lng: 108.7585,
        nearbyPois: [
          { type: '打卡点', name: '龙沐湾落日沙滩', distance: '0.4 km', lat: 18.6095, lng: 108.7545 },
          { type: '超市', name: '小区底商便利店', distance: '0.3 km', lat: 18.6130, lng: 108.7602 },
          { type: '餐饮', name: '佛罗镇/龙沐湾海鲜餐厅', distance: '0.8 km', lat: 18.6165, lng: 108.7640 }
        ]
      },
      {
        id: 'longmuwan-town',
        name: '佛罗镇经济宾馆（靠近龙沐湾内侧）',
        tier: '驿站',
        singlePrice: 92,
        doublePrice: 120,
        priceNote: '参考价，乡镇小宾馆',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（无自助洗衣房，需手洗）',
        distanceToRouteKm: 2.8,
        distanceText: '距龙沐湾沿海线约 2.8 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼室内大厅存放',
        recommendedLaundry150: false,
        lat: 18.6345,
        lng: 108.7890,
        nearbyPois: [
          { type: '餐饮', name: '佛罗镇宵夜/粉店', distance: '0.2 km', lat: 18.6355, lng: 108.7905 },
          { type: '药店', name: '镇区药房', distance: '0.3 km', lat: 18.6335, lng: 108.7880 }
        ]
      },
      {
        id: 'longmuwan-wyndham',
        name: '龙沐湾温德姆至尊豪廷大酒店（参考）',
        tier: '舒适',
        singlePrice: 520,
        doublePrice: 560,
        priceNote: '公开参考价 500–900 元+，五星度假酒店',
        hasLaundry: true,
        laundryInfo: '酒店付费专业洗衣服务（以实时价目表为准）',
        distanceToRouteKm: 0.2,
        distanceText: '紧邻龙沐湾海滩',
        phone: '未查到·电话问',
        bikeStorage: '需提前致电礼宾部确认寄存',
        recommendedLaundry150: false,
        lat: 18.6062,
        lng: 108.7555,
        nearbyPois: [
          { type: '打卡点', name: '龙沐湾栈桥落日机位', distance: '0.2 km', lat: 18.6050, lng: 108.7535 },
          { type: '餐饮', name: '酒店及周边餐饮', distance: '0.3 km', lat: 18.6075, lng: 108.7575 }
        ]
      }
    ]
  },
  yinggehai: {
    id: 'yinggehai',
    cityName: '乐东 · 莺歌海',
    areaNote: '古朴盐场渔港小镇，无大型商业酒店群，建议尽早抵达锁定房源',
    options: [
      {
        id: 'yinggehai-inn',
        name: '莺歌海镇渔港便民旅社 / 客栈',
        tier: '驿站',
        singlePrice: 95,
        doublePrice: 128,
        priceNote: '公开参考价 100–180 元区间，设施较基础',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（传统小旅社极少有公共自助洗衣房，多为手洗）',
        distanceToRouteKm: 0.5,
        distanceText: '距莺歌踏浪驿站方向约 1.2 km',
        phone: '未查到·电话问',
        bikeStorage: '老板通常允许搬入一楼大厅或客房看管',
        recommendedLaundry150: false,
        lat: 18.5142,
        lng: 108.6980,
        nearbyPois: [
          { type: '打卡点', name: '莺歌踏浪驿站', distance: '1.2 km', lat: 18.5085, lng: 108.6915 },
          { type: '打卡点', name: '莺歌海盐场观景点', distance: '2.0 km', lat: 18.5190, lng: 108.7160 },
          { type: '餐饮', name: '莺歌海镇大排档', distance: '0.3 km', lat: 18.5130, lng: 108.6995 },
          { type: '超市', name: '镇区日杂小超市', distance: '0.2 km', lat: 18.5150, lng: 108.6975 }
        ]
      },
      {
        id: 'yinggehai-eco',
        name: '莺歌海镇精品海景民宿（参考）',
        tier: '经济',
        singlePrice: 135,
        doublePrice: 165,
        priceNote: '参考价，节假日波动大',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（订房前确认是否有家用洗衣机）',
        distanceToRouteKm: 0.3,
        distanceText: '距沿海主线约 0.3 km',
        phone: '未查到·电话问',
        bikeStorage: '室内或小院停放',
        recommendedLaundry150: false,
        lat: 18.5105,
        lng: 108.6945,
        nearbyPois: [
          { type: '打卡点', name: '莺歌海灯塔海堤', distance: '0.6 km', lat: 18.5060, lng: 108.6895 },
          { type: '药店', name: '莺歌海镇卫生院周边药房', distance: '0.8 km', lat: 18.5160, lng: 108.7010 }
        ]
      },
      {
        id: 'yinggehai-huangliu',
        name: '黄流镇舒适商务酒店（距莺歌海约12km）',
        tier: '舒适',
        singlePrice: 178,
        doublePrice: 205,
        priceNote: '参考价，若莺歌海房满可改住黄流镇',
        hasLaundry: true,
        laundryInfo: '镇区较新商务酒店多备洗衣机，具体电话核实',
        distanceToRouteKm: 11.8,
        distanceText: '距莺歌海沿海线约 12 km（餐饮丰富）',
        phone: '未查到·电话问',
        bikeStorage: '室内大堂/客房',
        recommendedLaundry150: false,
        lat: 18.4970,
        lng: 108.7865,
        nearbyPois: [
          { type: '餐饮', name: '黄流老鸭正宗门店街', distance: '0.4 km', lat: 18.4962, lng: 108.7890 },
          { type: '超市', name: '黄流镇综合超市', distance: '0.5 km', lat: 18.4985, lng: 108.7850 }
        ]
      }
    ]
  },
  sanya: {
    id: 'sanya',
    cityName: '三亚（三亚湾/大东海）',
    areaNote: '半程补给与休整大本营，还车/修车/洗衣/美食选择最丰富',
    options: [
      {
        id: 'sanya-bay-laundry',
        name: '三亚湾轻居/连锁经济酒店（参考含洗烘）',
        tier: '经济',
        singlePrice: 152,
        doublePrice: 172,
        priceNote: '淡季公开参考价 160–300 元（春节旺季暴涨）',
        hasLaundry: true,
        laundryInfo: '主流连锁及拎包公寓普遍配备自助洗烘一体机',
        distanceToRouteKm: 0.6,
        distanceText: '距椰梦长廊路线约 0.6 km',
        phone: '未查到·电话问',
        bikeStorage: '一般允许擦净推进房间',
        recommendedLaundry150: true,
        lat: 18.2685,
        lng: 109.4920,
        nearbyPois: [
          { type: '打卡点', name: '三亚湾椰梦长廊', distance: '0.6 km', lat: 18.2630, lng: 109.4865 },
          { type: '餐饮', name: '第一市场海鲜与清补凉', distance: '3.2 km', lat: 18.2508, lng: 109.5095 },
          { type: '车店', name: '三亚517/专业自行车维修点', distance: '2.6 km', lat: 18.2590, lng: 109.5020 },
          { type: '药店', name: '三亚湾连锁药房', distance: '0.3 km', lat: 18.2672, lng: 109.4935 }
        ]
      },
      {
        id: 'sanya-517',
        name: '三亚 517 骑行驿站 / 青年旅舍片区',
        tier: '驿站',
        singlePrice: 68,
        doublePrice: 158,
        priceNote: '公开参考价，床位约 50–80 元/人',
        hasLaundry: true,
        laundryInfo: '青旅多配备投币/自助洗衣机与阳台晾晒',
        distanceToRouteKm: 1.5,
        distanceText: '距三亚湾主线约 1.5 km',
        phone: '未查到·电话问',
        bikeStorage: '骑行主题驿站友好停放，支持异地还车对接',
        recommendedLaundry150: true,
        lat: 18.2575,
        lng: 109.5035,
        nearbyPois: [
          { type: '车店', name: '驿站还车及维修对接点', distance: '本店', lat: 18.2575, lng: 109.5035 },
          { type: '超市', name: '旺豪超市（市区参考）', distance: '1.1 km', lat: 18.2542, lng: 109.5110 },
          { type: '打卡点', name: '鹿回头风景区入口', distance: '4.5 km', lat: 18.2275, lng: 109.5032 }
        ]
      },
      {
        id: 'sanya-dadonghai',
        name: '大东海海景度假酒店（参考）',
        tier: '舒适',
        singlePrice: 338,
        doublePrice: 388,
        priceNote: '参考价，旺季浮动较大',
        hasLaundry: true,
        laundryInfo: '配备自助洗衣房或收费送洗',
        distanceToRouteKm: 1.8,
        distanceText: '距东线出城主路约 1.2 km',
        phone: '未查到·电话问',
        bikeStorage: '提前致电确认单车存放',
        recommendedLaundry150: false,
        lat: 18.2215,
        lng: 109.5240,
        nearbyPois: [
          { type: '打卡点', name: '大东海沙滩广场', distance: '0.3 km', lat: 18.2195, lng: 109.5215 },
          { type: '餐饮', name: '大东海滨海餐厅街', distance: '0.5 km', lat: 18.2230, lng: 109.5260 }
        ]
      }
    ]
  },
  lingshui: {
    id: 'lingshui',
    cityName: '陵水（县城/清水湾）',
    areaNote: '县城连锁经济酒店密集；清水湾度假公寓多自带洗衣机',
    options: [
      {
        id: 'lingshui-eco-laundry',
        name: '陵水县城连锁经济酒店（参考如汉庭/尚客优类）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 152,
        priceNote: '公开参考价 110–200 元（非春节）',
        hasLaundry: true,
        laundryInfo: '标准自助洗衣房（带烘干功能，订房核实）',
        distanceToRouteKm: 1.2,
        distanceText: '距东线路线约 1.2 km（吃陵水酸粉方便）',
        phone: '未查到·电话问',
        bikeStorage: '通常允许推进房间',
        recommendedLaundry150: true,
        lat: 18.5065,
        lng: 110.0375,
        nearbyPois: [
          { type: '餐饮', name: '陵水酸粉老店片区', distance: '0.6 km', lat: 18.5050, lng: 110.0395 },
          { type: '超市', name: '富陵广场/大型超市', distance: '0.8 km', lat: 18.5082, lng: 110.0410 },
          { type: '药店', name: '县城中心连锁药店', distance: '0.4 km', lat: 18.5058, lng: 110.0360 }
        ]
      },
      {
        id: 'lingshui-clearbay',
        name: '清水湾托管度假公寓（含洗衣机参考）',
        tier: '驿站',
        singlePrice: 145,
        doublePrice: 168,
        priceNote: '公开参考价 150–280 元区间',
        hasLaundry: true,
        laundryInfo: '公寓房型多直接自带独立洗衣机',
        distanceToRouteKm: 0.5,
        distanceText: '紧邻清水湾海岸线',
        phone: '未查到·电话问',
        bikeStorage: '可推进公寓室内',
        recommendedLaundry150: true,
        lat: 18.4360,
        lng: 109.9155,
        nearbyPois: [
          { type: '打卡点', name: '清水湾自由灯塔', distance: '1.8 km', lat: 18.4265, lng: 109.9270 },
          { type: '超市', name: '湾区商业街便利店', distance: '0.5 km', lat: 18.4342, lng: 109.9180 }
        ]
      },
      {
        id: 'lingshui-comfort',
        name: '香水湾/陵水舒适度假酒店',
        tier: '舒适',
        singlePrice: 320,
        doublePrice: 368,
        priceNote: '参考价，临海度假定位',
        hasLaundry: true,
        laundryInfo: '提供收费送洗或自助洗衣设备',
        distanceToRouteKm: 0.4,
        distanceText: '距春澜香水驿站附近约 1 km',
        phone: '未查到·电话问',
        bikeStorage: '提前确认室内寄存',
        recommendedLaundry150: false,
        lat: 18.5565,
        lng: 110.1180,
        nearbyPois: [
          { type: '打卡点', name: '春澜香水驿站/分界洲远眺', distance: '1.0 km', lat: 18.5582, lng: 110.1235 }
        ]
      }
    ]
  },
  xinglong: {
    id: 'xinglong',
    cityName: '万宁 · 兴隆镇 / 石梅湾',
    areaNote: '老牌温泉旅游镇，性价比高，骑完牛岭/石梅湾后的绝佳休整地',
    options: [
      {
        id: 'xinglong-eco-laundry',
        name: '兴隆镇老牌温泉酒店 / 连锁经济酒店',
        tier: '经济',
        singlePrice: 132,
        doublePrice: 158,
        priceNote: '淡季公开参考价 130–200 元（部分含温泉泡池）',
        hasLaundry: true,
        laundryInfo: '配备自助洗衣机/烘干设备（出发前电话确认）',
        distanceToRouteKm: 1.5,
        distanceText: '距兴隆咖啡谷/镇中心约 0.6 km',
        phone: '未查到·电话问',
        bikeStorage: '通常允许推进房间或放一楼室内',
        recommendedLaundry150: true,
        lat: 18.7385,
        lng: 110.2115,
        nearbyPois: [
          { type: '餐饮', name: '兴隆南洋风味街/咖啡馆', distance: '0.5 km', lat: 18.7370, lng: 110.2140 },
          { type: '超市', name: '兴隆农贸市场周边超市', distance: '0.7 km', lat: 18.7405, lng: 110.2130 },
          { type: '打卡点', name: '兴隆热带植物园', distance: '3.0 km', lat: 18.7320, lng: 110.1945 },
          { type: '药店', name: '兴隆中心药店', distance: '0.4 km', lat: 18.7392, lng: 110.2102 }
        ]
      },
      {
        id: 'xinglong-shimei',
        name: '日月湾/石梅湾冲浪青年旅舍',
        tier: '驿站',
        singlePrice: 75,
        doublePrice: 168,
        priceNote: '参考价，冲浪季周末易满房',
        hasLaundry: true,
        laundryInfo: '冲浪客栈多备自助洗衣机与户外冲淋晾晒区',
        distanceToRouteKm: 0.3,
        distanceText: '紧邻日月逐浪驿站/石梅湾海滨公路',
        phone: '未查到·电话问',
        bikeStorage: '院内架放或入室',
        recommendedLaundry150: true,
        lat: 18.6225,
        lng: 110.2205,
        nearbyPois: [
          { type: '打卡点', name: '日月湾最美海滨公路/教堂', distance: '0.4 km', lat: 18.6215, lng: 110.2190 },
          { type: '打卡点', name: '石梅湾凤凰九里书屋', distance: '5.5 km', lat: 18.6650, lng: 110.2890 },
          { type: '餐饮', name: '日月湾咖啡与简餐街', distance: '0.3 km', lat: 18.6238, lng: 110.2218 }
        ]
      },
      {
        id: 'xinglong-comfort',
        name: '神州半岛 / 石梅湾度假酒店（参考）',
        tier: '舒适',
        singlePrice: 368,
        doublePrice: 418,
        priceNote: '参考价，海湾高端度假区',
        hasLaundry: true,
        laundryInfo: '专业付费洗衣服务',
        distanceToRouteKm: 0.8,
        distanceText: '距海岸旅游公路约 0.8 km',
        phone: '未查到·电话问',
        bikeStorage: '需提前联系礼宾部',
        recommendedLaundry150: false,
        lat: 18.6860,
        lng: 110.3520,
        nearbyPois: [
          { type: '打卡点', name: '神州半岛红白灯塔', distance: '1.8 km', lat: 18.6815, lng: 110.3690 }
        ]
      }
    ]
  },
  boao: {
    id: 'boao',
    cityName: '琼海 · 博鳌镇',
    areaNote: '骑行氛围浓厚，青旅、民宿、快捷酒店扎堆，老街补给便利',
    options: [
      {
        id: 'boao-eco-laundry',
        name: '博鳌镇经济连锁/主题客栈（带洗衣机参考）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 155,
        priceNote: '公开参考价 140–260 元区间',
        hasLaundry: true,
        laundryInfo: '多配自助洗衣机（烘干功能请提前电话问）',
        distanceToRouteKm: 0.5,
        distanceText: '距海的故事/玉带滩路线约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '多数客栈骑行友好，允许推进室内大厅或房间',
        recommendedLaundry150: true,
        lat: 19.1585,
        lng: 110.5855,
        nearbyPois: [
          { type: '打卡点', name: '博鳌「海的故事」', distance: '0.7 km', lat: 19.1545, lng: 110.5910 },
          { type: '餐饮', name: '博鳌老街/杂粮清补凉', distance: '0.4 km', lat: 19.1570, lng: 110.5835 },
          { type: '超市', name: '镇区便利超市', distance: '0.3 km', lat: 19.1592, lng: 110.5842 },
          { type: '药店', name: '博鳌镇药店', distance: '0.5 km', lat: 19.1605, lng: 110.5825 }
        ]
      },
      {
        id: 'boao-hostel',
        name: '博鳌骑行/冲浪青年旅舍',
        tier: '驿站',
        singlePrice: 55,
        doublePrice: 145,
        priceNote: '公开参考价，床位约 40–60 元/人',
        hasLaundry: true,
        laundryInfo: '配有公共自助洗衣机与露台晾晒',
        distanceToRouteKm: 0.4,
        distanceText: '距沿海主线约 0.4 km',
        phone: '未查到·电话问',
        bikeStorage: '专设车友单车停放区',
        recommendedLaundry150: true,
        lat: 19.1610,
        lng: 110.5875,
        nearbyPois: [
          { type: '打卡点', name: '流金玉带驿站', distance: '1.8 km', lat: 19.1415, lng: 110.5865 },
          { type: '餐饮', name: '博鳌海鲜排档街', distance: '0.6 km', lat: 19.1558, lng: 110.5890 }
        ]
      },
      {
        id: 'boao-comfort',
        name: '博鳌滨海舒适酒店 / 潭门海景酒店',
        tier: '舒适',
        singlePrice: 258,
        doublePrice: 298,
        priceNote: '参考价，博鳌论坛期间价格骤升',
        hasLaundry: true,
        laundryInfo: '酒店提供洗衣房或送洗服务',
        distanceToRouteKm: 0.8,
        distanceText: '距海岸公路约 0.8 km',
        phone: '未查到·电话问',
        bikeStorage: '联系前台室内停放',
        recommendedLaundry150: false,
        lat: 19.1720,
        lng: 110.5825,
        nearbyPois: [
          { type: '打卡点', name: '潭门渔港（北行约8km）', distance: '8.0 km', lat: 19.2360, lng: 110.6140 }
        ]
      }
    ]
  },
  longlou: {
    id: 'longlou',
    cityName: '文昌 · 龙楼镇',
    areaNote: '航天发射场所在镇，住宿餐饮成熟，距石头公园/铜鼓岭极近',
    options: [
      {
        id: 'longlou-eco-laundry',
        name: '龙楼镇经济酒店 / 航天主题公寓（参考）',
        tier: '经济',
        singlePrice: 135,
        doublePrice: 158,
        priceNote: '淡季公开参考价 130–250 元（火箭发射日暴涨需避开）',
        hasLaundry: true,
        laundryInfo: '公寓及连锁经济酒店多配洗衣机/自助洗衣房（订房核实）',
        distanceToRouteKm: 0.6,
        distanceText: '距环岛旅游公路约 0.6 km',
        phone: '未查到·电话问',
        bikeStorage: '一般允许推进房间或放一楼室内',
        recommendedLaundry150: true,
        lat: 19.6545,
        lng: 110.9750,
        nearbyPois: [
          { type: '餐饮', name: '龙楼文昌鸡与海鲜街', distance: '0.4 km', lat: 19.6530, lng: 110.9765 },
          { type: '超市', name: '龙楼便民大超市', distance: '0.3 km', lat: 19.6552, lng: 110.9735 },
          { type: '打卡点', name: '石头公园海岸', distance: '5.5 km', lat: 19.6710, lng: 111.0290 },
          { type: '药店', name: '龙楼镇药店', distance: '0.4 km', lat: 19.6540, lng: 110.9775 }
        ]
      },
      {
        id: 'longlou-station',
        name: '龙楼镇骑友优选客栈',
        tier: '驿站',
        singlePrice: 105,
        doublePrice: 135,
        priceNote: '参考价，非发射日性价比高',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（多为手洗阳台晾晒）',
        distanceToRouteKm: 0.4,
        distanceText: '距铜鼓岭入口路约 0.4 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼庭院或大厅内停放',
        recommendedLaundry150: false,
        lat: 19.6512,
        lng: 110.9785,
        nearbyPois: [
          { type: '打卡点', name: '铜鼓观日驿站/铜鼓岭', distance: '2.8 km', lat: 19.6605, lng: 111.0080 },
          { type: '餐饮', name: '糟粕醋火锅店', distance: '0.5 km', lat: 19.6538, lng: 110.9755 }
        ]
      },
      {
        id: 'longlou-comfort',
        name: '龙楼鲁能/航天舒适度假酒店（参考）',
        tier: '舒适',
        singlePrice: 288,
        doublePrice: 338,
        priceNote: '参考价，发射窗口期价格翻倍',
        hasLaundry: true,
        laundryInfo: '配备自助洗衣房或付费洗烘',
        distanceToRouteKm: 1.5,
        distanceText: '距淇水湾海滩约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '联系礼宾部寄存',
        recommendedLaundry150: false,
        lat: 19.6310,
        lng: 110.9850,
        nearbyPois: [
          { type: '打卡点', name: '淇水湾火箭观测海滩', distance: '0.5 km', lat: 19.6295, lng: 110.9890 }
        ]
      }
    ]
  },
  mulanwan: {
    id: 'mulanwan',
    cityName: '文昌 · 木兰湾',
    areaNote: '拆分 D10 方案 A（84+76km），灯塔风车绝美但商业极少，提前备餐',
    options: [
      {
        id: 'mulanwan-bnb',
        name: '木兰湾灯塔周边乡村民宿（参考）',
        tier: '驿站',
        singlePrice: 120,
        doublePrice: 150,
        priceNote: '参考价，房源较少建议提前预约',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（乡村民宿少有商用烘干机）',
        distanceToRouteKm: 1.2,
        distanceText: '距木兰湾灯塔约 2.0 km',
        phone: '未查到·电话问',
        bikeStorage: '独立小院或室内大厅',
        recommendedLaundry150: false,
        lat: 20.1450,
        lng: 110.6890,
        nearbyPois: [
          { type: '打卡点', name: '木兰湾灯塔/风车海岸', distance: '2.0 km', lat: 20.1552, lng: 110.6842 },
          { type: '餐饮', name: '渔村简易海鲜排档', distance: '0.8 km', lat: 20.1420, lng: 110.6820 },
          { type: '超市', name: '村口小卖部', distance: '0.6 km', lat: 20.1465, lng: 110.6910 }
        ]
      },
      {
        id: 'mulanwan-eco',
        name: '昌洒/湖山片区经济客栈',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 158,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 4.5,
        distanceText: '距木兰波光驿站方向约 4.5 km',
        phone: '未查到·电话问',
        bikeStorage: '室内走廊或大厅',
        recommendedLaundry150: false,
        lat: 20.1185,
        lng: 110.7120,
        nearbyPois: [
          { type: '打卡点', name: '木兰波光驿站', distance: '4.5 km', lat: 20.1320, lng: 110.6950 }
        ]
      },
      {
        id: 'mulanwan-comfort',
        name: '月亮湾海景公寓（距木兰湾约25km，备选）',
        tier: '舒适',
        singlePrice: 198,
        doublePrice: 238,
        priceNote: '参考价，条件好于木兰湾村内',
        hasLaundry: true,
        laundryInfo: '部分海景公寓房型自带洗衣机',
        distanceToRouteKm: 2.0,
        distanceText: '距月亮湾沿海线约 1.5 km',
        phone: '未查到·电话问',
        bikeStorage: '可推进公寓玄关',
        recommendedLaundry150: false,
        lat: 19.7765,
        lng: 110.9555,
        nearbyPois: [
          { type: '打卡点', name: '月亮湾沙滩公路', distance: '1.5 km', lat: 19.7780, lng: 110.9610 }
        ]
      }
    ]
  },
  puqian: {
    id: 'puqian',
    cityName: '文昌 · 铺前镇',
    areaNote: '拆分 D10 方案 B（104+56km），古镇骑楼糟粕醋出名，商业偏朴素',
    options: [
      {
        id: 'puqian-inn',
        name: '铺前老街骑行友好宾馆 / 民宿',
        tier: '驿站',
        singlePrice: 88,
        doublePrice: 125,
        priceNote: '公开参考价 80–150 元区间',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（多为手洗晾晒，建议自备速干洗涤剂）',
        distanceToRouteKm: 0.4,
        distanceText: '距铺前胜利老街约 0.3 km',
        phone: '未查到·电话问',
        bikeStorage: '提前确认是否可搬进房间或锁在一楼安全区域',
        recommendedLaundry150: false,
        lat: 20.0252,
        lng: 110.5795,
        nearbyPois: [
          { type: '打卡点', name: '铺前骑楼老街', distance: '0.3 km', lat: 20.0265, lng: 110.5808 },
          { type: '餐饮', name: '林花糟粕醋（老街参考）', distance: '0.2 km', lat: 20.0258, lng: 110.5790 },
          { type: '超市', name: '铺前综合便民超市', distance: '0.3 km', lat: 20.0240, lng: 110.5815 },
          { type: '药店', name: '铺前中心药店', distance: '0.4 km', lat: 20.0232, lng: 110.5825 }
        ]
      },
      {
        id: 'puqian-eco',
        name: '铺前镇新式商务小酒店（参考）',
        tier: '经济',
        singlePrice: 118,
        doublePrice: 148,
        priceNote: '参考价，条件比老旅馆整洁',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.8,
        distanceText: '距海文大桥东引桥约 3.5 km',
        phone: '未查到·电话问',
        bikeStorage: '大堂或客房内',
        recommendedLaundry150: false,
        lat: 20.0210,
        lng: 110.5735,
        nearbyPois: [
          { type: '打卡点', name: '海文大桥观景引桥', distance: '3.5 km', lat: 20.0110, lng: 110.5560 }
        ]
      },
      {
        id: 'puqian-comfort',
        name: '江东新区/海口美兰近桥舒适酒店（过桥约16km）',
        tier: '舒适',
        singlePrice: 228,
        doublePrice: 258,
        priceNote: '参考价，过海文大桥后选择更丰富',
        hasLaundry: true,
        laundryInfo: '主流连锁多配自助洗烘洗衣房',
        distanceToRouteKm: 2.0,
        distanceText: '距海文大桥西端约 8 km',
        phone: '未查到·电话问',
        bikeStorage: '可联系前台室内停放',
        recommendedLaundry150: false,
        lat: 20.0385,
        lng: 110.4220,
        nearbyPois: [
          { type: '超市', name: '江东新区便利店/商超', distance: '0.8 km', lat: 20.0365, lng: 110.4240 }
        ]
      }
    ]
  },
  tunchang: {
    id: 'tunchang',
    cityName: '屯昌县城',
    areaNote: '中线进入丘陵山区前最后平缓大站，补给水与零食极重要',
    options: [
      {
        id: 'tunchang-eco-laundry',
        name: '屯昌县城连锁经济酒店（参考）',
        tier: '经济',
        singlePrice: 118,
        doublePrice: 142,
        priceNote: '参考价，县城淡季性价比高',
        hasLaundry: true,
        laundryInfo: '通常配公共自助洗衣机（烘干功能请电话确认）',
        distanceToRouteKm: 0.8,
        distanceText: '距 G224 中线主干道约 0.8 km',
        phone: '未查到·电话问',
        bikeStorage: '通常允许推进房间',
        recommendedLaundry150: true,
        lat: 19.3525,
        lng: 110.1035,
        nearbyPois: [
          { type: '餐饮', name: '屯昌黑猪肉/美食街', distance: '0.5 km', lat: 19.3510, lng: 110.1050 },
          { type: '超市', name: '屯昌中心超市', distance: '0.4 km', lat: 19.3538, lng: 110.1020 },
          { type: '药店', name: '县城连锁药店', distance: '0.3 km', lat: 19.3520, lng: 110.1045 }
        ]
      },
      {
        id: 'tunchang-station',
        name: '屯昌老城区平价宾馆',
        tier: '驿站',
        singlePrice: 85,
        doublePrice: 110,
        priceNote: '参考价，骑友经济落脚',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.5,
        distanceText: '距中线国道约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼室内停放',
        recommendedLaundry150: false,
        lat: 19.3490,
        lng: 110.1010,
        nearbyPois: [
          { type: '车店', name: '县城单车/电动车修补点', distance: '0.7 km', lat: 19.3472, lng: 110.1032 }
        ]
      },
      {
        id: 'tunchang-comfort',
        name: '屯昌县城舒适型商务酒店',
        tier: '舒适',
        singlePrice: 198,
        doublePrice: 228,
        priceNote: '参考价',
        hasLaundry: true,
        laundryInfo: '配备自助洗烘一体房',
        distanceToRouteKm: 1.0,
        distanceText: '距主路线约 1.0 km',
        phone: '未查到·电话问',
        bikeStorage: '可提前沟通入室',
        recommendedLaundry150: false,
        lat: 19.3575,
        lng: 110.1070,
        nearbyPois: [
          { type: '超市', name: '屯昌广场商圈', distance: '0.5 km', lat: 19.3560, lng: 110.1055 }
        ]
      }
    ]
  },
  qiongzhong: {
    id: 'qiongzhong',
    cityName: '琼中县城（营根镇）',
    areaNote: '海南“三江之源”，攀爬五指山阿陀岭前的必经补给站',
    options: [
      {
        id: 'qiongzhong-eco-laundry',
        name: '琼中营根镇连锁经济酒店（参考）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 155,
        priceNote: '参考价，雨林旺季略有上涨',
        hasLaundry: true,
        laundryInfo: '部分县城连锁酒店配有自助洗衣机（烘干请核实）',
        distanceToRouteKm: 0.7,
        distanceText: '距 G224/环雨林公路约 0.7 km',
        phone: '未查到·电话问',
        bikeStorage: '室内大堂或推进房间',
        recommendedLaundry150: true,
        lat: 19.0352,
        lng: 109.8390,
        nearbyPois: [
          { type: '餐饮', name: '营根镇黎苗特色餐饮', distance: '0.4 km', lat: 19.0340, lng: 109.8408 },
          { type: '超市', name: '琼中城区大型超市（爬坡前必补）', distance: '0.5 km', lat: 19.0365, lng: 109.8375 },
          { type: '药店', name: '营根镇药店', distance: '0.3 km', lat: 19.0348, lng: 109.8382 }
        ]
      },
      {
        id: 'qiongzhong-station',
        name: '琼中骑友常用平价旅馆',
        tier: '驿站',
        singlePrice: 90,
        doublePrice: 118,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.5,
        distanceText: '距国道约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼大厅存放',
        recommendedLaundry150: false,
        lat: 19.0320,
        lng: 109.8365,
        nearbyPois: [
          { type: '车店', name: '镇区单车维修/打气点', distance: '0.6 km', lat: 19.0310, lng: 109.8385 }
        ]
      },
      {
        id: 'qiongzhong-comfort',
        name: '琼中百花岭/城区舒适酒店（参考）',
        tier: '舒适',
        singlePrice: 238,
        doublePrice: 278,
        priceNote: '参考价',
        hasLaundry: true,
        laundryInfo: '支持送洗或自助洗衣设备',
        distanceToRouteKm: 2.5,
        distanceText: '距百花岭景区方向约 4 km',
        phone: '未查到·电话问',
        bikeStorage: '联系前台安全停放',
        recommendedLaundry150: false,
        lat: 19.0480,
        lng: 109.8490,
        nearbyPois: [
          { type: '打卡点', name: '百花岭瀑布风景区', distance: '6.5 km', lat: 19.0185, lng: 109.8650 }
        ]
      }
    ]
  },
  wuzhishan: {
    id: 'wuzhishan',
    cityName: '五指山市（冲山镇/水满乡）',
    areaNote: '中线最高点所在，山区早晚凉爽湿气大，烘干机很实用',
    options: [
      {
        id: 'wuzhishan-eco-laundry',
        name: '五指山市区连锁经济酒店（参考）',
        tier: '经济',
        singlePrice: 138,
        doublePrice: 162,
        priceNote: '参考价，避暑/冬季旺季浮动',
        hasLaundry: true,
        laundryInfo: '市区主流经济连锁多配自助洗衣房（带烘干）',
        distanceToRouteKm: 0.9,
        distanceText: '距 G224 主干道约 0.9 km',
        phone: '未查到·电话问',
        bikeStorage: '擦干雨泥后一般可推进房间',
        recommendedLaundry150: true,
        lat: 18.7755,
        lng: 109.5170,
        nearbyPois: [
          { type: '餐饮', name: '五指山野菜/山兰酒餐馆', distance: '0.5 km', lat: 18.7740, lng: 109.5190 },
          { type: '超市', name: '市区生鲜超市', distance: '0.4 km', lat: 18.7768, lng: 109.5155 },
          { type: '药店', name: '五指山中心药店', distance: '0.4 km', lat: 18.7748, lng: 109.5162 },
          { type: '车店', name: '市区自行车/维修店（核实营业）', distance: '1.1 km', lat: 18.7720, lng: 109.5210 }
        ]
      },
      {
        id: 'wuzhishan-shuiman',
        name: '水满乡雨林民宿（近五指山主峰）',
        tier: '驿站',
        singlePrice: 118,
        doublePrice: 148,
        priceNote: '参考价，靠登山口空气极佳',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（山间湿气重，手洗难干）',
        distanceToRouteKm: 1.5,
        distanceText: '距水满乡茶园路约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '民宿一楼室内寄存',
        recommendedLaundry150: false,
        lat: 18.8980,
        lng: 109.6710,
        nearbyPois: [
          { type: '打卡点', name: '五指山热带雨林栈道/红茶园', distance: '2.5 km', lat: 18.9045, lng: 109.6780 },
          { type: '餐饮', name: '水满乡黎家农家菜', distance: '0.3 km', lat: 18.8965, lng: 109.6725 }
        ]
      },
      {
        id: 'wuzhishan-comfort',
        name: '五指山翡翠/雨林度假酒店（参考）',
        tier: '舒适',
        singlePrice: 280,
        doublePrice: 320,
        priceNote: '参考价',
        hasLaundry: true,
        laundryInfo: '提供洗衣房或送洗服务',
        distanceToRouteKm: 1.8,
        distanceText: '距市区约 1.8 km',
        phone: '未查到·电话问',
        bikeStorage: '提前确认室内寄存',
        recommendedLaundry150: false,
        lat: 18.7860,
        lng: 109.5290,
        nearbyPois: [
          { type: '打卡点', name: '五指山观山台', distance: '3.2 km', lat: 18.7950, lng: 109.5410 }
        ]
      }
    ]
  },
  baoting: {
    id: 'baoting',
    cityName: '保亭县城（保城镇）',
    areaNote: '七仙岭温泉之乡，从五指山放坡下来泡温泉极解乏',
    options: [
      {
        id: 'baoting-eco-laundry',
        name: '保亭保城镇经济连锁酒店（参考）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 152,
        priceNote: '参考价，冬季康养季价格上浮',
        hasLaundry: true,
        laundryInfo: '县城连锁酒店多配自助洗衣房（烘干请核实）',
        distanceToRouteKm: 0.6,
        distanceText: '距保城主路约 0.6 km',
        phone: '未查到·电话问',
        bikeStorage: '可推进客房或放一楼监控区',
        recommendedLaundry150: true,
        lat: 18.6365,
        lng: 109.7025,
        nearbyPois: [
          { type: '餐饮', name: '保城夜市/黎苗竹筒饭', distance: '0.4 km', lat: 18.6350, lng: 109.7040 },
          { type: '超市', name: '保亭中心超市', distance: '0.3 km', lat: 18.6378, lng: 109.7010 },
          { type: '药店', name: '保城镇药店', distance: '0.4 km', lat: 18.6360, lng: 109.7005 }
        ]
      },
      {
        id: 'baoting-station',
        name: '保亭平价温泉客栈/旅社',
        tier: '驿站',
        singlePrice: 95,
        doublePrice: 128,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.5,
        distanceText: '距主线约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼室内停放',
        recommendedLaundry150: false,
        lat: 18.6330,
        lng: 109.6995,
        nearbyPois: [
          { type: '打卡点', name: '七仙岭温泉国家森林公园', distance: '8.5 km', lat: 18.7040, lng: 109.7015 }
        ]
      },
      {
        id: 'baoting-comfort',
        name: '七仙岭温泉度假酒店（参考）',
        tier: '舒适',
        singlePrice: 380,
        doublePrice: 440,
        priceNote: '参考价，含天然温泉体验',
        hasLaundry: true,
        laundryInfo: '提供酒店送洗服务',
        distanceToRouteKm: 7.5,
        distanceText: '距县城约 7.5 km（温泉山脚）',
        phone: '未查到·电话问',
        bikeStorage: '礼宾部寄存',
        recommendedLaundry150: false,
        lat: 18.7010,
        lng: 109.7000,
        nearbyPois: [
          { type: '打卡点', name: '七仙岭奇峰观景', distance: '1.0 km', lat: 18.7055, lng: 109.7030 }
        ]
      }
    ]
  },
  jianfengling: {
    id: 'jianfengling',
    cityName: '乐东 · 尖峰岭',
    areaNote: '雨林环线核心节点，山脚天池与镇区房源有限，需提前预订',
    options: [
      {
        id: 'jianfengling-town',
        name: '尖峰镇便民宾馆 / 雨林民宿',
        tier: '驿站',
        singlePrice: 105,
        doublePrice: 138,
        priceNote: '参考价，条件偏基础',
        hasLaundry: false,
        laundryInfo: '未查到·电话问（多无商用烘干机）',
        distanceToRouteKm: 0.8,
        distanceText: '距尖峰岭公园入口方向约 6 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼室内或院内停放',
        recommendedLaundry150: false,
        lat: 18.7085,
        lng: 108.8420,
        nearbyPois: [
          { type: '打卡点', name: '尖峰岭国家森林公园入口', distance: '6.0 km', lat: 18.7250, lng: 108.8680 },
          { type: '超市', name: '尖峰镇小超市', distance: '0.4 km', lat: 18.7070, lng: 108.8405 },
          { type: '餐饮', name: '镇区家常饭店', distance: '0.3 km', lat: 18.7095, lng: 108.8435 }
        ]
      },
      {
        id: 'jianfengling-eco',
        name: '尖峰岭天池周边林间客栈（参考）',
        tier: '经济',
        singlePrice: 145,
        doublePrice: 175,
        priceNote: '参考价，山地气候凉爽',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 2.2,
        distanceText: '距天池环路约 1.0 km',
        phone: '未查到·电话问',
        bikeStorage: '室内走廊或房间',
        recommendedLaundry150: false,
        lat: 18.7410,
        lng: 108.8620,
        nearbyPois: [
          { type: '打卡点', name: '尖峰岭天池', distance: '1.0 km', lat: 18.7445, lng: 108.8590 }
        ]
      },
      {
        id: 'jianfengling-comfort',
        name: '尖峰岭雨林谷度假酒店（参考）',
        tier: '舒适',
        singlePrice: 320,
        doublePrice: 380,
        priceNote: '参考价',
        hasLaundry: true,
        laundryInfo: '酒店提供送洗服务（电话核实）',
        distanceToRouteKm: 2.5,
        distanceText: '距林场主路约 1.5 km',
        phone: '未查到·电话问',
        bikeStorage: '礼宾部寄存',
        recommendedLaundry150: false,
        lat: 18.7455,
        lng: 108.8655,
        nearbyPois: [
          { type: '打卡点', name: '鸣凤谷热带雨林步道', distance: '1.8 km', lat: 18.7490, lng: 108.8710 }
        ]
      }
    ]
  },
  bawangling: {
    id: 'bawangling',
    cityName: '昌江 · 霸王岭（七叉镇）',
    areaNote: '海南长臂猿栖息地周边，补给较少，进山前务必在县城或镇上买足水粮',
    options: [
      {
        id: 'bawangling-inn',
        name: '七叉镇/霸王岭林场平价民宿',
        tier: '驿站',
        singlePrice: 98,
        doublePrice: 132,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.9,
        distanceText: '距霸王岭公园入口约 4 km',
        phone: '未查到·电话问',
        bikeStorage: '院内或一楼大厅',
        recommendedLaundry150: false,
        lat: 19.1220,
        lng: 109.0865,
        nearbyPois: [
          { type: '打卡点', name: '霸王岭热带雨林情人谷', distance: '4.2 km', lat: 19.1150, lng: 109.1050 },
          { type: '超市', name: '七叉镇便利店', distance: '0.5 km', lat: 19.1235, lng: 109.0840 },
          { type: '餐饮', name: '黎家风味饭店', distance: '0.4 km', lat: 19.1210, lng: 109.0875 }
        ]
      },
      {
        id: 'bawangling-eco',
        name: '昌江石碌县城经济连锁（备选，距约28km）',
        tier: '经济',
        singlePrice: 128,
        doublePrice: 152,
        priceNote: '参考价，配套远优于林场',
        hasLaundry: true,
        laundryInfo: '县城连锁多配自助洗衣房（带烘干，核实）',
        distanceToRouteKm: 28.0,
        distanceText: '距霸王岭约 28 km（县城补给最全）',
        phone: '未查到·电话问',
        bikeStorage: '可推进客房',
        recommendedLaundry150: true,
        lat: 19.2660,
        lng: 109.0540,
        nearbyPois: [
          { type: '超市', name: '石碌县城大超市', distance: '0.6 km', lat: 19.2645, lng: 109.0560 }
        ]
      },
      {
        id: 'bawangling-comfort',
        name: '霸王岭雅加会议中心/林间酒店（参考）',
        tier: '舒适',
        singlePrice: 268,
        doublePrice: 318,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 3.0,
        distanceText: '距景区栈道约 1.5 km',
        phone: '未查到·电话问',
        bikeStorage: '提前电话确认',
        recommendedLaundry150: false,
        lat: 19.1180,
        lng: 109.1020,
        nearbyPois: [
          { type: '打卡点', name: '霸王岭栈道入口', distance: '1.5 km', lat: 19.1145, lng: 109.1060 }
        ]
      }
    ]
  },
  baisha: {
    id: 'baisha',
    cityName: '白沙黎族自治县（牙叉镇）',
    areaNote: '陨石坑茶园小城，环雨林北侧核心休整点',
    options: [
      {
        id: 'baisha-eco-laundry',
        name: '白沙牙叉镇经济连锁酒店（参考）',
        tier: '经济',
        singlePrice: 122,
        doublePrice: 148,
        priceNote: '参考价，县城淡季性价比高',
        hasLaundry: true,
        laundryInfo: '县城新开连锁酒店多配自助洗衣房（出发前核实）',
        distanceToRouteKm: 0.7,
        distanceText: '距环热带雨林公路约 0.7 km',
        phone: '未查到·电话问',
        bikeStorage: '可推进客房或一楼大厅',
        recommendedLaundry150: true,
        lat: 19.2252,
        lng: 109.4525,
        nearbyPois: [
          { type: '打卡点', name: '白沙陨石坑茶园', distance: '11.5 km', lat: 19.2180, lng: 109.3610 },
          { type: '餐饮', name: '牙叉镇黎家小馆', distance: '0.4 km', lat: 19.2240, lng: 109.4540 },
          { type: '超市', name: '白沙中心超市', distance: '0.3 km', lat: 19.2265, lng: 109.4510 },
          { type: '药店', name: '牙叉镇药店', distance: '0.3 km', lat: 19.2248, lng: 109.4515 }
        ]
      },
      {
        id: 'baisha-station',
        name: '白沙平价招待所/宾馆',
        tier: '驿站',
        singlePrice: 88,
        doublePrice: 115,
        priceNote: '参考价',
        hasLaundry: false,
        laundryInfo: '未查到·电话问',
        distanceToRouteKm: 0.5,
        distanceText: '距主线约 0.5 km',
        phone: '未查到·电话问',
        bikeStorage: '一楼室内停放',
        recommendedLaundry150: false,
        lat: 19.2225,
        lng: 109.4500,
        nearbyPois: [
          { type: '餐饮', name: '镇区米粉早餐铺', distance: '0.2 km', lat: 19.2230, lng: 109.4508 }
        ]
      },
      {
        id: 'baisha-comfort',
        name: '白沙城区舒适商务酒店（参考）',
        tier: '舒适',
        singlePrice: 208,
        doublePrice: 245,
        priceNote: '参考价',
        hasLaundry: true,
        laundryInfo: '配有自助洗烘设备（核实）',
        distanceToRouteKm: 1.0,
        distanceText: '距主线约 1.0 km',
        phone: '未查到·电话问',
        bikeStorage: '大堂或客房内',
        recommendedLaundry150: false,
        lat: 19.2295,
        lng: 109.4565,
        nearbyPois: [
          { type: '超市', name: '白沙文化广场周边商超', distance: '0.5 km', lat: 19.2280, lng: 109.4550 }
        ]
      }
    ]
  }
}

export function getDefaultStayId(stopId: string): string {
  const stop = HAINAN_STAYS[stopId]
  if (!stop || stop.options.length === 0) return ''
  const recommended = stop.options.find((o) => o.recommendedLaundry150)
  if (recommended) return recommended.id
  const laundryEco = stop.options.find((o) => o.hasLaundry && o.tier !== '舒适')
  if (laundryEco) return laundryEco.id
  const eco = stop.options.find((o) => o.tier === '经济')
  return (eco ?? stop.options[0]).id
}
