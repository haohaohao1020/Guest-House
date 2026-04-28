import Vue from 'vue'
import VueRouter from 'vue-router'

// 路由懒加载
const Home = () => import('@/views/Home.vue')
const HomestayList = () => import('@/views/HomestayList.vue')
const HomestayDetail = () => import('@/views/HomestayDetail.vue')
const Booking = () => import('@/views/Booking.vue')
const Login = () => import('@/views/Login.vue')
const Register = () => import('@/views/Register.vue')
const Profile = () => import('@/views/Profile.vue')
const Admin = () => import('@/views/Admin.vue')

// 导入子路由组件
const AdminDashboard = () => import('@/views/admin/Dashboard.vue')
const HomestayManagement = () => import('@/views/admin/HomestayManagement.vue')
const OrderManagement = () => import('@/views/admin/OrderManagement.vue')
const UserManagement = () => import('@/views/admin/UserManagement.vue')
const ReviewManagement = () => import('@/views/admin/ReviewManagement.vue')

Vue.use(VueRouter)

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '首页',
      requiresAuth: false
    }
  },
  {
    path: '/homestays',
    name: 'HomestayList',
    component: HomestayList,
    meta: {
      title: '民宿列表',
      requiresAuth: false
    }
  },
  {
    path: '/homestays/:id',
    name: 'HomestayDetail',
    component: HomestayDetail,
    meta: {
      title: '民宿详情',
      requiresAuth: false
    }
  },
  {
    path: '/booking/:id',
    name: 'Booking',
    component: Booking,
    meta: {
      title: '预订下单',
      requiresAuth: true
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      requiresAuth: false,
      hideHeader: true
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      title: '注册',
      requiresAuth: false,
      hideHeader: true
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: '个人中心',
      requiresAuth: true
    },
    children: [
      {
        path: '',
        redirect: 'orders'
      },
      {
        path: 'orders',
        name: 'ProfileOrders',
        component: () => import('@/views/profile/Orders.vue'),
        meta: {
          title: '我的订单'
        }
      },
      {
        path: 'favorites',
        name: 'ProfileFavorites',
        component: () => import('@/views/profile/Favorites.vue'),
        meta: {
          title: '我的收藏'
        }
      },
      {
        path: 'info',
        name: 'ProfileInfo',
        component: () => import('@/views/profile/Info.vue'),
        meta: {
          title: '个人资料'
        }
      }
    ]
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    meta: {
      title: '后台管理',
      requiresAuth: true,
      requiresAdmin: true
    },
    children: [
      {
        path: '',
        redirect: 'dashboard'
      },
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: AdminDashboard,
        meta: {
          title: '数据统计'
        }
      },
      {
        path: 'homestays',
        name: 'HomestayManagement',
        component: HomestayManagement,
        meta: {
          title: '房源管理'
        }
      },
      {
        path: 'orders',
        name: 'OrderManagement',
        component: OrderManagement,
        meta: {
          title: '订单管理'
        }
      },
      {
        path: 'users',
        name: 'UserManagement',
        component: UserManagement,
        meta: {
          title: '用户管理'
        }
      },
      {
        path: 'reviews',
        name: 'ReviewManagement',
        component: ReviewManagement,
        meta: {
          title: '评论管理'
        }
      }
    ]
  },
  {
    path: '*',
    redirect: '/'
  }
]

// 创建路由实例
const router = new VueRouter({
  mode: 'history',
  base: '/',
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 滚动行为控制
    if (savedPosition) {
      return savedPosition
    } else {
      return { x: 0, y: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - Guest House` : 'Guest House - 民宿酒店预订系统'
  
  // 获取用户信息和token
  const token = localStorage.getItem('token')
  const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null
  
  // 检查是否需要登录
  if (to.meta.requiresAuth && !token) {
    // 需要登录但未登录，跳转到登录页
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
    return
  }
  
  // 检查是否需要管理员权限
  if (to.meta.requiresAdmin && (!userInfo || !userInfo.isAdmin)) {
    // 需要管理员权限但不是管理员，跳转到首页
    next('/')
    return
  }
  
  // 已登录用户访问登录/注册页，跳转到个人中心
  if (token && (to.path === '/login' || to.path === '/register')) {
    next('/profile')
    return
  }
  
  next()
})

// 路由后置守卫
router.afterEach((to, from) => {
  // 页面加载完成后的处理
  // 可以在这里添加页面埋点等操作
})

export default router
