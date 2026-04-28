<template>
  <div class="admin-page">
    <!-- 顶部导航栏 -->
    <header class="admin-header">
      <div class="header-left">
        <div class="logo" @click="goHome">
          <span class="logo-icon">🏡</span>
          <span class="logo-text">Guest House</span>
          <span class="logo-tag">管理后台</span>
        </div>
      </div>
      <div class="header-right">
        <div class="header-actions">
          <el-button type="text" @click="toggleFullscreen">
            <span class="action-icon">{{ isFullscreen ? '⛶' : '⛶' }}</span>
          </el-button>
          <el-badge :value="5" class="notification-badge">
            <el-button type="text">
              <span class="action-icon">🔔</span>
            </el-button>
          </el-badge>
        </div>
        <el-dropdown @command="handleCommand">
          <div class="user-info">
            <el-avatar :size="36" :src="userInfo.avatar">
              {{ userInfo.nickname?.charAt(0) }}
            </el-avatar>
            <span class="user-name">{{ userInfo.nickname }}</span>
            <span class="user-role">管理员</span>
            <i class="el-icon-arrow-down"></i>
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="profile">
              <span>👤</span>
              <span>个人中心</span>
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <span>⚙️</span>
              <span>系统设置</span>
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <span>🚪</span>
              <span>退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </header>
    
    <!-- 主要内容区 -->
    <div class="admin-main">
      <!-- 左侧侧边栏 -->
      <aside class="admin-sidebar">
        <el-menu
          :default-active="activeMenu"
          class="sidebar-menu"
          background-color="#fff"
          text-color="#606266"
          active-text-color="#7ac6a2"
          router
        >
          <el-menu-item index="/admin/dashboard">
            <span class="menu-icon">📊</span>
            <span slot="title">数据统计</span>
          </el-menu-item>
          
          <el-submenu index="homestays">
            <template slot="title">
              <span class="menu-icon">🏠</span>
              <span>房源管理</span>
            </template>
            <el-menu-item index="/admin/homestays">
              <span slot="title">房源列表</span>
            </el-menu-item>
            <el-menu-item index="/admin/homestays/add">
              <span slot="title">添加房源</span>
            </el-menu-item>
          </el-submenu>
          
          <el-menu-item index="/admin/orders">
            <span class="menu-icon">📋</span>
            <span slot="title">订单管理</span>
            <el-badge :value="12" class="menu-badge" is-dot />
          </el-menu-item>
          
          <el-menu-item index="/admin/users">
            <span class="menu-icon">👥</span>
            <span slot="title">用户管理</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/reviews">
            <span class="menu-icon">💬</span>
            <span slot="title">评论管理</span>
          </el-menu-item>
          
          <el-submenu index="settings">
            <template slot="title">
              <span class="menu-icon">⚙️</span>
              <span>系统设置</span>
            </template>
            <el-menu-item index="/admin/settings/basic">
              <span slot="title">基本设置</span>
            </el-menu-item>
            <el-menu-item index="/admin/settings/permission">
              <span slot="title">权限管理</span>
            </el-menu-item>
          </el-submenu>
        </el-menu>
      </aside>
      
      <!-- 右侧内容区 -->
      <main class="admin-content">
        <!-- 面包屑导航 -->
        <div class="breadcrumb">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/admin' }">
              <span>🏠</span>
              <span>首页</span>
            </el-breadcrumb-item>
            <el-breadcrumb-item 
              v-for="(item, index) in breadcrumbItems" 
              :key="index"
            >
              {{ item }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        
        <!-- 页面内容 -->
        <div class="page-content">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Admin',
  data() {
    return {
      // 用户信息
      userInfo: {},
      // 全屏状态
      isFullscreen: false
    }
  },
  computed: {
    // 当前激活的菜单
    activeMenu() {
      return this.$route.path
    },
    // 面包屑导航项
    breadcrumbItems() {
      const pathMap = {
        '/admin/dashboard': ['数据统计'],
        '/admin/homestays': ['房源管理', '房源列表'],
        '/admin/homestays/add': ['房源管理', '添加房源'],
        '/admin/orders': ['订单管理'],
        '/admin/users': ['用户管理'],
        '/admin/reviews': ['评论管理'],
        '/admin/settings/basic': ['系统设置', '基本设置'],
        '/admin/settings/permission': ['系统设置', '权限管理']
      }
      return pathMap[this.$route.path] || []
    }
  },
  created() {
    this.loadUserInfo()
  },
  methods: {
    // 加载用户信息
    loadUserInfo() {
      const savedUserInfo = localStorage.getItem('userInfo')
      if (savedUserInfo) {
        this.userInfo = JSON.parse(savedUserInfo)
      }
    },
    // 跳转首页
    goHome() {
      this.$router.push('/')
    },
    // 切换全屏
    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen()
        this.isFullscreen = true
      } else {
        document.exitFullscreen()
        this.isFullscreen = false
      }
    },
    // 处理下拉菜单命令
    handleCommand(command) {
      switch (command) {
        case 'profile':
          this.$router.push('/profile')
          break
        case 'settings':
          this.$router.push('/admin/settings/basic')
          break
        case 'logout':
          this.handleLogout()
          break
      }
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
        
        // 跳转到登录页
        this.$router.push('/login')
      }).catch(() => {})
    }
  }
}
</script>

