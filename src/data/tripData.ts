export interface BudgetItem {
  icon: string;
  label: string;
  price: string;
  note?: string;
}

export interface Attraction {
  icon: string;
  name: string;
  note: string;
}

export interface FoodItem {
  icon: string;
  name: string;
  note: string;
}

export interface DayData {
  day: number;
  date: string;
  weekday: string;
  title: string;
  subtitle: string;
  image: string;
  imageCredit?: string;
  chips: string[];
  attractions: Attraction[];
  foods: FoodItem[];
  lodging: {
    icon: string;
    text: string;
  };
  tips: {
    icon: string;
    text: string;
  }[];
  timelineIcon: string;
}

export interface CityInfo {
  number: number;
  name: string;
  nameCn: string;
  days: string;
  highlight: string;
  icon: string;
}

export interface TipCard {
  icon: string;
  iconBg: string;
  title: string;
  content: string;
}

export const budgetItems: BudgetItem[] = [
  { icon: '✈️', label: '往返机票', price: '¥1500-3000', note: '参考价，视出发地' },
  { icon: '🚄', label: '大理-丽江高铁', price: '¥120-150', note: '二等座' },
  { icon: '🚌', label: '丽江-香格里拉', price: '¥80-150', note: '班车/拼车' },
  { icon: '🏨', label: '住宿6晚', price: '¥1200-2400', note: '民宿/客栈' },
  { icon: '🎫', label: '景点门票', price: '¥600-900', note: '含索道' },
  { icon: '🍜', label: '餐饮7天', price: '¥500-800', note: '参考' },
  { icon: '🚗', label: '包车/拼车', price: '¥400-800', note: '参考' },
  { icon: '🛡️', label: '旅行保险', price: '¥50-100', note: '含高原险' },
];

