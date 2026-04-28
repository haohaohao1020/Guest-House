<template>
  <header class="header">
    <div class="header-container container">
      <!-- 移动端菜单按钮 (左侧) -->
      <div class="mobile-menu-btn" @click="showMobileMenu = !showMobileMenu">
        <i class="el-icon-menu"></i>
      </div>
      
      <!-- Logo (中间) -->
      <div class="logo" @click="goHome">
        <span class="logo-icon">🏡</span>
        <span class="logo-text">Guest House</span>
      </div>
      
      <!-- 导航菜单 (PC端中间) -->
      <nav class="nav-menu">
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
      
      <!-- 用户操作区 (右侧) -->
      <div class="user-actions">
        <template v-if="isLoggedIn">
          <router-link :to="{ path: '/profile' }" class="user-info">
            <el-avatar :size="32" :src="userInfo.avatar">
              <span class="avatar-text">{{ userInfo.nickname?.charAt(0) }}</span>
            </el-avatar>
            <span class="user-name pc-only">{{ userInfo.nickname }}</span>
          </router-link>
          <span class="divider pc-only">|</span>
          <button class="logout-btn pc-only" @click="handleLogout">退出</button>
        </template>
        <template v-else>
          <router-link :to="{ path: '/login' }" class="login-btn">登录</router-link>
          <router-link :to="{ path: '/register' }" class="register-btn">注册</router-link>
        </template>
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
export default {
  name: 'Header',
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
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  background-color: var(--bg-white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-container {
  height: 64px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  font-size: 22px;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 8px;
  order: -1;
  z-index: 1;
}

/* Logo样式 */
.logo {
  display: flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  z-index: 1;
  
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
  display: flex;
  align-items: center;
  height: 100%;
  flex: 1;
  justify-content: center;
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
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1;
}

.user-info {
  display: flex;
  align-items: center;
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
  white-space: nowrap;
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

/* PC端显示 */
.pc-only {
  display: inline;
}

/* 移动端菜单 */
.mobile-menu {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  background-color: var(--bg-white);
  border-top: 1px solid var(--border-light-color);
  padding: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  z-index: 9998;
}

.mobile-menu-item {
  display: flex;
  align-items: center;
  padding: 14px 24px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 1px solid var(--border-light-color);
  
  i {
    margin-right: 12px;
    color: var(--primary-color);
    font-size: 16px;
  }
  
  &:hover {
    background-color: var(--primary-light-color);
    color: var(--primary-color);
  }
  
  &:last-child {
    border-bottom: none;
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

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 768px) {
  .header-container {
    height: 50px;
    padding: 0 16px;
  }
  
  /* 移动端布局：菜单按钮(左) - Logo(中) - 登录注册(右) */
  .mobile-menu-btn {
    display: block;
    order: 1;
    padding: 4px;
  }
  
  .logo {
    order: 2;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    
    .logo-icon {
      font-size: 22px;
      margin-right: 4px;
    }
    
    .logo-text {
      font-size: 15px;
      letter-spacing: 0.5px;
    }
  }
  
  .nav-menu {
    display: none;
  }
  
  .user-actions {
    order: 3;
    gap: 6px;
  }
  
  .login-btn,
  .register-btn {
    padding: 4px 10px;
    font-size: 12px;
  }
  
  .register-btn {
    padding: 4px 12px;
  }
  
  .user-info {
    .user-name {
      display: none;
    }
  }
  
  .divider,
  .logout-btn {
    display: none;
  }
  
  .pc-only {
    display: none;
  }
  
  /* 移动端菜单 */
  .mobile-menu {
    top: 50px;
    max-height: calc(100vh - 50px);
  }
  
  .mobile-menu-item {
    padding: 12px 20px;
  }
}

/* 小屏手机适配 */
@media screen and (max-width: 480px) {
  .header-container {
    height: 46px;
    padding: 0 12px;
  }
  
  .logo {
    .logo-icon {
      font-size: 20px;
    }
    
    .logo-text {
      font-size: 13px;
    }
  }
  
  .login-btn,
  .register-btn {
    padding: 3px 8px;
    font-size: 11px;
  }
  
  .mobile-menu {
    top: 46px;
    max-height: calc(100vh - 46px);
  }
}
</style>
