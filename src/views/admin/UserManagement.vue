<template>
  <div class="user-management-page">
    <!-- 工具栏 -->
    <div class="toolbar card">
      <div class="toolbar-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索用户名、昵称、手机号"
          style="width: 240px"
          clearable
          @keyup.enter="searchUsers"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
        <el-select v-model="searchStatus" placeholder="用户状态" clearable style="width: 140px">
          <el-option label="全部状态" value="" />
          <el-option label="正常" value="active" />
          <el-option label="未激活" value="inactive" />
          <el-option label="已禁用" value="banned" />
        </el-select>
        <el-date-picker
          v-model="registerDateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="注册开始日期"
          end-placeholder="注册结束日期"
          style="width: 240px"
        />
        <el-button type="primary" @click="searchUsers">
          <i class="el-icon-search"></i>
          搜索
        </el-button>
        <el-button @click="resetSearch">
          <i class="el-icon-refresh"></i>
          重置
        </el-button>
      </div>
      <div class="toolbar-right">
        <el-button type="success" @click="handleExport">
          <i class="el-icon-download"></i>
          导出用户
        </el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-item card">
        <span class="stat-label">总用户数</span>
        <span class="stat-value total">{{ pagination.total }}</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">今日新增</span>
        <span class="stat-value today">45</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">活跃用户</span>
        <span class="stat-value active">8,560</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">已禁用</span>
        <span class="stat-value banned">12</span>
      </div>
    </div>
    
    <!-- 用户列表 -->
    <div class="table-section card" v-loading="loading">
      <el-table :data="userList" style="width: 100%" stripe>
        <el-table-column type="selection" width="50" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="avatar" label="头像" width="80">
          <template slot-scope="scope">
            <el-avatar :size="40" :src="scope.row.avatar">
              {{ scope.row.nickname?.charAt(0) }}
            </el-avatar>
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="nickname" label="昵称" width="120" />
        <el-table-column prop="phone" label="手机号" width="130">
          <template slot-scope="scope">
            <span>{{ scope.row.phone?.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" min-width="150" show-overflow-tooltip>
          <template slot-scope="scope">
            <span v-if="scope.row.email">{{ scope.row.email }}</span>
            <span v-else class="text-light">未绑定</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数" width="80" align="center" />
        <el-table-column prop="favoriteCount" label="收藏数" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)" size="small">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="registerTime" label="注册时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">
              详情
            </el-button>
            <el-button type="text" size="small" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button 
              v-if="scope.row.status !== 'banned'"
              type="text" 
              size="small"
              class="text-warning"
              @click="handleBan(scope.row)"
            >
              禁用
            </el-button>
            <el-button 
              v-else
              type="text" 
              size="small"
              class="text-success"
              @click="handleUnban(scope.row)"
            >
              解禁
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          :page-size="pagination.pageSize"
          :current-page="pagination.page"
          :page-sizes="[10, 20, 50, 100]"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
    
    <!-- 用户详情弹窗 -->
    <el-dialog
      title="用户详情"
      :visible.sync="dialogVisible"
      width="500px"
    >
      <div class="user-detail" v-if="currentUser">
        <div class="user-header">
          <el-avatar :size="80" :src="currentUser.avatar">
            {{ currentUser.nickname?.charAt(0) }}
          </el-avatar>
          <div class="user-info">
            <h3 class="user-name">{{ currentUser.nickname }}</h3>
            <p class="user-username">@{{ currentUser.username }}</p>
            <el-tag :type="getStatusType(currentUser.status)" size="small">
              {{ getStatusText(currentUser.status) }}
            </el-tag>
          </div>
        </div>
        
        <el-divider />
        
        <div class="detail-section">
          <div class="detail-row">
            <span class="detail-label">手机号：</span>
            <span class="detail-value">{{ currentUser.phone?.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') || '未绑定' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">邮箱：</span>
            <span class="detail-value">{{ currentUser.email || '未绑定' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">注册时间：</span>
            <span class="detail-value">{{ currentUser.registerTime }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">最后登录：</span>
            <span class="detail-value">{{ currentUser.lastLoginTime }}</span>
          </div>
        </div>
        
        <el-divider />
        
        <div class="stats-section">
          <div class="stat-item">
            <span class="stat-number">{{ currentUser.orderCount || 0 }}</span>
            <span class="stat-label">订单数</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">{{ currentUser.favoriteCount || 0 }}</span>
            <span class="stat-label">收藏数</span>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { adminApi } from '@/api'

export default {
  name: 'UserManagement',
  data() {
    return {
      // 加载状态
      loading: false,
      // 搜索条件
      searchKeyword: '',
      searchStatus: '',
      registerDateRange: [],
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      },
      // 用户列表
      userList: [],
      // 弹窗
      dialogVisible: false,
      currentUser: null
    }
  },
  created() {
    this.loadUsers()
  },
  methods: {
    // 获取状态类型
    getStatusType(status) {
      const typeMap = {
        active: 'success',
        inactive: 'info',
        banned: 'danger'
      }
      return typeMap[status] || 'info'
    },
    // 获取状态文本
    getStatusText(status) {
      const textMap = {
        active: '正常',
        inactive: '未激活',
        banned: '已禁用'
      }
      return textMap[status] || '未知'
    },
    // 加载用户列表
    async loadUsers() {
      this.loading = true
      
      try {
        const res = await adminApi.getUsers()
        this.userList = res.data || []
        this.pagination.total = res.data?.length || 0
      } catch (error) {
        console.error('加载用户列表失败:', error)
        this.$message.error('加载用户列表失败')
      } finally {
        this.loading = false
      }
    },
    // 搜索用户
    searchUsers() {
      this.pagination.page = 1
      this.loadUsers()
    },
    // 重置搜索
    resetSearch() {
      this.searchKeyword = ''
      this.searchStatus = ''
      this.registerDateRange = []
      this.pagination.page = 1
      this.loadUsers()
    },
    // 分页变化
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadUsers()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.loadUsers()
    },
    // 查看用户详情
    handleView(row) {
      this.currentUser = row
      this.dialogVisible = true
    },
    // 编辑用户
    handleEdit(row) {
      this.$message.info('编辑用户功能')
    },
    // 禁用用户
    handleBan(row) {
      this.$confirm('确定要禁用该用户吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已禁用该用户')
        this.loadUsers()
      }).catch(() => {})
    },
    // 解禁用户
    handleUnban(row) {
      this.$confirm('确定要解禁该用户吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已解禁该用户')
        this.loadUsers()
      }).catch(() => {})
    },
    // 导出用户
    handleExport() {
      this.$message.info('正在导出用户数据...')
    }
  }
}
</script>