export const daysData: DayData[] = [
  {
    day: 1,
    date: 'D1',
    weekday: '第一天',
    title: '抵达大理 · 古城初见',
    subtitle: '从喧嚣到苍山洱海间的慢生活',
    image: 'https://images.pexels.com/photos/34675317/pexels-photo-34675317.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Dali Ancient Town Night Scene by David Tran',
    chips: ['✈️ 抵达大理', '🚌 机场大巴', '🏛️ 古城漫步', '🌙 夜游古城'],
    attractions: [
      { icon: '✈️', name: '抵达大理凤仪机场', note: '机场大巴约40分钟至古城，票价约25元' },
      { icon: '🏛️', name: '大理古城', note: '始建于明洪武年间，五华楼、洛人街、复兴路必逛' },
      { icon: '🚶', name: '人民路漫步', note: '文艺小店、手工艺品、咖啡馆聚集地' },
      { icon: '🌅', name: '古城南门城楼', note: '免费登楼，俯瞰古城与远眺洱海' },
    ],
    foods: [
      { icon: '🍜', name: '饵丝/饵块', note: '大理特色早餐，推荐古城内老店' },
      { icon: '🧀', name: '乳扇', note: '白族特色奶制品，烤着吃或蘸玫瑰糖' },
      { icon: '🍗', name: '砂锅鱼', note: '洱海鲜鱼配酸辣汤底，古城各家均有' },
      { icon: '🍵', name: '三道茶', note: '一苦二甜三回味，可在古城茶馆体验' },
    ],
    lodging: { icon: '🏨', text: '大理古城内民宿 · 建议选择靠近人民路或苍山脚' },
    tips: [
      { icon: '⏰', text: '海拔约2000m，初到注意休息' },
      { icon: '🌤️', text: '紫外线强，注意防晒' },
    ],
    timelineIcon: '✈️',
  },
  {
    day: 2,
    date: 'D2',
    weekday: '第二天',
    title: '大理深度 · 苍洱风光',
    subtitle: '三塔倒影与洱海生态廊道',
    image: 'https://images.pexels.com/photos/36552433/pexels-photo-36552433.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Erhai Lake and Dali Architecture by Doing Be',
    chips: ['🏛️ 崇圣寺三塔', '🚲 洱海生态廊道', '📸 双廊/喜洲', '🌅 海东日落'],
    attractions: [
      { icon: '🛕', name: '崇圣寺三塔', note: '门票约75元，建议早上前往拍倒影，约2小时' },
      { icon: '🚶', name: '洱海生态廊道', note: '全长129公里，可骑行或电瓶车，推荐龙龛段' },
      { icon: '🏘️', name: '喜洲古镇', note: '白族建筑群落，严家大院，喜洲粑粑必尝' },
      { icon: '🌅', name: '双廊镇', note: '洱海东岸观日落最佳，玉几岛/南诏风情岛' },
    ],
    foods: [
      { icon: '🥮', name: '喜洲粑粑', note: '甜/咸两种口味，现烤最香' },
      { icon: '🐟', name: '酸辣鱼', note: '洱海特色菜，双廊餐馆均有' },
      { icon: '🍖', name: '黄焖鸡', note: '滇西北名菜，推荐喜洲老店' },
      { icon: '🥗', name: '凉鸡米线', note: '大理特色凉拌米线' },
    ],
    lodging: { icon: '🏨', text: '大理古城或双廊民宿 · 双廊海景房需提前预订' },
    tips: [
      { icon: '🚲', text: '电瓶车租赁约60-80元/天' },
      { icon: '📸', text: '三塔早晨光线最佳' },
    ],
    timelineIcon: '🚲',
  },
  {
    day: 3,
    date: 'D3',
    weekday: '第三天',
    title: '大理 → 丽江 · 古城邂逅',
    subtitle: '高铁穿越群山，抵达纳西古城',
    image: 'https://images.pexels.com/photos/8936979/pexels-photo-8936979.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Lijiang Ancient Town Rooftops by Franklin David',
    chips: ['🚄 高铁约2小时', '🏛️ 丽江古城', '🌉 大水车', '🏮 酒吧街'],
    attractions: [
      { icon: '🚄', name: '大理 → 丽江高铁', note: '约2小时，二等座约120-150元，班次较多' },
      { icon: '🎫', name: '丽江古城', note: '古城维护费50元(部分景点需出示)，四方街为中心' },
      { icon: '💧', name: '大水车', note: '古城标志，拍照打卡地，旁边是东巴文化墙' },
      { icon: '🏛️', name: '木府', note: '门票40元，纳西土司府邸，建议请讲解' },
      { icon: '🌄', name: '万古楼', note: '门票50元，俯瞰古城全景与玉龙雪山' },
    ],
    foods: [
      { icon: '🍖', name: '腊排骨火锅', note: '丽江必吃，象山市场一带老店聚集' },
      { icon: '🥟', name: '鸡豆凉粉', note: '纳西传统小吃，酸辣爽口' },
      { icon: '🍜', name: '纳西烤鱼', note: '街边小摊或古城餐馆均有' },
      { icon: '🍵', name: '酥油茶/青稞酥', note: '藏式饮品，古城茶馆可体验' },
    ],
    lodging: { icon: '🏨', text: '丽江古城内客栈 · 推荐狮子山附近或五一街' },
    tips: [
      { icon: '🎵', text: '晚间可逛四方街听纳西古乐' },
      { icon: '🧥', text: '昼夜温差大，备好外套' },
    ],
    timelineIcon: '🚄',
  },
  {
    day: 4,
    date: 'D4',
    weekday: '第四天',
    title: '玉龙雪山 · 蓝月谷',
    subtitle: '海拔4680米的冰川与蓝色湖泊',
    image: 'https://images.pexels.com/photos/31316825/pexels-photo-31316825.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Jade Dragon Snow Mountain, Lijiang by Serena Xu',
    chips: ['🏔️ 玉龙雪山', '🚡 冰川索道', '💎 蓝月谷', '🎭 印象丽江(可选)'],
    attractions: [
      { icon: '🏔️', name: '玉龙雪山景区', note: '门票+环保车约140元，大索道另约120元，需提前1天预约' },
      { icon: '🚡', name: '冰川公园大索道', note: '海拔4506起步，可步行至4680m观景台' },
      { icon: '💎', name: '蓝月谷', note: '景区内含，湖水呈蓝绿色，有"小九寨"之称' },
      { icon: '🎭', name: '印象丽江演出', note: '张艺谋导演，票价约190-260元，以玉龙雪山为背景' },
    ],
    foods: [
      { icon: '🍖', name: '牦牛肉火锅', note: '雪山脚下特色，景区外束河古镇有' },
      { icon: '🥤', name: '热饮/巧克力', note: '高原御寒，景区有售' },
      { icon: '🍜', name: '束河古镇餐饮', note: '比丽江古城更安静，价格略低' },
    ],
    lodging: { icon: '🏨', text: '丽江古城或束河古镇 · 继续住前一晚酒店' },
    tips: [
      { icon: '⚠️', text: '海拔4680m，高反风险，建议带氧气瓶(景区有售约60-100元)' },
      { icon: '🧥', text: '山顶极冷，可租羽绒服约50元' },
      { icon: '📱', text: '大索道需提前在"丽江旅游"公众号预约' },
    ],
    timelineIcon: '🏔️',
  },
  {
    day: 5,
    date: 'D5',
    weekday: '第五天',
    title: '丽江 → 香格里拉 · 虎跳峡',
    subtitle: '穿越峡谷深壑，踏入藏区秘境',
    image: 'https://images.pexels.com/photos/32191450/pexels-photo-32191450.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Tiger Leaping Gorge, Yunnan by xing Wang',
    chips: ['🚐 包车/班车', '🏞️ 虎跳峡', '🛣️ 约4-5小时', '🏘️ 独克宗古城'],
    attractions: [
      { icon: '🚐', name: '丽江 → 香格里拉', note: '班车约80元/4小时，包车/拼车可含虎跳峡，约150-200元/人' },
      { icon: '🏞️', name: '虎跳峡(上虎跳)', note: '门票45元，世界最深峡谷之一，金沙江第一湾' },
      { icon: '👀', name: '虎跳石观景台', note: '最著名观景点，可近距离感受激流' },
      { icon: '🏘️', name: '独克宗古城', note: '中国保存最好的藏民居群，月光广场，转经筒' },
    ],
    foods: [
      { icon: '🍖', name: '牦牛肉干', note: '香格里拉特产，古城店铺可买' },
      { icon: '🥟', name: '酥油茶配糌粑', note: '藏式传统主食，热量高御寒' },
      { icon: '🍲', name: '藏式火锅', note: '牦牛肉+高原蔬菜，独克宗古城有多家' },
      { icon: '🍺', name: '青稞酒', note: '藏区特色酒，度数不高' },
    ],
    lodging: { icon: '🏨', text: '香格里拉独克宗古城内客栈 · 建议靠近月光广场' },
    tips: [
      { icon: '⚠️', text: '香格里拉海拔约3300m，注意高反' },
      { icon: '🧥', text: '5月夜间仍冷，需厚外套' },
      { icon: '🕐', text: '独克宗古城内大转经筒可顺时针转三圈祈福' },
    ],
    timelineIcon: '🏞️',
  },
  {
    day: 6,
    date: 'D6',
    weekday: '第六天',
    title: '香格里拉 · 松赞林寺与普达措',
    subtitle: '云南最大藏传佛教寺院与高原湿地',
    image: 'https://images.pexels.com/photos/36888061/pexels-photo-36888061.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Songzanlin Monastery, Diqing, Yunnan by xiaoxian',
    chips: ['🛕 松赞林寺', '🌲 普达措国家公园', '🦌 属都湖/碧塔海', '🌼 纳帕海(可选)'],
    attractions: [
      { icon: '🛕', name: '噶丹·松赞林寺', note: '门票90元含讲解和环保车，"小布达拉宫"，约2-3小时' },
      { icon: '🌲', name: '普达措国家公园', note: '门票+环保车约100元，高原湿地生态，全程约4-5小时' },
      { icon: '💧', name: '属都湖', note: '公园内最美高原湖泊，可步行栈道或坐船' },
      { icon: '🌊', name: '碧塔海', note: '高原湖泊，杜鹃花季(5-6月)尤美' },
    ],
    foods: [
      { icon: '🍲', name: '尼西土锅鸡', note: '香格里拉名菜，尼西黑陶炖制' },
      { icon: '🍄', name: '松茸/菌类', note: '7-9月松茸季，其他时节可尝干货菌汤' },
      { icon: '🥩', name: '牦牛肉', note: '炒/炖/干均可，高原特色' },
    ],
    lodging: { icon: '🏨', text: '香格里拉独克宗古城或香格里拉市区酒店' },
    tips: [
      { icon: '👗', text: '松赞林寺内不可穿短袖短裙，尊重宗教习俗' },
      { icon: '📸', text: '寺内大殿禁止拍照' },
      { icon: '🕐', text: '普达措需半天，建议早出发' },
    ],
    timelineIcon: '🛕',
  },
  {
    day: 7,
    date: 'D7',
    weekday: '第七天',
    title: '香格里拉 · 返程',
    subtitle: '最后的晨光，带走藏地的记忆',
    image: 'https://images.pexels.com/photos/36879434/pexels-photo-36879434.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageCredit: 'Pexels - Shangri-La Tibetan Architecture by xiaoxian',
    chips: ['🌅 古城晨景', '🛒 伴手礼', '✈️ 返程航班'],
    attractions: [
      { icon: '🌅', name: '独克宗古城晨景', note: '清晨人少，适合最后散步拍照' },
      { icon: '🛕', name: '龟山公园/大佛寺', note: '免费，可看古城全景' },
      { icon: '🛒', name: '采购伴手礼', note: '牦牛肉干、藏香、青稞酒、尼西黑陶等' },
      { icon: '✈️', name: '香格里拉机场返程', note: '迪庆机场，提前2小时到达' },
    ],
    foods: [
      { icon: '☕', name: '最后一杯酥油茶', note: '古城内藏式茶馆' },
      { icon: '🥐', name: '藏式早餐', note: '糌粑、奶渣等' },
    ],
    lodging: { icon: '✈️', text: '返程航班 · 或可选高铁回昆明/丽江再飞' },
    tips: [
      { icon: '✈️', text: '香格里拉机场航班较少，建议提前订票' },
      { icon: '🔄', text: '备选：班车回丽江(约4小时)再飞' },
    ],
    timelineIcon: '✈️',
  },
];

