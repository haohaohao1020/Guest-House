<template>
  <div class="dashboard-page">
    <!-- 数据概览卡片 -->
    <div class="overview-section">
      <div class="overview-grid">
        <div class="overview-card card" v-for="(item, index) in overviewCards" :key="index">
          <div class="card-content">
            <div class="card-icon" :style="{ backgroundColor: item.bgColor }">
              <span>{{ item.icon }}</span>
            </div>
            <div class="card-info">
              <span class="card-label">{{ item.label }}</span>
              <span class="card-value">{{ item.value }}</span>
              <span 
                class="card-trend" 
                :class="{ up: item.trend > 0, down: item.trend < 0 }"
              >
                {{ item.trend > 0 ? '↑' : '↓' }} {{ Math.abs(item.trend) }}% 较昨日
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 图表区域 -->
    <div class="charts-section">
      <div class="chart-row">
        <!-- 订单趋势图 -->
        <div class="chart-card card">
          <div class="chart-header">
            <h3 class="chart-title">订单与收入趋势</h3>
            <el-radio-group v-model="chartPeriod" size="small">
              <el-radio-button label="week">本周</el-radio-button>
              <el-radio-button label="month">本月</el-radio-button>
              <el-radio-button label="year">本年</el-radio-button>
            </el-radio-group>
          </div>
          <div class="chart-body">
            <div ref="trendChart" class="chart-container"></div>
          </div>
        </div>
        
        <!-- 城市分布 -->
        <div class="chart-card card">
          <div class="chart-header">
            <h3 class="chart-title">热门城市分布</h3>
          </div>
          <div class="chart-body">
            <div ref="cityChart" class="chart-container"></div>
          </div>
        </div>
      </div>
      
      <div class="chart-row">
        <!-- 房型分布 -->
        <div class="chart-card card">
          <div class="chart-header">
            <h3 class="chart-title">房型订单分布</h3>
          </div>
          <div class="chart-body">
            <div ref="roomTypeChart" class="chart-container"></div>
          </div>
        </div>
        
        <!-- 最近订单 -->
        <div class="chart-card card">
          <div class="chart-header">
            <h3 class="chart-title">最近订单</h3>
            <el-button type="text" @click="goToOrders">查看全部</el-button>
          </div>
          <div class="chart-body">
            <el-table :data="recentOrders" style="width: 100%">
              <el-table-column prop="id" label="订单编号" width="140">
                <template slot-scope="scope">
                  <span class="order-id">{{ scope.row.id }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="homestayName" label="民宿名称" min-width="150" show-overflow-tooltip />
              <el-table-column prop="guestName" label="入住人" width="80" />
              <el-table-column prop="finalAmount" label="金额" width="80">
                <template slot-scope="scope">
                  <span class="price">¥{{ scope.row.finalAmount }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="statusText" label="状态" width="80">
                <template slot-scope="scope">
                  <el-tag :type="getStatusType(scope.row.status)" size="small">
                    {{ scope.row.statusText }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 热门民宿排行 -->
    <div class="ranking-section card">
      <div class="chart-header">
        <h3 class="chart-title">热门民宿排行</h3>
        <el-button type="text" @click="goToHomestays">查看全部</el-button>
      </div>
      <div class="ranking-body">
        <el-table :data="hotHomestays" style="width: 100%">
          <el-table-column prop="rank" label="排名" width="80" align="center">
            <template slot-scope="scope">
              <span 
                class="rank-number"
                :class="{ 'top-three': scope.$index < 3 }"
              >
                {{ scope.$index < 3 ? ['🥇', '🥈', '🥉'][scope.$index] : scope.$index + 1 }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="民宿名称" min-width="200">
            <template slot-scope="scope">
              <div class="homestay-info">
                <img :src="scope.row.images?.[0]" class="homestay-thumb" />
                <span>{{ scope.row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="价格" width="100">
            <template slot-scope="scope">
              <span class="price">¥{{ scope.row.price }}/晚</span>
            </template>
          </el-table-column>
          <el-table-column prop="rating" label="评分" width="100">
            <template slot-scope="scope">
              <div class="rating-info">
                <el-rate v-model="scope.row.rating" disabled :max="5" size="small" />
                <span>{{ scope.row.rating }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="orders" label="订单数" width="100" align="center">
            <template slot-scope="scope">
              <span class="order-count">{{ scope.row.orders }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { adminApi } from '@/api'

export default {
  name: 'Dashboard',
  data() {
    return {
      // 图表周期
      chartPeriod: 'month',
      // 概览卡片数据
      overviewCards: [
        {
          icon: '📊',
          label: '总订单数',
          value: '12,586',
          trend: 12.5,
          bgColor: '#e8f5ef'
        },
        {
          icon: '💰',
          label: '总收入',
          value: '¥12.6M',
          trend: 8.3,
          bgColor: '#fff3e0'
        },
        {
          icon: '👥',
          label: '总用户数',
          value: '8,956',
          trend: 15.2,
          bgColor: '#e3f2fd'
        },
        {
          icon: '⭐',
          label: '平均评分',
          value: '4.85',
          trend: 2.1,
          bgColor: '#fce4ec'
        }
      ],
      // 最近订单
      recentOrders: [],
      // 热门民宿
      hotHomestays: []
    }
  },
  mounted() {
    this.loadData()
    this.initCharts()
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
    // 加载数据
    async loadData() {
      try {
        const res = await adminApi.getStatistics()
        this.recentOrders = res.data.recentOrders || []
        this.hotHomestays = res.data.hotHomestays || []
      } catch (error) {
        console.error('加载统计数据失败:', error)
      }
    },
    // 初始化图表
    initCharts() {
      this.$nextTick(() => {
        this.initTrendChart()
        this.initCityChart()
        this.initRoomTypeChart()
      })
    },
    // 初始化订单趋势图
    initTrendChart() {
      const chart = this.$echarts.init(this.$refs.trendChart)
      if (!chart) return
      
      const option = {
        tooltip: {
        trigger: 'axis'
      },
        legend: {
        data: ['订单数', '收入']
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
      },
      yAxis: [
        {
          type: 'value',
          name: '订单数',
          position: 'left'
        },
        {
          type: 'value',
          name: '收入(万)',
          position: 'right'
        }
      ],
      series: [
        {
          name: '订单数',
          type: 'bar',
          data: [120, 132, 101, 134, 90, 230, 210, 250, 234, 190, 230, 210],
          itemStyle: {
            color: '#7ac6a2'
          }
        },
        {
          name: '收入',
          type: 'line',
          yAxisIndex: 1,
          data: [12, 15, 10, 18, 12, 28, 25, 30, 28, 22, 28, 26],
          itemStyle: {
            color: '#ff6b6b'
          },
          smooth: true
        }
      ]
    }
      
      chart.setOption(option)
      
      // 响应式
      window.addEventListener('resize', () => chart.resize())
    },
    // 初始化城市分布图
    initCityChart() {
      const chart = this.$echarts.init(this.$refs.cityChart)
      if (!chart) return
      
      const option = {
        tooltip: {
        trigger: 'item'
      },
        legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          name: '城市分布',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            { value: 1048, name: '北京', itemStyle: { color: '#7ac6a2' } },
            { value: 735, name: '上海', itemStyle: { color: '#ff6b6b' } },
            { value: 580, name: '杭州', itemStyle: { color: '#ffd166' } },
            { value: 484, name: '成都', itemStyle: { color: '#6b9fff' } },
            { value: 300, name: '其他', itemStyle: { color: '#9c88ff' } }
          ]
        }
      ]
    }
      
      chart.setOption(option)
      
      window.addEventListener('resize', () => chart.resize())
    },
    // 初始化房型分布图
    initRoomTypeChart() {
      const chart = this.$echarts.init(this.$refs.roomTypeChart)
      if (!chart) return
      
      const option = {
        tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: ['标准间', '大床房', '家庭房', '套房', '豪华套房'],
        axisLabel: {
          interval: 0
        }
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '订单数',
          type: 'bar',
          data: [1200, 2800, 1500, 800, 300],
          itemStyle: {
            color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#7ac6a2' },
              { offset: 1, color: '#68b38f' }
            ])
          },
          barWidth: '50%'
        }
      ]
    }
      
      chart.setOption(option)
      
      window.addEventListener('resize', () => chart.resize())
    },
    // 跳转到订单管理
    goToOrders() {
      this.$router.push('/admin/orders')
    },
    // 跳转到房源管理
    goToHomestays() {
      this.$router.push('/admin/homestays')
    }
  }
}
</script>

<style scoped lang="scss">
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 概览卡片 */
.overview-section {
  .overview-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
  
  .overview-card {
    padding: 24px;
    
    .card-content {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    
    .card-icon {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      
      span {
        font-size: 28px;
      }
    }
    
    .card-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .card-label {
      font-size: 13px;
      color: var(--text-light);
    }
    
    .card-value {
      font-size: 24px;
      font-weight: bold;
      color: var(--text-primary);
    }
    
    .card-trend {
      font-size: 12px;
      
      &.up {
        color: #7ac6a2;
      }
      
      &.down {
        color: #ff6b6b;
      }
    }
  }
}

/* 图表区域 */
.charts-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  
  .chart-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .chart-card {
    display: flex;
    flex-direction: column;
  }
  
  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border-light-color);
  }
  
  .chart-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
  }
  
  .chart-body {
    flex: 1;
  }
  
  .chart-container {
    width: 100%;
    height: 300px;
  }
}

/* 排行区域 */
.ranking-section {
  display: flex;
  flex-direction: column;
  
  .ranking-body {
    flex: 1;
  }
}

/* 表格样式 */
.order-id {
  font-family: monospace;
  color: var(--primary-color);
}

.price {
  font-weight: 500;
  color: var(--accent-color);
}

.homestay-info {
  display: flex;
  align-items: center;
  gap: 10px;
  
  .homestay-thumb {
    width: 48px;
    height: 36px;
    object-fit: cover;
    border-radius: 4px;
  }
}

.rating-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rank-number {
  font-weight: bold;
  color: var(--text-secondary);
  
  &.top-three {
    font-size: 18px;
  }
}

.order-count {
  font-weight: 500;
  color: var(--primary-color);
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .overview-section {
    .overview-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  
  .charts-section {
    .chart-row {
      grid-template-columns: 1fr;
    }
  }
}

@media screen and (max-width: 768px) {
  .overview-section {
    .overview-grid {
      grid-template-columns: 1fr;
    }
    
    .overview-card {
      .card-content {
        flex-direction: column;
        text-align: center;
      }
    }
  }
  
  .charts-section {
    .chart-container {
      height: 250px;
    }
  }
}
</style>
