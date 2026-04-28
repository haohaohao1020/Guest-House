<template>
  <header class="header">
    <div class="header-container container flex-between">
      <!-- Logo -->
      <div class="logo" @click="goHome">
        <span class="logo-icon">🏡</span>
        <span class="logo-text">Guest House</span>
      </div>
      
      <!-- 导航菜单 -->
      <nav class="nav-menu flex">
        <router-link 
          :to="{ path: '/' }" 
          class="nav-item"
          :class="{ active: $route.path === '/' }"
        >
          首页
        </router-link>
        <router-link 
          :to="{ path: '/homestays' }" 
          class="nav-item"
          :class="{ active: $route.path.startsWith('/homestays') }"
        >
          民宿列表
        </router-link>
        <router-link 
          v-if="isAdmin"
          :to="{ path: '/admin' }" 
          class="nav-item"
          :class="{ active: $route.path.startsWith('/admin') }"
        >
          后台管理
        </router-link>
      </nav>
      
      <!-- 用户操作区 -->
      <div class="user-actions flex-center">
        <template v-if="isLoggedIn">
          <router-link :to="{ path: '/profile' }" class="user-info flex-center">
            <el-avatar :size="32" :src="userInfo.avatar">
              <span class="avatar-text">{{ userInfo.nickname?.charAt(0) }}</span>
            </el-avatar>
            <span class="user-name">{{ userInfo.nickname }}</span>
          </router-link>
          <span class="divider">|</span>
          <button class="logout-btn" @click="handleLogout">退出登录</button>
        </template>
        <template v-else>
          <router-link :to="{ path: '/login' }" class="login-btn">登录</router-link>
          <router-link :to="{ path: '/register' }" class="register-btn">注册</router-link>
        </template>
      </div>
      
      <!-- 移动端菜单按钮 -->
      <div class="mobile-menu-btn" @click="showMobileMenu = !showMobileMenu">
        <el-icon><Menu /></el-icon>
      </div>
    </div>
    
    <!-- 移动端下拉菜单 -->
    <transition name="slide-down">
      <div v-if="showMobileMenu" class="mobile-menu">
        <div class="mobile-menu-item" @click="goHome">首页</div>
        <div class="mobile-menu-item" @click="goTo('/homestays')">民宿列表</div>
        <template v-if="isLoggedIn">
          <div class="mobile-menu-item" @click="goTo('/profile')">个人中心</div>
          <template v-if="isAdmin">
            <div class="mobile-menu-item" @click="goTo('/admin')">后台管理</div>
          </template>
          <div class="mobile-menu-item" @click="handleLogout">退出登录</div>
        </template>
        <template v-else>
          <div class="mobile-menu-item" @click="goTo('/login')">登录</div>
          <div class="mobile-menu-item" @click="goTo('/register')">注册</div>
        </template>
      </div>
    </transition>
  </header>
</template>

<script>
import { Menu } from '@element-ui/icons'

export default {
  name: 'Header',
  components: {
    Menu
  },
  data() {
    return {
      showMobileMenu: false
    }
  },
  computed: {
    // 是否已登录
    isLoggedIn() {
      return !!localStorage.getItem('token')
    },
    // 用户信息
    userInfo() {
      const info = localStorage.getItem('userInfo')
      return info ? JSON.parse(info) : {}
    },
    // 是否为管理员
    isAdmin() {
      return this.userInfo.isAdmin === true
    }
  },
  methods: {
    // 跳转到首页
    goHome() {
      this.$router.push('/')
      this.showMobileMenu = false
    },
    // 跳转到指定路由
    goTo(path) {
      this.$router.push(path)
      this.showMobileMenu = false
    },
    // 退出登录
    handleLogout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 清除登录信息
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        
        // 显示成功提示
        this.$message.success('已退出登录')
        
        // 跳转到首页
        this.$router.push('/')
        this.showMobileMenu = false
      }).catch(() => {})
    }
  }
}
</script>

<style scoped lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: var(--bg-white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-container {
  height: 64px;
}

/* Logo样式 */
.logo {
  display: flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  
  .logo-icon {
    font-size: 28px;
    margin-right: 8px;
  }
  
  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: var(--primary-color);
    letter-spacing: 1px;
  }
}

/* 导航菜单 */
.nav-menu {
  height: 100%;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 24px;
  font-size: 15px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
    background-color: var(--primary-light-color);
  }
  
  &.active {
    color: var(--primary-color);
    font-weight: 500;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40px;
      height: 3px;
      background-color: var(--primary-color);
      border-radius: 2px;
    }
  }
}

/* 用户操作区 */
.user-actions {
  gap: 12px;
}

.user-info {
  gap: 8px;
  text-decoration: none;
  color: var(--text-primary);
  
  .avatar-text {
    background-color: var(--primary-color);
    color: var(--text-white);
    font-size: 14px;
  }
  
  .user-name {
    font-size: 14px;
    max-width: 80px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  &:hover {
    color: var(--primary-color);
  }
}

.divider {
  color: var(--border-color);
  font-size: 12px;
}

.logout-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-secondary);
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-color);
  }
}

.login-btn,
.register-btn {
  padding: 6px 16px;
  font-size: 14px;
  text-decoration: none;
  border-radius: var(--border-radius);
  transition: all 0.3s ease;
}

.login-btn {
  color: var(--text-secondary);
  
  &:hover {
    color: var(--primary-color);
  }
}

.register-btn {
  background-color: var(--primary-color);
  color: var(--text-white);
  
  &:hover {
    background-color: var(--primary-hover-color);
  }
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-secondary);
}

/* 移动端菜单 */
.mobile-menu {
  background-color: var(--bg-white);
  border-top: 1px solid var(--border-light-color);
  padding: 8px 0;
}

.mobile-menu-item {
  padding: 12px 20px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-light-color);
    color: var(--primary-color);
  }
}

/* 动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 响应式适配 */
@media screen and (max-width: 768px) {
  .header-container {
    height: 56px;
  }
  
  .nav-menu,
  .user-actions {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .logo-text {
    font-size: 16px;
  }
  
  .logo-icon {
    font-size: 24px;
  }
}
</style>
