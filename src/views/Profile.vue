<template>
  <div class="profile-page page-container">
    <div class="container">
      <div class="profile-content">
        <!-- 左侧侧边栏 -->
        <div class="sidebar">
          <!-- 用户信息卡片 -->
          <div class="user-card card">
            <div class="user-info">
              <el-avatar :size="80" :src="userInfo.avatar">
                <span class="avatar-text">{{ userInfo.nickname?.charAt(0) }}</span>
              </el-avatar>
              <div class="user-detail">
                <h3 class="user-name">{{ userInfo.nickname }}</h3>
                <p class="user-phone">{{ userInfo.phone }}</p>
                <div class="user-stats">
                  <div class="stat-item">
                    <span class="stat-number">{{ userInfo.orderCount || 0 }}</span>
                    <span class="stat-label">订单</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-number">{{ userInfo.favoriteCount || 0 }}</span>
                    <span class="stat-label">收藏</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 导航菜单 -->
          <div class="nav-menu card">
            <div 
              v-for="menu in menuList" 
              :key="menu.path"
              class="menu-item"
              :class="{ active: isMenuActive(menu.path) }"
              @click="navigateTo(menu.path)"
            >
              <span class="menu-icon">{{ menu.icon }}</span>
              <span class="menu-name">{{ menu.name }}</span>
              <span class="menu-arrow">›</span>
            </div>
            
            <!-- 退出登录 -->
            <div class="menu-item logout-item" @click="handleLogout">
              <span class="menu-icon">🚪</span>
              <span class="menu-name">退出登录</span>
            </div>
          </div>
          
          <!-- 管理员入口 -->
          <div v-if="isAdmin" class="admin-entry card">
            <div class="entry-item" @click="goToAdmin">
              <span class="entry-icon">⚙️</span>
              <div class="entry-content">
                <span class="entry-title">后台管理</span>
                <span class="entry-desc">管理房源、订单、用户</span>
              </div>
              <span class="entry-arrow">›</span>
            </div>
          </div>
        </div>
        
        <!-- 右侧内容区 -->
        <div class="content">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { userApi } from '@/api'

export default {
  name: 'Profile',
  data() {
    return {
      // 用户信息
      userInfo: {},
      // 菜单列表
      menuList: [
        {
          name: '我的订单',
          path: '/profile/orders',
          icon: '📋'
        },
        {
          name: '我的收藏',
          path: '/profile/favorites',
          icon: '❤️'
        },
        {
          name: '个人资料',
          path: '/profile/info',
          icon: '👤'
        }
      ]
    }
  },
  computed: {
    // 是否为管理员
    isAdmin() {
      return this.userInfo.isAdmin === true
    }
  },
  created() {
    this.loadUserInfo()
  },
  methods: {
    // 加载用户信息
    loadUserInfo() {
      // 从localStorage获取用户信息
      const savedUserInfo = localStorage.getItem('userInfo')
      if (savedUserInfo) {
        this.userInfo = JSON.parse(savedUserInfo)
      }
    },
    // 检查菜单是否激活
    isMenuActive(path) {
      return this.$route.path === path || this.$route.path.startsWith(path + '/')
    },
    // 导航到指定路径
    navigateTo(path) {
      this.$router.push(path)
    },
    // 跳转到后台管理
    goToAdmin() {
      this.$router.push('/admin')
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
      }).catch(() => {})
    }
  }
}
</script>

<style scoped lang="scss">
.profile-page {
  background-color: var(--bg-color);
}

.profile-content {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

/* 左侧侧边栏 */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 用户信息卡片 */
.user-card {
  padding: 24px;
}

.user-info {
  text-align: center;
}

.user-detail {
  margin-top: 16px;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 6px 0;
}

.user-phone {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 16px 0;
}

.user-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding-top: 16px;
  border-top: 1px solid var(--border-light-color);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-number {
  font-size: 20px;
  font-weight: bold;
  color: var(--primary-color);
}

.stat-label {
  font-size: 12px;
  color: var(--text-light);
}

.avatar-text {
  background-color: var(--primary-color);
  color: var(--text-white);
  font-size: 24px;
}

/* 导航菜单 */
.nav-menu {
  padding: 8px 0;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-light-color);
    
    .menu-name,
    .menu-arrow {
      color: var(--primary-color);
    }
  }
  
  &.active {
    background-color: var(--primary-light-color);
    border-left: 3px solid var(--primary-color);
    
    .menu-name {
      color: var(--primary-color);
      font-weight: 500;
    }
  }
  
  &.logout-item {
    border-top: 1px solid var(--border-light-color);
    margin-top: 8px;
    padding-top: 16px;
    color: var(--accent-color);
    
    &:hover {
      background-color: rgba(255, 107, 107, 0.05);
      
      .menu-name {
        color: var(--accent-color);
      }
    }
  }
}

.menu-icon {
  font-size: 18px;
}

.menu-name {
  flex: 1;
  font-size: 14px;
  color: var(--text-secondary);
  transition: color 0.3s ease;
}

.menu-arrow {
  font-size: 16px;
  color: var(--text-light);
  transition: color 0.3s ease;
}

/* 管理员入口 */
.admin-entry {
  padding: 16px;
}

.entry-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  border-radius: var(--border-radius);
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-light-color);
  }
}

.entry-icon {
  font-size: 24px;
}

.entry-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.entry-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.entry-desc {
  font-size: 12px;
  color: var(--text-light);
}

.entry-arrow {
  font-size: 16px;
  color: var(--text-light);
}

/* 右侧内容区 */
.content {
  min-height: 600px;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1024px) {
  .profile-content {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .user-card {
    width: 100%;
  }
  
  .nav-menu {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 16px;
    
    .menu-item {
      flex: 1;
      min-width: 120px;
      justify-content: center;
      border-radius: var(--border-radius);
      padding: 12px 16px;
      
      &.active {
        border-left: none;
        border-bottom: 2px solid var(--primary-color);
      }
      
      &.logout-item {
        border-top: none;
        margin-top: 0;
        padding-top: 12px;
      }
    }
    
    .menu-arrow {
      display: none;
    }
  }
  
  .admin-entry {
    width: 100%;
  }
}

@media screen and (max-width: 768px) {
  .nav-menu {
    .menu-item {
      min-width: 100px;
      flex-direction: column;
      gap: 6px;
      
      .menu-icon {
        font-size: 20px;
      }
      
      .menu-name {
        font-size: 12px;
      }
    }
  }
  
  .user-info {
    .user-stats {
      gap: 24px;
    }
  }
}
</style>
