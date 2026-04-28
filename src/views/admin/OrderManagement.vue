<template>
  <div class="order-management-page">
    <!-- 工具栏 -->
    <div class="toolbar card">
      <div class="toolbar-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索订单编号、民宿名称、入住人"
          style="width: 280px"
          clearable
          @keyup.enter="searchOrders"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
        <el-select v-model="searchStatus" placeholder="订单状态" clearable style="width: 140px">
          <el-option label="全部状态" value="" />
          <el-option label="待付款" value="pending" />
          <el-option label="待入住" value="paid" />
          <el-option label="已入住" value="checkin" />
          <el-option label="已完成" value="completed" />
          <el-option label="已取消" value="cancelled" />
        </el-select>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          style="width: 240px"
        />
        <el-button type="primary" @click="searchOrders">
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
          导出订单
        </el-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-item card">
        <span class="stat-label">今日订单</span>
        <span class="stat-value today">128</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">待付款</span>
        <span class="stat-value pending">35</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">待入住</span>
        <span class="stat-value paid">89</span>
      </div>
      <div class="stat-item card">
        <span class="stat-label">今日收入</span>
        <span class="stat-value revenue">¥45,680</span>
      </div>
    </div>
    
    <!-- 订单列表 -->
    <div class="table-section card" v-loading="loading">
      <el-table :data="orderList" style="width: 100%" stripe>
        <el-table-column type="selection" width="50" />
        <el-table-column prop="id" label="订单编号" width="140">
          <template slot-scope="scope">
            <span class="order-id">{{ scope.row.id }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="homestayName" label="民宿名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="roomType" label="房型" width="100" />
        <el-table-column prop="guestName" label="入住人" width="80" />
        <el-table-column prop="checkInDate" label="入住日期" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.checkInDate }} 至 {{ scope.row.checkOutDate }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="finalAmount" label="金额" width="100">
          <template slot-scope="scope">
            <span class="price">¥{{ scope.row.finalAmount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)" size="small">
              {{ scope.row.statusText }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleView(scope.row)">
              详情
            </el-button>
            <el-button 
              v-if="scope.row.status === 'pending'"
              type="text" 
              size="small"
              class="text-primary"
              @click="handleRemind(scope.row)"
            >
              催付
            </el-button>
            <el-button 
              v-if="scope.row.status === 'paid'"
              type="text" 
              size="small"
              class="text-success"
              @click="handleCheckIn(scope.row)"
            >
              确认入住
            </el-button>
            <el-button 
              v-if="scope.row.status === 'checkin'"
              type="text" 
              size="small"
              class="text-warning"
              @click="handleCheckOut(scope.row)"
            >
              确认退房
            </el-button>
            <el-button 
              type="text" 
              size="small"
              class="text-danger"
              @click="handleCancel(scope.row)"
              v-if="['pending', 'paid'].includes(scope.row.status)"
            >
              取消订单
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
    
    <!-- 订单详情弹窗 -->
    <el-dialog
      title="订单详情"
      :visible.sync="dialogVisible"
      width="600px"
    >
      <div class="order-detail" v-if="currentOrder">
        <div class="detail-section">
          <h4 class="section-title">订单信息</h4>
          <div class="detail-row">
            <span class="detail-label">订单编号：</span>
            <span class="detail-value">{{ currentOrder.id }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">订单状态：</span>
            <el-tag :type="getStatusType(currentOrder.status)" size="small">
              {{ currentOrder.statusText }}
            </el-tag>
          </div>
          <div class="detail-row">
            <span class="detail-label">下单时间：</span>
            <span class="detail-value">{{ currentOrder.createTime }}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4 class="section-title">民宿信息</h4>
          <div class="detail-row">
            <span class="detail-label">民宿名称：</span>
            <span class="detail-value">{{ currentOrder.homestayName }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">房型：</span>
            <span class="detail-value">{{ currentOrder.roomType }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">入住日期：</span>
            <span class="detail-value">{{ currentOrder.checkInDate }} 至 {{ currentOrder.checkOutDate }} ({{ currentOrder.nights }}晚)</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4 class="section-title">入住人信息</h4>
          <div class="detail-row">
            <span class="detail-label">姓名：</span>
            <span class="detail-value">{{ currentOrder.guestName }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">联系电话：</span>
            <span class="detail-value">{{ currentOrder.guestPhone }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">身份证号：</span>
            <span class="detail-value">{{ currentOrder.guestIdCard }}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4 class="section-title">费用明细</h4>
          <div class="detail-row">
            <span class="detail-label">房费：</span>
            <span class="detail-value">¥{{ currentOrder.totalAmount }}</span>
          </div>
          <div class="detail-row" v-if="currentOrder.discount > 0">
            <span class="detail-label">优惠：</span>
            <span class="detail-value discount">-¥{{ currentOrder.discount }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">实付金额：</span>
            <span class="detail-value total">¥{{ currentOrder.finalAmount }}</span>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { adminApi } from '@/api'

export default {
  name: 'OrderManagement',
  data() {
    return {
      // 加载状态
      loading: false,
      // 搜索条件
      searchKeyword: '',
      searchStatus: '',
      dateRange: [],
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      },
      // 订单列表
      orderList: [],
      // 弹窗
      dialogVisible: false,
      currentOrder: null
    }
  },
  created() {
    this.loadOrders()
  },
  methods: {
    // 获取状态类型
    getStatusType(status) {
      const typeMap = {
        pending: 'warning',
        paid: 'primary',
        checkin: 'success',
        completed: 'info',
        cancelled: 'info'
      }
      return typeMap[status] || 'info'
    },
    // 加载订单列表
    async loadOrders() {
      this.loading = true
      
      try {
        const params = {
          page: this.pagination.page,
          pageSize: this.pagination.pageSize
        }
        
        if (this.searchKeyword) {
          params.keyword = this.searchKeyword
        }
        if (this.searchStatus) {
          params.status = this.searchStatus
        }
        
        const res = await adminApi.getOrders(params)
        this.orderList = res.data.list || []
        this.pagination.total = res.data.total || 0
      } catch (error) {
        console.error('加载订单列表失败:', error)
        this.$message.error('加载订单列表失败')
      } finally {
        this.loading = false
      }
    },
    // 搜索订单
    searchOrders() {
      this.pagination.page = 1
      this.loadOrders()
    },
    // 重置搜索
    resetSearch() {
      this.searchKeyword = ''
      this.searchStatus = ''
      this.dateRange = []
      this.pagination.page = 1
      this.loadOrders()
    },
    // 分页变化
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadOrders()
    },
    handleCurrentChange(val) {
      this.pagination.page = val
      this.loadOrders()
    },
    // 查看订单详情
    handleView(row) {
      this.currentOrder = row
      this.dialogVisible = true
    },
    // 催付
    handleRemind(row) {
      this.$message.success('已发送催付提醒')
    },
    // 确认入住
    handleCheckIn(row) {
      this.$confirm('确认该订单已入住吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已确认入住')
        this.loadOrders()
      }).catch(() => {})
    },
    // 确认退房
    handleCheckOut(row) {
      this.$confirm('确认该订单已退房吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('已确认退房')
        this.loadOrders()
      }).catch(() => {})
    },
    // 取消订单
    handleCancel(row) {
      this.$confirm('确定要取消该订单吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$message.success('订单已取消')
        this.loadOrders()
      }).catch(() => {})
    },
    // 导出订单
    handleExport() {
      this.$message.info('正在导出订单数据...')
    }
  }
}
</script>

<style scoped lang="scss">
.order-management-page {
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
      
      &.today {
        color: var(--primary-color);
      }
      
      &.pending {
        color: var(--secondary-color);
      }
      
      &.paid {
        color: '#409eff';
      }
      
      &.revenue {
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

/* 订单编号 */
.order-id {
  font-family: monospace;
  color: var(--primary-color);
}

/* 价格 */
.price {
  font-weight: 500;
  color: var(--accent-color);
}

/* 文本颜色 */
.text-primary {
  color: var(--primary-color) !important;
}

.text-success {
  color: #67c23a !important;
}

.text-warning {
  color: #e6a23c !important;
}

.text-danger {
  color: var(--accent-color) !important;
}

/* 订单详情弹窗 */
.order-detail {
  display: flex;
  flex-direction: column;
  gap: 24px;
  
  .detail-section {
    padding: 16px;
    background-color: var(--bg-light);
    border-radius: var(--border-radius);
    
    .section-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0 0 16px 0;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border-light-color);
    }
  }
  
  .detail-row {
    display: flex;
    margin-bottom: 12px;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .detail-label {
      width: 100px;
      font-size: 14px;
      color: var(--text-secondary);
      flex-shrink: 0;
    }
    
    .detail-value {
      font-size: 14px;
      color: var(--text-primary);
      
      &.discount {
        color: var(--primary-color);
      }
      
      &.total {
        font-weight: bold;
        color: var(--accent-color);
        font-size: 16px;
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
