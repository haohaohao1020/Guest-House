import Mock from 'mockjs'

// 生成民宿数据
const generateHomestayData = () => {
  const cities = ['北京', '上海', '杭州', '成都', '厦门', '丽江', '三亚', '西安', '苏州', '南京']
  const roomTypes = ['标准间', '大床房', '家庭房', '套房', '豪华套房', '海景房', '山景房']
  const features = ['免费WiFi', '空调', '电视', '独立卫生间', '24小时热水', '停车位', '厨房', '洗衣机', '阳台', '泳池']
  const hostTypes = ['超赞房东', '优质房东', '普通房东']
  
  const homestays = []
  
  for (let i = 1; i <= 30; i++) {
    const city = Mock.Random.pick(cities)
    const roomType = Mock.Random.pick(roomTypes)
    
    homestays.push({
      id: i,
      name: `${city}·${Mock.Random.ctitle(5, 10)}民宿`,
      city: city,
      location: `${city}市${Mock.Random.ctitle(3, 6)}区${Mock.Random.ctitle(4, 8)}路${Mock.Random.integer(1, 999)}号`,
      roomType: roomType,
      bedCount: Mock.Random.integer(1, 4),
      maxGuests: Mock.Random.integer(2, 8),
      price: Mock.Random.integer(199, 1999),
      originalPrice: Mock.Random.integer(299, 2999),
      rating: Mock.Random.float(4.0, 5.0, 1, 1),
      reviews: Mock.Random.integer(10, 500),
      hostType: Mock.Random.pick(hostTypes),
      hostName: Mock.Random.cname(),
      hostAvatar: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Portrait%20photo%20of%20friendly%20${Mock.Random.pick(['male', 'female'])}%20host&image_size=square`,
      images: [
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`${city}%20beautiful%20${roomType}%20hotel%20room%20interior%20modern%20design`)}&image_size=landscape_16_9`,
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Cozy%20bedroom%20with%20natural%20light%20${city}`)}&image_size=landscape_16_9`,
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Modern%20bathroom%20design%20clean%20and%20bright`)}&image_size=landscape_16_9`,
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Living%20room%20with%20comfortable%20sofa%20and%20view`)}&image_size=landscape_16_9`
      ],
      features: Mock.Random.shuffle(features).slice(0, Mock.Random.integer(4, 8)),
      description: Mock.Random.cparagraph(3, 5),
      checkInTime: '14:00',
      checkOutTime: '12:00',
      roomArea: Mock.Random.integer(25, 80),
      floor: Mock.Random.integer(1, 20),
      hasBreakfast: Mock.Random.boolean(),
      hasParking: Mock.Random.boolean(),
      hasPool: Mock.Random.boolean(),
      hasGym: Mock.Random.boolean(),
      tags: [
        Mock.Random.boolean() ? '近地铁' : '',
        Mock.Random.boolean() ? '江景' : '',
        Mock.Random.boolean() ? '山景' : '',
        Mock.Random.boolean() ? '海景' : '',
        Mock.Random.boolean() ? '亲子' : '',
        Mock.Random.boolean() ? '情侣' : ''
      ].filter(Boolean),
      isHot: Mock.Random.boolean(),
      isNew: Mock.Random.boolean()
    })
  }
  
  return homestays
}

// 生成订单数据
const generateOrderData = () => {
  const statuses = [
    { value: 'pending', text: '待付款' },
    { value: 'paid', text: '待入住' },
    { value: 'checkin', text: '已入住' },
    { value: 'completed', text: '已完成' },
    { value: 'cancelled', text: '已取消' }
  ]
  
  const orders = []
  
  for (let i = 1; i <= 20; i++) {
    const status = Mock.Random.pick(statuses)
    const checkInDate = Mock.Random.date('yyyy-MM-dd')
    const checkOutDate = new Date(new Date(checkInDate).getTime() + Mock.Random.integer(1, 7) * 24 * 60 * 60 * 1000)
      .toISOString().split('T')[0]
    const nights = Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (24 * 60 * 60 * 1000))
    const price = Mock.Random.integer(199, 1999)
    const totalAmount = price * nights
    
    orders.push({
      id: `ORD${String(i).padStart(8, '0')}`,
      homestayId: Mock.Random.integer(1, 30),
      homestayName: `${Mock.Random.ctitle(5, 10)}民宿`,
      homestayImage: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Beautiful%20guest%20house%20exterior%20sunny%20day`)}&image_size=landscape_4_3`,
      roomType: Mock.Random.pick(['标准间', '大床房', '家庭房', '套房']),
      checkInDate: checkInDate,
      checkOutDate: checkOutDate,
      nights: nights,
      price: price,
      totalAmount: totalAmount,
      discount: Mock.Random.integer(0, 200),
      finalAmount: totalAmount - Mock.Random.integer(0, 200),
      guestName: Mock.Random.cname(),
      guestPhone: `13${Mock.Random.string('number', 9)}`,
      guestIdCard: `110101${Mock.Random.string('number', 12)}`,
      status: status.value,
      statusText: status.text,
      createTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      payTime: status.value !== 'pending' ? Mock.Random.datetime('yyyy-MM-dd HH:mm:ss') : null,
      checkInTime: ['checkin', 'completed'].includes(status.value) ? Mock.Random.datetime('yyyy-MM-dd HH:mm:ss') : null,
      checkOutTime: status.value === 'completed' ? Mock.Random.datetime('yyyy-MM-dd HH:mm:ss') : null,
      hasCommented: status.value === 'completed' ? Mock.Random.boolean() : false,
      remark: Mock.Random.boolean() ? Mock.Random.ctitle(5, 15) : ''
    })
  }
  
  return orders
}