<style scoped lang="scss">
.admin-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f0f2f5;
}

/* 顶部导航栏 */
.admin-header {
  height: 60px;
  background-color: var(--bg-white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-left {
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
    
    .logo-tag {
      margin-left: 12px;
      padding: 2px 8px;
      font-size: 12px;
      color: var(--primary-color);
      background-color: var(--primary-light-color);
      border-radius: 4px;
    }
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
  
  .header-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    
    .action-icon {
      font-size: 20px;
    }
    
    .notification-badge {
      :deep(.el-badge__content) {
        top: 2px;
        right: 2px;
      }
    }
  }
  
  .user-info {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    
    .user-name {
      font-size: 14px;
      color: var(--text-primary);
      font-weight: 500;
    }
    
    .user-role {
      font-size: 12px;
      color: var(--primary-color);
      padding: 2px 8px;
      background-color: var(--primary-light-color);
      border-radius: 4px;
    }
  }
}

/* 主要内容区 */
.admin-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* 左侧侧边栏 */
.admin-sidebar {
  width: 220px;
  background-color: var(--bg-white);
  border-right: 1px solid var(--border-light-color);
  overflow-y: auto;
  
  .sidebar-menu {
    border-right: none;
    height: 100%;
    
    .menu-icon {
      font-size: 18px;
      margin-right: 8px;
    }
    
    .menu-badge {
      margin-left: 8px;
    }
    
    :deep(.el-menu-item) {
      height: 50px;
      line-height: 50px;
      
      &:hover {
        background-color: var(--primary-light-color);
      }
      
      &.is-active {
        background-color: var(--primary-light-color);
        color: var(--primary-color);
      }
    }
    
    :deep(.el-submenu__title) {
      height: 50px;
      line-height: 50px;
      
      &:hover {
        background-color: var(--primary-light-color);
      }
    }
    
    :deep(.el-menu--inline) {
      .el-menu-item {
        height: 45px;
        line-height: 45px;
        padding-left: 56px !important;
      }
    }
  }
}

/* 右侧内容区 */
.admin-content {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 0 24px 24px;
}

/* 面包屑导航 */
.breadcrumb {
  padding: 20px 0;
  
  :deep(.el-breadcrumb__item) {
    .el-breadcrumb__inner {
      font-size: 14px;
      color: var(--text-secondary);
      
      &.is-link:hover {
        color: var(--primary-color);
      }
    }
    
    &:last-child {
      .el-breadcrumb__inner {
        color: var(--text-primary);
        font-weight: 500;
      }
    }
  }
}

/* 页面内容 */
.page-content {
  flex: 1;
  min-height: 0;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1024px) {
  .admin-sidebar {
    width: 60px;
    
    .sidebar-menu {
      .menu-icon {
        margin-right: 0;
      }
      
      :deep(.el-menu-item) {
        padding-left: 0 !important;
        padding-right: 0;
        text-align: center;
      }
      
      :deep(.el-submenu__title) {
        padding-left: 0 !important;
        padding-right: 0;
        text-align: center;
      }
    }
  }
}

@media screen and (max-width: 768px) {
  .admin-header {
    padding: 0 16px;
    
    .header-left {
      .logo {
        .logo-text,
        .logo-tag {
          display: none;
        }
      }
    }
    
    .header-right {
      .user-info {
        .user-name,
        .user-role {
          display: none;
        }
      }
    }
  }
  
  .admin-sidebar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 60px;
    z-index: 1000;
    border-right: none;
    border-top: 1px solid var(--border-light-color);
    
    .sidebar-menu {
      display: flex;
      height: 100%;
      
      .el-menu-item,
      .el-submenu {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .el-submenu__title {
        padding: 0 !important;
      }
    }
  }
  
  .admin-content {
    padding: 0 16px 80px;
  }
}
</style>
