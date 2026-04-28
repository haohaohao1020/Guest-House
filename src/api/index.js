import request from '@/utils/request'

// ==================== 首页相关接口 ====================
export const homeApi = {
  // 获取轮播图
  getBanner() {
    return request.get('/home/banner')
  },
  
  // 获取热门民宿
  getHotHomestays() {
    return request.get('/home/hot')
  },
  
  // 获取地区分类
  getCategories() {
    return request.get('/home/categories')
  },
  
  // 获取特色房源
  getFeatured() {
    return request.get('/home/featured')
  },
  
  // 获取入住攻略
  getGuides() {
    return request.get('/home/guides')
  }
}

// ==================== 民宿相关接口 ====================
export const homestayApi = {
  // 获取民宿列表
  getList(params = {}) {
    return request.get('/homestays', params)
  },
  
  // 获取民宿详情
  getDetail(id) {
    return request.get(`/homestays/${id}`)
  },
  
  // 获取民宿评论
  getReviews(id, params = {}) {
    return request.get(`/homestays/${id}/reviews`, params)
  }
}

// ==================== 订单相关接口 ====================
export const orderApi = {
  // 创建订单
  create(data) {
    return request.post('/orders', data)
  },
  
  // 获取订单列表
  getList(params = {}) {
    return request.get('/orders', params)
  },
  
  // 获取订单详情
  getDetail(id) {
    return request.get(`/orders/${id}`)
  },
  
  // 取消订单
  cancel(id) {
    return request.post(`/orders/${id}/cancel`)
  },
  
  // 支付订单
  pay(id) {
    return request.post(`/orders/${id}/pay`)
  }
}

// ==================== 用户相关接口 ====================
export const userApi = {
  // 登录
  login(data) {
    return request.post('/user/login', data)
  },
  
  // 注册
  register(data) {
    return request.post('/user/register', data)
  },
  
  // 获取用户信息
  getInfo() {
    return request.get('/user/info')
  },
  
  // 更新用户信息
  updateInfo(data) {
    return request.put('/user/info', data)
  },
  
  // 获取收藏列表
  getFavorites() {
    return request.get('/user/favorites')
  },
  
  // 添加收藏
  addFavorite(homestayId) {
    return request.post('/user/favorites', { homestayId })
  },
  
  // 取消收藏
  removeFavorite(id) {
    return request.delete(`/user/favorites/${id}`)
  }
}

// ==================== 管理员相关接口 ====================
export const adminApi = {
  // 获取统计数据
  getStatistics() {
    return request.get('/admin/statistics')
  },
  
  // 获取所有用户
  getUsers() {
    return request.get('/admin/users')
  },
  
  // 获取所有订单
  getOrders(params = {}) {
    return request.get('/admin/orders', params)
  },
  
  // 获取所有民宿
  getHomestays(params = {}) {
    return request.get('/admin/homestays', params)
  }
}

export default {
  ...homeApi,
  ...homestayApi,
  ...orderApi,
  ...userApi,
  ...adminApi
}