<style scoped lang="scss">
.user-management-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 工具栏 */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  flex-wrap: wrap;
  gap: 16px;
  
  .toolbar-left,
  .toolbar-right {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
}

/* 统计卡片 */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  
  .stat-item {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    
    .stat-label {
      font-size: 13px;
      color: var(--text-light);
    }
    
    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: var(--text-primary);
      
      &.total {
        color: var(--primary-color);
      }
      
      &.today {
        color: #67c23a;
      }
      
      &.active {
        color: #409eff;
      }
      
      &.banned {
        color: var(--accent-color);
      }
    }
  }
}

/* 表格区域 */
.table-section {
  padding: 20px;
  display: flex;
  flex-direction: column;
  
  .pagination-wrapper {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}

/* 文本颜色 */
.text-light {
  color: var(--text-light);
}

.text-warning {
  color: #e6a23c !important;
}

.text-success {
  color: #67c23a !important;
}

/* 用户详情弹窗 */
.user-detail {
  .user-header {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  .user-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
    
    .user-name {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }
    
    .user-username {
      font-size: 14px;
      color: var(--text-secondary);
      margin: 0;
    }
  }
  
  .detail-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .detail-row {
    display: flex;
    
    .detail-label {
      width: 100px;
      font-size: 14px;
      color: var(--text-secondary);
      flex-shrink: 0;
    }
    
    .detail-value {
      font-size: 14px;
      color: var(--text-primary);
    }
  }
  
  .stats-section {
    display: flex;
    gap: 40px;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: center;
      
      .stat-number {
        font-size: 28px;
        font-weight: bold;
        color: var(--primary-color);
      }
      
      .stat-label {
        font-size: 13px;
        color: var(--text-secondary);
      }
    }
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .toolbar {
    flex-direction: column;
    align-items: stretch;
    
    .toolbar-left,
    .toolbar-right {
      justify-content: center;
    }
  }
}

@media screen and (max-width: 768px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