export const cities: CityInfo[] = [
  {
    number: 1,
    name: 'Dali',
    nameCn: '大理',
    days: 'DAY 1-2 · 2 晚',
    highlight: '苍山洱海 · 三塔倒影',
    icon: '🏛️',
  },
  {
    number: 2,
    name: 'Lijiang',
    nameCn: '丽江',
    days: 'DAY 3-4 · 2 晚',
    highlight: '纳西古城 · 玉龙雪山',
    icon: '🏔️',
  },
  {
    number: 3,
    name: 'Shangri-La',
    nameCn: '香格里拉',
    days: 'DAY 5-7 · 2 晚',
    highlight: '藏地秘境 · 松赞林寺',
    icon: '🛕',
  },
];

export const tips: TipCard[] = [
  {
    icon: '⛰️',
    iconBg: '#ff6b6b',
    title: '高原反应',
    content: '香格里拉海拔3300m，玉龙雪山4680m。到达后第一天多休息、少剧烈运动、缓慢上升。如有不适请及时就医咨询。可备氧气瓶。',
  },
  {
    icon: '🎫',
    iconBg: '#4ecdc4',
    title: '门票预约',
    content: '玉龙雪山大索道需提前1天在"丽江旅游"公众号预约，旺季常售罄。松赞林寺、普达措无需预约。',
  },
  {
    icon: '☀️',
    iconBg: '#ffd93d',
    title: '防晒必备',
    content: '云南高原紫外线极强，全程需高倍防晒霜(SPF50+)、墨镜、遮阳帽。唇膏也建议带防晒款。',
  },
  {
    icon: '🧥',
    iconBg: '#6c5ce7',
    title: '穿衣指南',
    content: '昼夜温差大，5月白天可穿单衣，早晚需薄外套，雪山和香格里拉需厚外套。穿层叠式方便穿脱。',
  },
  {
    icon: '💰',
    iconBg: '#00b894',
    title: '现金与支付',
    content: '古城内大多支持微信/支付宝，但偏远景点和小摊建议带200-300元现金备用。',
  },
  {
    icon: '📶',
    iconBg: '#0984e3',
    title: '网络信号',
    content: '大理丽江古城内信号良好。普达措、虎跳峡部分区域信号弱，建议提前下载离线地图。',
  },
  {
    icon: '🙏',
    iconBg: '#e17055',
    title: '宗教礼仪',
    content: '松赞林寺等藏传佛教寺院请顺时针绕行，不穿短袖短裙，大殿内禁止拍照。转经筒也请顺时针转动。',
  },
  {
    icon: '🚗',
    iconBg: '#00cec9',
    title: '交通建议',
    content: '大理-丽江推荐高铁(约2小时)。丽江-香格里拉推荐拼车/包车含虎跳峡。自驾需注意山路弯多。',
  },
];

export const stats = {
  days: 7,
  cities: 3,
  transfers: 4,
  distance: '~600km',
};
