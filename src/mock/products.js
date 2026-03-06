const accessories = [
  {
    id: 'a1',
    category: '清新精致小饰品',
    name: '手工花瓣耳环',
    price: 79,
    originalPrice: 129,
    stock: 58,
    cover: 'https://picsum.photos/seed/acc1/600/600',
    images: [
      'https://picsum.photos/seed/acc1-1/900/900',
      'https://picsum.photos/seed/acc1-2/900/900',
      'https://picsum.photos/seed/acc1-3/900/900'
    ],
    sales: 1234,
    rating: 4.8
  },
  {
    id: 'a2',
    category: '清新精致小饰品',
    name: 'ins风小星星项链',
    price: 99,
    originalPrice: 159,
    stock: 42,
    cover: 'https://picsum.photos/seed/acc2/600/600',
    images: [
      'https://picsum.photos/seed/acc2-1/900/900',
      'https://picsum.photos/seed/acc2-2/900/900',
      'https://picsum.photos/seed/acc2-3/900/900'
    ],
    sales: 980,
    rating: 4.7
  },
  {
    id: 'a3',
    category: '清新精致小饰品',
    name: '极简珍珠耳钉',
    price: 59,
    originalPrice: 99,
    stock: 86,
    cover: 'https://picsum.photos/seed/acc3/600/600',
    images: [
      'https://picsum.photos/seed/acc3-1/900/900',
      'https://picsum.photos/seed/acc3-2/900/900',
      'https://picsum.photos/seed/acc3-3/900/900'
    ],
    sales: 2150,
    rating: 4.9
  },
  {
    id: 'a4',
    category: '清新精致小饰品',
    name: '奶油色蝴蝶结发夹',
    price: 39,
    originalPrice: 69,
    stock: 120,
    cover: 'https://picsum.photos/seed/acc4/600/600',
    images: [
      'https://picsum.photos/seed/acc4-1/900/900',
      'https://picsum.photos/seed/acc4-2/900/900',
      'https://picsum.photos/seed/acc4-3/900/900'
    ],
    sales: 860,
    rating: 4.6
  },
  {
    id: 'a5',
    category: '清新精致小饰品',
    name: '雾面几何戒指',
    price: 89,
    originalPrice: 139,
    stock: 34,
    cover: 'https://picsum.photos/seed/acc5/600/600',
    images: [
      'https://picsum.photos/seed/acc5-1/900/900',
      'https://picsum.photos/seed/acc5-2/900/900',
      'https://picsum.photos/seed/acc5-3/900/900'
    ],
    sales: 640,
    rating: 4.5
  },
  {
    id: 'a6',
    category: '清新精致小饰品',
    name: '清透水滴耳坠',
    price: 109,
    originalPrice: 179,
    stock: 55,
    cover: 'https://picsum.photos/seed/acc6/600/600',
    images: [
      'https://picsum.photos/seed/acc6-1/900/900',
      'https://picsum.photos/seed/acc6-2/900/900',
      'https://picsum.photos/seed/acc6-3/900/900'
    ],
    sales: 730,
    rating: 4.7
  },
  {
    id: 'a7',
    category: '清新精致小饰品',
    name: '软糯小熊吊坠',
    price: 69,
    originalPrice: 109,
    stock: 76,
    cover: 'https://picsum.photos/seed/acc7/600/600',
    images: [
      'https://picsum.photos/seed/acc7-1/900/900',
      'https://picsum.photos/seed/acc7-2/900/900',
      'https://picsum.photos/seed/acc7-3/900/900'
    ],
    sales: 540,
    rating: 4.6
  },
  {
    id: 'a8',
    category: '清新精致小饰品',
    name: '轻奢小花手链',
    price: 119,
    originalPrice: 189,
    stock: 41,
    cover: 'https://picsum.photos/seed/acc8/600/600',
    images: [
      'https://picsum.photos/seed/acc8-1/900/900',
      'https://picsum.photos/seed/acc8-2/900/900',
      'https://picsum.photos/seed/acc8-3/900/900'
    ],
    sales: 670,
    rating: 4.8
  },
  {
    id: 'a9',
    category: '清新精致小饰品',
    name: '云朵耳环',
    price: 79,
    originalPrice: 129,
    stock: 60,
    cover: 'https://picsum.photos/seed/acc9/600/600',
    images: [
      'https://picsum.photos/seed/acc9-1/900/900',
      'https://picsum.photos/seed/acc9-2/900/900',
      'https://picsum.photos/seed/acc9-3/900/900'
    ],
    sales: 1120,
    rating: 4.7
  },
  {
    id: 'a10',
    category: '清新精致小饰品',
    name: '浅绿琉璃戒指',
    price: 88,
    originalPrice: 138,
    stock: 49,
    cover: 'https://picsum.photos/seed/acc10/600/600',
    images: [
      'https://picsum.photos/seed/acc10-1/900/900',
      'https://picsum.photos/seed/acc10-2/900/900',
      'https://picsum.photos/seed/acc10-3/900/900'
    ],
    sales: 520,
    rating: 4.6
  },
  {
    id: 'a11',
    category: '清新精致小饰品',
    name: '珍珠贝母发夹',
    price: 45,
    originalPrice: 79,
    stock: 130,
    cover: 'https://picsum.photos/seed/acc11/600/600',
    images: [
      'https://picsum.photos/seed/acc11-1/900/900',
      'https://picsum.photos/seed/acc11-2/900/900',
      'https://picsum.photos/seed/acc11-3/900/900'
    ],
    sales: 890,
    rating: 4.5
  },
  {
    id: 'a12',
    category: '清新精致小饰品',
    name: '清新银色脚链',
    price: 66,
    originalPrice: 109,
    stock: 72,
    cover: 'https://picsum.photos/seed/acc12/600/600',
    images: [
      'https://picsum.photos/seed/acc12-1/900/900',
      'https://picsum.photos/seed/acc12-2/900/900',
      'https://picsum.photos/seed/acc12-3/900/900'
    ],
    sales: 410,
    rating: 4.4
  },
  {
    id: 'a13',
    category: '清新精致小饰品',
    name: '亚克力果冻耳坠',
    price: 72,
    originalPrice: 119,
    stock: 64,
    cover: 'https://picsum.photos/seed/acc13/600/600',
    images: [
      'https://picsum.photos/seed/acc13-1/900/900',
      'https://picsum.photos/seed/acc13-2/900/900',
      'https://picsum.photos/seed/acc13-3/900/900'
    ],
    sales: 560,
    rating: 4.6
  },
  {
    id: 'a14',
    category: '清新精致小饰品',
    name: '森系叶片胸针',
    price: 85,
    originalPrice: 139,
    stock: 47,
    cover: 'https://picsum.photos/seed/acc14/600/600',
    images: [
      'https://picsum.photos/seed/acc14-1/900/900',
      'https://picsum.photos/seed/acc14-2/900/900',
      'https://picsum.photos/seed/acc14-3/900/900'
    ],
    sales: 330,
    rating: 4.5
  },
  {
    id: 'a15',
    category: '清新精致小饰品',
    name: '清透圆环耳钉',
    price: 69,
    originalPrice: 119,
    stock: 70,
    cover: 'https://picsum.photos/seed/acc15/600/600',
    images: [
      'https://picsum.photos/seed/acc15-1/900/900',
      'https://picsum.photos/seed/acc15-2/900/900',
      'https://picsum.photos/seed/acc15-3/900/900'
    ],
    sales: 760,
    rating: 4.7
  },
  {
    id: 'a16',
    category: '清新精致小饰品',
    name: '雾绿琥珀项链',
    price: 128,
    originalPrice: 199,
    stock: 38,
    cover: 'https://picsum.photos/seed/acc16/600/600',
    images: [
      'https://picsum.photos/seed/acc16-1/900/900',
      'https://picsum.photos/seed/acc16-2/900/900',
      'https://picsum.photos/seed/acc16-3/900/900'
    ],
    sales: 450,
    rating: 4.8
  },
  {
    id: 'a17',
    category: '清新精致小饰品',
    name: '轻氧珍珠戒指',
    price: 92,
    originalPrice: 149,
    stock: 51,
    cover: 'https://picsum.photos/seed/acc17/600/600',
    images: [
      'https://picsum.photos/seed/acc17-1/900/900',
      'https://picsum.photos/seed/acc17-2/900/900',
      'https://picsum.photos/seed/acc17-3/900/900'
    ],
    sales: 520,
    rating: 4.6
  },
  {
    id: 'a18',
    category: '清新精致小饰品',
    name: '月光石耳坠',
    price: 118,
    originalPrice: 189,
    stock: 36,
    cover: 'https://picsum.photos/seed/acc18/600/600',
    images: [
      'https://picsum.photos/seed/acc18-1/900/900',
      'https://picsum.photos/seed/acc18-2/900/900',
      'https://picsum.photos/seed/acc18-3/900/900'
    ],
    sales: 390,
    rating: 4.7
  },
  {
    id: 'a19',
    category: '清新精致小饰品',
    name: '微光星环项链',
    price: 105,
    originalPrice: 169,
    stock: 44,
    cover: 'https://picsum.photos/seed/acc19/600/600',
    images: [
      'https://picsum.photos/seed/acc19-1/900/900',
      'https://picsum.photos/seed/acc19-2/900/900',
      'https://picsum.photos/seed/acc19-3/900/900'
    ],
    sales: 610,
    rating: 4.7
  },
  {
    id: 'a20',
    category: '清新精致小饰品',
    name: '薄荷绿发箍',
    price: 52,
    originalPrice: 89,
    stock: 92,
    cover: 'https://picsum.photos/seed/acc20/600/600',
    images: [
      'https://picsum.photos/seed/acc20-1/900/900',
      'https://picsum.photos/seed/acc20-2/900/900',
      'https://picsum.photos/seed/acc20-3/900/900'
    ],
    sales: 780,
    rating: 4.6
  }
]

