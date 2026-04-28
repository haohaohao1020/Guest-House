<template>
  <div class="orders-page">
    <div class="page-header">
      <h2 class="page-title">我的订单</h2>
    </div>
    
    <!-- 订单状态标签 -->
    <div class="order-tabs card">
      <div 
        v-for="tab in tabList" 
        :key="tab.value"
        class="tab-item"
        :class="{ active: activeTab === tab.value }"
        @click="switchTab(tab.value)"
      >
        <span class="tab-name">{{ tab.label }}</span>
        <span v-if="tab.count > 0" class="tab-count">{{ tab.count }}</span>
      </div>
    </div>
    
    <!-- 订单列表 -->
    <div class="order-list" v-loading="loading">
      <template v-if="orderList.length > 0">
        <div 
          v-for="order in orderList" 
          :key="order.id"
          class="order-item card"
        >
          <!-- 订单头部 -->
          <div class="order-header">
            <div class="order-info">
              <span class="order-label">订单编号</span>
              <span class="order-value">{{ order.id }}</span>
              <span class="order-time">{{ order.createTime }}</span>
            </div>
            <div class="order-status">
              <el-tag :type="getStatusType(order.status)">
                {{ order.statusText }}
              </el-tag>
            </div>
          </div>
          
          <!-- 订单内容 -->
          <div class="order-content" @click="viewOrderDetail(order)">
            <div class="homestay-info">
              <div class="homestay-image">
                <img :src="order.homestayImage" :alt="order.homestayName" />
              </div>
              <div class="homestay-detail">
                <h3 class="homestay-name">{{ order.homestayName }}</h3>
                <div class="room-info">
                  <span class="room-type">{{ order.roomType }}</span>
                  <span class="date-range">
                    {{ order.checkInDate }} 至 {{ order.checkOutDate }}
                  </span>
                  <span class="nights">共{{ order.nights }}晚</span>
                </div>
                <div class="guest-info">
                  <span>入住人：{{ order.guestName }}</span>
                  <span>联系电话：{{ order.guestPhone }}</span>
                </div>
              </div>
            </div>
            <div class="price-info">
              <div class="price-row">
                <span class="price-label">订单金额</span>
                <span class="price-value">¥{{ order.finalAmount }}</span>
              </div>
              <div v-if="order.discount > 0" class="price-row discount">
                <span class="price-label">优惠金额</span>
                <span class="price-value">-¥{{ order.discount }}</span>
              </div>
              <div class="price-row total">
                <span class="price-label">实付金额</span>
                <span class="price-value">¥{{ order.finalAmount }}</span>
              </div>
            </div>
          </div>
          
          <!-- 订单操作 -->
          <div class="order-actions">
            <!-- 待付款状态 -->
            <template v-if="order.status === 'pending'">
              <el-button type="primary" size="small" @click="payOrder(order)">
                立即付款
              </el-button>
              <el-button size="small" @click="cancelOrder(order)">
                取消订单
              </el-button>
              <div class="pay-tip">
                请在 <span class="highlight">30分钟</span> 内完成支付
              </div>
            </template>
            
            <!-- 待入住状态 -->
            <template v-if="order.status === 'paid'">
              <el-button type="primary" size="small" @click="viewOrderDetail(order)">
                查看订单
              </el-button>
              <el-button size="small" @click="contactHost">
                联系房东
              </el-button>
              <el-button size="small" @click="cancelOrder(order)">
                申请取消
              </el-button>
            </template>
            
            <!-- 已入住状态 -->
            <template v-if="order.status === 'checkin'">
              <el-button type="primary" size="small" @click="viewOrderDetail(order)">
                查看订单
              </el-button>
              <el-button size="small" @click="contactHost">
                联系房东
              </el-button>
            </template>
            
            <!-- 已完成状态 -->
            <template v-if="order.status === 'completed'">
              <el-button type="primary" size="small" @click="viewOrderDetail(order)">
                查看订单
              </el-button>
              <el-button v-if="!order.hasCommented" type="primary" size="small" plain @click="writeReview(order)">
                写评价
              </el-button>
              <el-button size="small" @click="bookAgain(order)">
                再次预订
              </el-button>
            </template>
            
            <!-- 已取消状态 -->
            <template v-if="order.status === 'cancelled'">
              <el-button type="primary" size="small" @click="bookAgain(order)">
                再次预订
              </el-button>
              <el-button size="small" @click="deleteOrder(order)">
                删除订单
              </el-button>
            </template>
          </div>
        </div>
      </template>
      
      <!-- 空状态 -->
      <div v-else class="empty-state">
        <el-empty :description="getEmptyDescription()">
          <el-button type="primary" @click="goToHomestays">
            去预订
          </el-button>
        </el-empty>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination-section" v-if="pagination.total > 0">
      <el-pagination
        background
        layout="total, prev, pager, next, jumper"
        :total="pagination.total"
        :page-size="pagination.pageSize"
        :current-page="pagination.page"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script>