// 生成用户数据
const generateUserData = () => {
  const users = []
  
  for (let i = 1; i <= 15; i++) {
    users.push({
      id: i,
      username: `user${i}`,
      nickname: Mock.Random.cname(),
      avatar: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Portrait%20photo%20of%20${Mock.Random.pick(['male', 'female'])}%20person`)}&image_size=square`,
      phone: `13${Mock.Random.string('number', 9)}`,
      email: `user${i}@example.com`,
      registerTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      lastLoginTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      orderCount: Mock.Random.integer(0, 50),
      favoriteCount: Mock.Random.integer(0, 30),
      isAdmin: i === 1,
      status: Mock.Random.pick(['active', 'inactive', 'banned']),
      statusText: Mock.Random.pick(['正常', '未激活', '已禁用'])
    })
  }
  
  return users
}

// 生成评论数据
const generateReviewData = () => {
  const reviews = []
  
  for (let i = 1; i <= 50; i++) {
    const ratings = {
      overall: Mock.Random.float(4.0, 5.0, 1, 1),
      cleanliness: Mock.Random.float(4.0, 5.0, 1, 1),
      communication: Mock.Random.float(4.0, 5.0, 1, 1),
      accuracy: Mock.Random.float(4.0, 5.0, 1, 1),
      location: Mock.Random.float(4.0, 5.0, 1, 1),
      value: Mock.Random.float(4.0, 5.0, 1, 1)
    }
    
    reviews.push({
      id: i,
      homestayId: Mock.Random.integer(1, 30),
      orderId: `ORD${String(Mock.Random.integer(1, 20)).padStart(8, '0')}`,
      userId: Mock.Random.integer(1, 15),
      userName: Mock.Random.cname(),
      userAvatar: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`User%20avatar%20portrait`)}&image_size=square`,
      ratings: ratings,
      content: Mock.Random.cparagraph(2, 4),
      images: Mock.Random.boolean() ? [
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Clean%20hotel%20room%20photo`)}&image_size=square`,
        `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Beautiful%20view%20from%20window`)}&image_size=square`
      ] : [],
      reply: Mock.Random.boolean() ? {
        content: Mock.Random.cparagraph(1, 2),
        createTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss')
      } : null,
      createTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      isAnonymous: Mock.Random.boolean(),
      isHelpful: Mock.Random.integer(0, 50)
    })
  }
  
  return reviews
}

// 生成统计数据
const generateStatisticsData = () => {
  const generateTrendData = () => {
    const data = []
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    
    months.forEach(month => {
      data.push({
        month: month,
        orders: Mock.Random.integer(100, 500),
        revenue: Mock.Random.integer(50000, 300000),
        users: Mock.Random.integer(50, 200)
      })
    })
    
    return data
  }
  
  const generateCityData = () => {
    const cities = ['北京', '上海', '杭州', '成都', '厦门', '丽江', '三亚', '西安']
    return cities.map(city => ({
      name: city,
      value: Mock.Random.integer(100, 500)
    }))
  }
  
  const generateRoomTypeData = () => {
    const types = ['标准间', '大床房', '家庭房', '套房', '豪华套房']
    return types.map(type => ({
      name: type,
      value: Mock.Random.integer(50, 300)
    }))
  }
  
  return {
    overview: {
      totalUsers: 1258,
      newUsersToday: 45,
      totalOrders: 8956,
      ordersToday: 128,
      totalRevenue: 12589600,
      revenueToday: 45680,
      totalHomestays: 326,
      averageRating: 4.8
    },
    trend: generateTrendData(),
    cityDistribution: generateCityData(),
    roomTypeDistribution: generateRoomTypeData(),
    recentOrders: orderData.slice(0, 5),
    hotHomestays: homestayData.slice(0, 5).map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      rating: item.rating,
      orders: Mock.Random.integer(50, 200)
    }))
  }
}

// 导出数据
export const homestayData = generateHomestayData()
export const orderData = generateOrderData()
export const userData = generateUserData()
export const reviewData = generateReviewData()
export const statisticsData = generateStatisticsData()
