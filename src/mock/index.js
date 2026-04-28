import Mock from 'mockjs'
import { homestayData, orderData, userData, reviewData, statisticsData } from './data'

// 配置Mock
Mock.setup({
  timeout: '200-600'
})

// ==================== 民宿相关接口 ====================

// 获取首页轮播图
Mock.mock('/api/home/banner', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: [
      {
        id: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beautiful%20cozy%20cottage%20guest%20house%20with%20garden%20and%20sunny%20weather&image_size=landscape_16_9',
        title: '遇见最美的民宿',
        description: '探索全国各地特色民宿，享受独特的旅行体验'
      },
      {
        id: 2,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20minimalist%20apartment%20interior%20with%20natural%20light&image_size=landscape_16_9',
        title: '简约生活美学',
        description: '在喧嚣城市中找到宁静的栖息之所'
      },
      {
        id: 3,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rustic%20farmhouse%20exterior%20with%20autumn%20foliage&image_size=landscape_16_9',
        title: '田园诗意栖居',
        description: '回归自然，体验淳朴的乡村生活方式'
      }
    ]
  }
})

// 获取热门民宿推荐
Mock.mock('/api/home/hot', 'get', () => {
  const hotHomestays = homestayData.slice(0, 4).map(item => ({
    ...item,
    isHot: true
  }))
  return {
    code: 200,
    message: 'success',
    data: hotHomestays
  }
})