import { orderApi } from '@/api'

export default {
  name: 'Orders',
  data() {
    return {
      // 加载状态
      loading: false,
      // 当前激活的标签
      activeTab: '',
      // 标签列表
      tabList: [
        { label: '全部订单', value: '', count: 0 },
        { label: '待付款', value: 'pending', count: 0 },
        { label: '待入住', value: 'paid', count: 0 },
        { label: '已入住', value: 'checkin', count: 0 },
        { label: '已完成', value: 'completed', count: 0 },
        { label: '已取消', value: 'cancelled', count: 0 }
      ],
      // 订单列表
      orderList: [],
      // 分页
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  created() {
    // 从URL参数获取状态
    const status = this.$route.query.status
    if (status) {
      this.activeTab = status
    }
    
    this.loadOrders()
  },
  methods: {
    // 获取状态标签类型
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
    // 切换标签
    switchTab(tab) {
      this.activeTab = tab
      this.pagination.page = 1
      this.loadOrders()
    },
    // 加载订单列表
    async loadOrders() {
      this.loading = true
      
      try {
        const params = {
          page: this.pagination.page,
          pageSize: this.pagination.pageSize
        }
        
        if (this.activeTab) {
          params.status = this.activeTab
        }
        
        const res = await orderApi.getList(params)
        this.orderList = res.data.list
        this.pagination.total = res.data.total
      } catch (error) {
        console.error('加载订单列表失败:', error)
        this.$message.error('加载订单列表失败')
      } finally {
        this.loading = false
      }
    },
    // 分页变化
    handlePageChange(page) {
      this.pagination.page = page
      this.loadOrders()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    // 查看订单详情
    viewOrderDetail(order) {
      this.$message.info('查看订单详情')
    },
    // 支付订单
    payOrder(order) {
      this.$confirm('确认支付该订单吗？', '提示', {
        confirmButtonText: '确认支付',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await orderApi.pay(order.id)
          this.$message.success('支付成功！')
          this.loadOrders()
        } catch (error) {
          this.$message.error('支付失败，请稍后重试')
        }
      }).catch(() => {})
    },
    // 取消订单
    cancelOrder(order) {
      this.$confirm('确定要取消该订单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await orderApi.cancel(order.id)
          this.$message.success('订单已取消')
          this.loadOrders()
        } catch (error) {
          this.$message.error('取消订单失败')
        }
      }).catch(() => {})
    },
    // 联系房东
    contactHost() {
      this.$message.info('正在联系房东...')
    },
    // 写评价
    writeReview(order) {
      this.$message.info('写评价功能')
    },
    // 再次预订
    bookAgain(order) {
      this.$router.push('/homestays')
    },
    // 删除订单
    deleteOrder(order) {
      this.$confirm('确定要删除该订单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('订单已删除')
        this.loadOrders()
      }).catch(() => {})
    },
    // 获取空状态描述
    getEmptyDescription() {
      const descriptions = {
        '': '您还没有任何订单',
        pending: '暂无待付款订单',
        paid: '暂无待入住订单',
        checkin: '暂无已入住订单',
        completed: '暂无已完成订单',
        cancelled: '暂无已取消订单'
      }
      return descriptions[this.activeTab] || '暂无订单'
    },
    // 跳转民宿列表
    goToHomestays() {
      this.$router.push('/homestays')
    }
  }
}
</script>

