import axios from 'axios'
import { Message } from 'element-ui'

// 创建axios实例
const service = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // 添加时间戳，防止缓存
    config.params = {
      _t: Date.now(),
      ...config.params
    }
    
    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    
    // 响应成功
    if (res.code === 200) {
      return res
    }
    
    // 业务错误
    Message({
      message: res.message || '请求失败',
      type: 'error',
      duration: 3000
    })
    
    // 特殊状态码处理
    if (res.code === 401) {
      // 未授权，清除token并跳转登录页
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
      window.location.href = '/login'
    }
    
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  error => {
    console.error('响应错误:', error)
    
    let message = '网络错误'
    
    if (error.response) {
      switch (error.response.status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          window.location.href = '/login'
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求地址不存在'
          break
        case 408:
          message = '请求超时'
          break
        case 500:
          message = '服务器内部错误'
          break
        case 501:
          message = '服务未实现'
          break
        case 502:
          message = '网关错误'
          break
        case 503:
          message = '服务不可用'
          break
        case 504:
          message = '网关超时'
          break
        case 505:
          message = 'HTTP版本不受支持'
          break
        default:
          message = `连接错误 ${error.response.status}`
      }
    } else if (error.code === 'ECONNABORTED' && error.message.includes('timeout')) {
      message = '请求超时，请稍后重试'
    } else if (error.message.includes('Network Error')) {
      message = '网络连接失败，请检查网络'
    }
    
    Message({
      message: message,
      type: 'error',
      duration: 3000
    })
    
    return Promise.reject(error)
  }
)

// 封装请求方法
const request = {
  // GET请求
  get(url, params = {}) {
    return service({
      method: 'get',
      url,
      params
    })
  },
  
  // POST请求
  post(url, data = {}) {
    return service({
      method: 'post',
      url,
      data
    })
  },
  
  // PUT请求
  put(url, data = {}) {
    return service({
      method: 'put',
      url,
      data
    })
  },
  
  // DELETE请求
  delete(url, params = {}) {
    return service({
      method: 'delete',
      url,
      params
    })
  },
  
  // 上传文件
  upload(url, file, onProgress = null) {
    const formData = new FormData()
    formData.append('file', file)
    
    return service({
      method: 'post',
      url,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: progressEvent => {
        if (onProgress) {
          const percent = (progressEvent.loaded / progressEvent.total) * 100
          onProgress(percent)
        }
      }
    })
  },
  
  // 并发请求
  all(requests) {
    return axios.all(requests)
  },
  
  // 并发请求处理
  spread(callback) {
    return axios.spread(callback)
  }
}

export default request