// 获取地区分类
Mock.mock('/api/home/categories', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: [
      { id: 1, name: '北京', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20traditional%20hutong%20architecture&image_size=square', count: 128 },
      { id: 2, name: '上海', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20modern%20cityscape%20with%20river&image_size=square', count: 96 },
      { id: 3, name: '杭州', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20scenery%20with%20pavilions&image_size=square', count: 156 },
      { id: 4, name: '成都', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20teahouse%20with%20traditional%20Chinese%20architecture&image_size=square', count: 89 },
      { id: 5, name: '厦门', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiamen%20Gulangyu%20island%20colonial%20architecture&image_size=square', count: 112 },
      { id: 6, name: '丽江', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lijiang%20ancient%20town%20with%20stone%20streets&image_size=square', count: 178 },
      { id: 7, name: '三亚', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sanya%20tropical%20beach%20resort%20with%20palm%20trees&image_size=square', count: 203 },
      { id: 8, name: '西安', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20ancient%20city%20wall%20with%20traditional%20architecture&image_size=square', count: 67 }
    ]
  }
})

// 获取特色房源
Mock.mock('/api/home/featured', 'get', () => {
  const featuredHomestays = homestayData.slice(4, 8)
  return {
    code: 200,
    message: 'success',
    data: featuredHomestays
  }
})

// 获取入住攻略
Mock.mock('/api/home/guides', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: [
      {
        id: 1,
        title: '如何选择适合自己的民宿',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cozy%20bedroom%20interior%20with%20natural%20light&image_size=landscape_4_3',
        description: '从地理位置、设施配置、用户评价等多维度综合考量，选择最适合您的民宿',
        author: '旅行达人',
        date: '2026-04-20'
      },
      {
        id: 2,
        title: '民宿入住注意事项大全',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Travel%20luggage%20with%20ticket%20and%20passport&image_size=landscape_4_3',
        description: '提前了解入住政策、取消规则、退房时间等重要信息，让您的旅程更加顺畅',
        author: '民宿管家',
        date: '2026-04-18'
      },
      {
        id: 3,
        title: '打造完美民宿体验的小技巧',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Morning%20coffee%20with%20newspaper%20on%20balcony&image_size=landscape_4_3',
        description: '与房东友好沟通、提前规划行程、尊重当地文化，让您的民宿之旅更加难忘',
        author: '生活方式博主',
        date: '2026-04-15'
      }
    ]
  }
})

// ==================== 民宿列表接口 ====================

// 获取民宿列表（支持筛选和分页）
Mock.mock(/\/api\/homestays/, 'get', (options) => {
  const url = options.url
  const params = new URLSearchParams(url.split('?')[1])
  
  const city = params.get('city') || ''
  const minPrice = params.get('minPrice') || 0
  const maxPrice = params.get('maxPrice') || 10000
  const roomType = params.get('roomType') || ''
  const minRating = params.get('minRating') || 0
  const sortBy = params.get('sortBy') || 'default'
  const page = parseInt(params.get('page')) || 1
  const pageSize = parseInt(params.get('pageSize')) || 10
  
  let filteredData = [...homestayData]
  
  // 城市筛选
  if (city) {
    filteredData = filteredData.filter(item => item.city.includes(city) || item.name.includes(city))
  }
  
  // 价格筛选
  filteredData = filteredData.filter(item => 
    item.price >= parseInt(minPrice) && item.price <= parseInt(maxPrice)
  )
  
  // 房型筛选
  if (roomType) {
    filteredData = filteredData.filter(item => item.roomType.includes(roomType))
  }
  
  // 评分筛选
  filteredData = filteredData.filter(item => item.rating >= parseFloat(minRating))
  
  // 排序
  switch (sortBy) {
    case 'price-asc':
      filteredData.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filteredData.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      filteredData.sort((a, b) => b.rating - a.rating)
      break
    case 'reviews':
      filteredData.sort((a, b) => b.reviews - a.reviews)
      break
    default:
      break
  }
  
  // 分页
  const total = filteredData.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredData.slice(start, end)
  
  return {
    code: 200,
    message: 'success',
    data: {
      list,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    }
  }
})

// 获取民宿详情
Mock.mock(/\/api\/homestays\/\d+/, 'get', (options) => {
  const id = parseInt(options.url.match(/\d+/)?.[0] || 1)
  const homestay = homestayData.find(item => item.id === id) || homestayData[0]
  
  // 补充更多详情信息
  const detail = {
    ...homestay,
    description: '这是一间精心设计的民宿，位于城市核心区域，交通便利，周边配套设施完善。房间采用现代化简约风格，配备高品质家具和家电，为您提供舒适温馨的居住体验。房东热情好客，将为您提供详细的入住指引和本地旅游建议。',
    houseRules: [
      '入住时间：14:00后',
      '退房时间：12:00前',
      '禁止吸烟',
      '禁止携带宠物',
      '禁止举办派对',
      '请保持房间整洁'
    ],
    cancellationPolicy: '入住前7天可免费取消，入住前3-7天取消收取房费的30%，入住前3天内取消收取房费的50%'
  }
  
  return {
    code: 200,
    message: 'success',
    data: detail
  }
})

// 获取民宿评论
Mock.mock(/\/api\/homestays\/\d+\/reviews/, 'get', (options) => {
  const url = options.url
  const params = new URLSearchParams(url.split('?')[1] || '')
  const page = parseInt(params.get('page')) || 1
  const pageSize = parseInt(params.get('pageSize')) || 5
  
  // 使用随机生成的评论数据
  const total = reviewData.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = reviewData.slice(start, end)
  
  return {
    code: 200,
    message: 'success',
    data: {
      list,
      total,
      page,
      pageSize
    }
  }
})

// ==================== 订单相关接口 ====================

// 创建订单
Mock.mock('/api/orders', 'post', (options) => {
  const data = JSON.parse(options.body)
  const order = {
    id: 'ORD' + Date.now(),
    ...data,
    status: 'pending',
    statusText: '待付款',
    createTime: new Date().toISOString(),
    payDeadline: new Date(Date.now() + 30 * 60 * 1000).toISOString()
  }
  
  return {
    code: 200,
    message: '订单创建成功',
    data: order
  }
})

// 获取订单列表
Mock.mock(/\/api\/orders/, 'get', (options) => {
  const url = options.url
  const params = new URLSearchParams(url.split('?')[1] || '')
  const status = params.get('status') || ''
  const page = parseInt(params.get('page')) || 1
  const pageSize = parseInt(params.get('pageSize')) || 10
  
  let filteredOrders = [...orderData]
  
  // 状态筛选
  if (status) {
    filteredOrders = filteredOrders.filter(item => item.status === status)
  }
  
  // 分页
  const total = filteredOrders.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredOrders.slice(start, end)
  
  return {
    code: 200,
    message: 'success',
    data: {
      list,
      total,
      page,
      pageSize
    }
  }
})

// 获取订单详情
Mock.mock(/\/api\/orders\/\w+/, 'get', (options) => {
  const id = options.url.match(/orders\/(\w+)/)?.[1]
  const order = orderData.find(item => item.id === id) || orderData[0]
  
  return {
    code: 200,
    message: 'success',
    data: order
  }
})

// 取消订单
Mock.mock(/\/api\/orders\/\w+\/cancel/, 'post', () => {
  return {
    code: 200,
    message: '订单已取消',
    data: null
  }
})

// 支付订单
Mock.mock(/\/api\/orders\/\w+\/pay/, 'post', () => {
  return {
    code: 200,
    message: '支付成功',
    data: null
  }
})

// ==================== 用户相关接口 ====================

// 登录
Mock.mock('/api/user/login', 'post', (options) => {
  const data = JSON.parse(options.body)
  
  // 模拟登录验证
  if (data.username && data.password) {
    const user = {
      id: 1,
      username: data.username,
      nickname: '旅行爱好者',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=User%20avatar%20portrait%20friendly%20smile&image_size=square',
      phone: '138****8888',
      email: 'user@example.com',
      isAdmin: data.username === 'admin'
    }
    
    return {
      code: 200,
      message: '登录成功',
      data: {
        user,
        token: 'mock_token_' + Date.now()
      }
    }
  }
  
  return {
    code: 400,
    message: '用户名或密码错误',
    data: null
  }
})

// 注册
Mock.mock('/api/user/register', 'post', (options) => {
  const data = JSON.parse(options.body)
  
  if (data.username && data.password && data.confirmPassword) {
    if (data.password !== data.confirmPassword) {
      return {
        code: 400,
        message: '两次密码输入不一致',
        data: null
      }
    }
    
    return {
      code: 200,
      message: '注册成功',
      data: {
        user: {
          id: Date.now(),
          username: data.username,
          nickname: data.username,
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Default%20user%20avatar%20portrait&image_size=square',
          phone: data.phone || '',
          email: data.email || '',
          isAdmin: false
        },
        token: 'mock_token_' + Date.now()
      }
    }
  }
  
  return {
    code: 400,
    message: '请填写完整信息',
    data: null
  }
})

// 获取用户信息
Mock.mock('/api/user/info', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: {
      id: 1,
      username: 'traveler',
      nickname: '旅行爱好者',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=User%20avatar%20portrait%20friendly%20smile&image_size=square',
      phone: '138****8888',
      email: 'user@example.com',
      registerTime: '2024-01-15',
      orderCount: 12,
      favoriteCount: 8
    }
  }
})

// 更新用户信息
Mock.mock('/api/user/info', 'put', (options) => {
  const data = JSON.parse(options.body)
  return {
    code: 200,
    message: '信息更新成功',
    data: {
      ...data,
      id: 1
    }
  }
})

// 获取收藏列表
Mock.mock('/api/user/favorites', 'get', () => {
  const favorites = homestayData.slice(0, 6).map(item => ({
    id: item.id,
    homestayId: item.id,
    name: item.name,
    image: item.images[0],
    price: item.price,
    rating: item.rating,
    location: item.location,
    createTime: '2026-04-15'
  }))
  
  return {
    code: 200,
    message: 'success',
    data: favorites
  }
})

// 添加收藏
Mock.mock('/api/user/favorites', 'post', () => {
  return {
    code: 200,
    message: '收藏成功',
    data: null
  }
})

// 取消收藏
Mock.mock(/\/api\/user\/favorites\/\d+/, 'delete', () => {
  return {
    code: 200,
    message: '已取消收藏',
    data: null
  }
})

// ==================== 管理员接口 ====================

// 获取所有用户
Mock.mock('/api/admin/users', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: userData
  }
})

// 获取所有订单（管理员）
Mock.mock('/api/admin/orders', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: {
      list: orderData,
      total: orderData.length
    }
  }
})

// 获取所有民宿（管理员）
Mock.mock('/api/admin/homestays', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: {
      list: homestayData,
      total: homestayData.length
    }
  }
})

// 获取统计数据
Mock.mock('/api/admin/statistics', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: statisticsData
  }
})

export default Mock