<style scoped lang="scss">
.orders-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 页面头部 */
.page-header {
  margin-bottom: 8px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

/* 订单标签 */
.order-tabs {
  display: flex;
  gap: 8px;
  padding: 16px 20px;
  overflow-x: auto;
  flex-wrap: wrap;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  font-size: 14px;
  color: var(--text-secondary);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  
  &:hover {
    background-color: var(--primary-light-color);
    color: var(--primary-color);
  }
  
  &.active {
    background-color: var(--primary-color);
    color: var(--text-white);
  }
}

.tab-count {
  background-color: rgba(255, 255, 255, 0.3);
  padding: 1px 6px;
  border-radius: 10px;
  font-size: 12px;
}

/* 订单列表 */
.order-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-item {
  overflow: hidden;
}

/* 订单头部 */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background-color: var(--bg-light);
  border-bottom: 1px solid var(--border-light-color);
}

.order-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  
  .order-label {
    font-size: 13px;
    color: var(--text-light);
  }
  
  .order-value {
    font-size: 13px;
    color: var(--text-primary);
    font-weight: 500;
  }
  
  .order-time {
    font-size: 12px;
    color: var(--text-light);
  }
}

/* 订单内容 */
.order-content {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: var(--bg-light);
  }
}

.homestay-info {
  display: flex;
  gap: 16px;
  flex: 1;
}

.homestay-image {
  width: 120px;
  height: 90px;
  border-radius: var(--border-radius);
  overflow: hidden;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.homestay-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.homestay-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  margin: 0;
  
  &:hover {
    color: var(--primary-color);
  }
}

.room-info,
.guest-info {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 13px;
  color: var(--text-secondary);
  
  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

/* 价格信息 */
.price-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: right;
  min-width: 120px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-secondary);
  
  &.discount {
    color: var(--primary-color);
  }
  
  &.total {
    font-size: 15px;
    font-weight: 500;
    color: var(--text-primary);
    
    .price-value {
      color: var(--accent-color);
    }
  }
}

.price-value {
  font-weight: 500;
}

/* 订单操作 */
.order-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background-color: var(--bg-light);
  border-top: 1px solid var(--border-light-color);
  flex-wrap: wrap;
}

.pay-tip {
  font-size: 12px;
  color: var(--text-light);
  margin-left: 8px;
  
  .highlight {
    color: var(--accent-color);
    font-weight: 500;
  }
}

/* 空状态 */
.empty-state {
  padding: 60px 0;
  text-align: center;
}

/* 分页 */
.pagination-section {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 768px) {
  .order-tabs {
    padding: 12px 16px;
  }
  
  .tab-item {
    padding: 6px 14px;
    font-size: 13px;
  }
  
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 16px;
  }
  
  .order-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .order-content {
    flex-direction: column;
    gap: 16px;
    padding: 16px;
  }
  
  .homestay-info {
    flex-direction: column;
  }
  
  .homestay-image {
    width: 100%;
    height: 160px;
  }
  
  .price-info {
    flex-direction: row;
    justify-content: space-between;
    min-width: auto;
    padding-top: 12px;
    border-top: 1px solid var(--border-light-color);
  }
  
  .order-actions {
    flex-direction: column;
    align-items: stretch;
    padding: 12px 16px;
    
    .el-button {
      width: 100%;
    }
    
    .pay-tip {
      margin-left: 0;
      text-align: center;
    }
  }
}
</style>