const digital = [
  {
    id: 'd1',
    category: '数码产品',
    name: '真无线蓝牙耳机',
    price: 299,
    originalPrice: 399,
    stock: 85,
    cover: 'https://picsum.photos/seed/dig1/600/600',
    images: [
      'https://picsum.photos/seed/dig1-1/900/900',
      'https://picsum.photos/seed/dig1-2/900/900',
      'https://picsum.photos/seed/dig1-3/900/900'
    ],
    sales: 6420,
    rating: 4.8
  },
  {
    id: 'd2',
    category: '数码产品',
    name: '便携10000mAh充电宝',
    price: 139,
    originalPrice: 199,
    stock: 120,
    cover: 'https://picsum.photos/seed/dig2/600/600',
    images: [
      'https://picsum.photos/seed/dig2-1/900/900',
      'https://picsum.photos/seed/dig2-2/900/900',
      'https://picsum.photos/seed/dig2-3/900/900'
    ],
    sales: 5320,
    rating: 4.7
  },
  {
    id: 'd3',
    category: '数码产品',
    name: '便携蓝牙音箱',
    price: 199,
    originalPrice: 269,
    stock: 70,
    cover: 'https://picsum.photos/seed/dig3/600/600',
    images: [
      'https://picsum.photos/seed/dig3-1/900/900',
      'https://picsum.photos/seed/dig3-2/900/900',
      'https://picsum.photos/seed/dig3-3/900/900'
    ],
    sales: 3180,
    rating: 4.6
  },
  {
    id: 'd4',
    category: '数码产品',
    name: '磁吸无线充电器',
    price: 119,
    originalPrice: 169,
    stock: 66,
    cover: 'https://picsum.photos/seed/dig4/600/600',
    images: [
      'https://picsum.photos/seed/dig4-1/900/900',
      'https://picsum.photos/seed/dig4-2/900/900',
      'https://picsum.photos/seed/dig4-3/900/900'
    ],
    sales: 2840,
    rating: 4.6
  },
  {
    id: 'd5',
    category: '数码产品',
    name: '便携折叠键盘',
    price: 249,
    originalPrice: 329,
    stock: 52,
    cover: 'https://picsum.photos/seed/dig5/600/600',
    images: [
      'https://picsum.photos/seed/dig5-1/900/900',
      'https://picsum.photos/seed/dig5-2/900/900',
      'https://picsum.photos/seed/dig5-3/900/900'
    ],
    sales: 1750,
    rating: 4.5
  },
  {
    id: 'd6',
    category: '数码产品',
    name: '降噪头戴耳机',
    price: 499,
    originalPrice: 699,
    stock: 35,
    cover: 'https://picsum.photos/seed/dig6/600/600',
    images: [
      'https://picsum.photos/seed/dig6-1/900/900',
      'https://picsum.photos/seed/dig6-2/900/900',
      'https://picsum.photos/seed/dig6-3/900/900'
    ],
    sales: 2180,
    rating: 4.7
  },
  {
    id: 'd7',
    category: '数码产品',
    name: '便携迷你投影仪',
    price: 899,
    originalPrice: 1099,
    stock: 28,
    cover: 'https://picsum.photos/seed/dig7/600/600',
    images: [
      'https://picsum.photos/seed/dig7-1/900/900',
      'https://picsum.photos/seed/dig7-2/900/900',
      'https://picsum.photos/seed/dig7-3/900/900'
    ],
    sales: 980,
    rating: 4.6
  },
  {
    id: 'd8',
    category: '数码产品',
    name: '智能手环',
    price: 169,
    originalPrice: 229,
    stock: 94,
    cover: 'https://picsum.photos/seed/dig8/600/600',
    images: [
      'https://picsum.photos/seed/dig8-1/900/900',
      'https://picsum.photos/seed/dig8-2/900/900',
      'https://picsum.photos/seed/dig8-3/900/900'
    ],
    sales: 4120,
    rating: 4.5
  },
  {
    id: 'd9',
    category: '数码产品',
    name: '高速Type-C数据线',
    price: 39,
    originalPrice: 59,
    stock: 240,
    cover: 'https://picsum.photos/seed/dig9/600/600',
    images: [
      'https://picsum.photos/seed/dig9-1/900/900',
      'https://picsum.photos/seed/dig9-2/900/900',
      'https://picsum.photos/seed/dig9-3/900/900'
    ],
    sales: 8120,
    rating: 4.7
  },
  {
    id: 'd10',
    category: '数码产品',
    name: '迷你智能音箱',
    price: 219,
    originalPrice: 299,
    stock: 68,
    cover: 'https://picsum.photos/seed/dig10/600/600',
    images: [
      'https://picsum.photos/seed/dig10-1/900/900',
      'https://picsum.photos/seed/dig10-2/900/900',
      'https://picsum.photos/seed/dig10-3/900/900'
    ],
    sales: 2560,
    rating: 4.6
  },
  {
    id: 'd11',
    category: '数码产品',
    name: '多功能USB集线器',
    price: 89,
    originalPrice: 129,
    stock: 140,
    cover: 'https://picsum.photos/seed/dig11/600/600',
    images: [
      'https://picsum.photos/seed/dig11-1/900/900',
      'https://picsum.photos/seed/dig11-2/900/900',
      'https://picsum.photos/seed/dig11-3/900/900'
    ],
    sales: 3050,
    rating: 4.5
  },
  {
    id: 'd12',
    category: '数码产品',
    name: '电竞游戏鼠标',
    price: 159,
    originalPrice: 219,
    stock: 88,
    cover: 'https://picsum.photos/seed/dig12/600/600',
    images: [
      'https://picsum.photos/seed/dig12-1/900/900',
      'https://picsum.photos/seed/dig12-2/900/900',
      'https://picsum.photos/seed/dig12-3/900/900'
    ],
    sales: 2640,
    rating: 4.6
  },
  {
    id: 'd13',
    category: '数码产品',
    name: '便携固态硬盘',
    price: 459,
    originalPrice: 559,
    stock: 46,
    cover: 'https://picsum.photos/seed/dig13/600/600',
    images: [
      'https://picsum.photos/seed/dig13-1/900/900',
      'https://picsum.photos/seed/dig13-2/900/900',
      'https://picsum.photos/seed/dig13-3/900/900'
    ],
    sales: 1540,
    rating: 4.7
  },
  {
    id: 'd14',
    category: '数码产品',
    name: '高清网络摄像头',
    price: 189,
    originalPrice: 249,
    stock: 62,
    cover: 'https://picsum.photos/seed/dig14/600/600',
    images: [
      'https://picsum.photos/seed/dig14-1/900/900',
      'https://picsum.photos/seed/dig14-2/900/900',
      'https://picsum.photos/seed/dig14-3/900/900'
    ],
    sales: 1960,
    rating: 4.5
  },
  {
    id: 'd15',
    category: '数码产品',
    name: '智能运动手表',
    price: 699,
    originalPrice: 899,
    stock: 33,
    cover: 'https://picsum.photos/seed/dig15/600/600',
    images: [
      'https://picsum.photos/seed/dig15-1/900/900',
      'https://picsum.photos/seed/dig15-2/900/900',
      'https://picsum.photos/seed/dig15-3/900/900'
    ],
    sales: 860,
    rating: 4.6
  },
  {
    id: 'd16',
    category: '数码产品',
    name: '全景运动相机',
    price: 1099,
    originalPrice: 1299,
    stock: 26,
    cover: 'https://picsum.photos/seed/dig16/600/600',
    images: [
      'https://picsum.photos/seed/dig16-1/900/900',
      'https://picsum.photos/seed/dig16-2/900/900',
      'https://picsum.photos/seed/dig16-3/900/900'
    ],
    sales: 520,
    rating: 4.5
  },
  {
    id: 'd17',
    category: '数码产品',
    name: '可视化充电宝',
    price: 189,
    originalPrice: 249,
    stock: 76,
    cover: 'https://picsum.photos/seed/dig17/600/600',
    images: [
      'https://picsum.photos/seed/dig17-1/900/900',
      'https://picsum.photos/seed/dig17-2/900/900',
      'https://picsum.photos/seed/dig17-3/900/900'
    ],
    sales: 2360,
    rating: 4.6
  },
  {
    id: 'd18',
    category: '数码产品',
    name: '机械键盘75配列',
    price: 399,
    originalPrice: 499,
    stock: 44,
    cover: 'https://picsum.photos/seed/dig18/600/600',
    images: [
      'https://picsum.photos/seed/dig18-1/900/900',
      'https://picsum.photos/seed/dig18-2/900/900',
      'https://picsum.photos/seed/dig18-3/900/900'
    ],
    sales: 1420,
    rating: 4.7
  },
  {
    id: 'd19',
    category: '数码产品',
    name: '手机散热器',
    price: 129,
    originalPrice: 179,
    stock: 98,
    cover: 'https://picsum.photos/seed/dig19/600/600',
    images: [
      'https://picsum.photos/seed/dig19-1/900/900',
      'https://picsum.photos/seed/dig19-2/900/900',
      'https://picsum.photos/seed/dig19-3/900/900'
    ],
    sales: 1980,
    rating: 4.5
  },
  {
    id: 'd20',
    category: '数码产品',
    name: '旅行万能转换插头',
    price: 119,
    originalPrice: 159,
    stock: 112,
    cover: 'https://picsum.photos/seed/dig20/600/600',
    images: [
      'https://picsum.photos/seed/dig20-1/900/900',
      'https://picsum.photos/seed/dig20-2/900/900',
      'https://picsum.photos/seed/dig20-3/900/900'
    ],
    sales: 1680,
    rating: 4.6
  }
]

export const categories = [
  { id: 'all', name: '全部' },
  { id: 'accessories', name: '清新精致小饰品' },
  { id: 'digital', name: '数码产品' }
]

export const products = [...accessories, ...digital]
