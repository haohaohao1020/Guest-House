<template>
  <div class="homestay-list-page page-container">
    <div class="container">
      <!-- 面包屑导航 -->
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>民宿列表</el-breadcrumb-item>
          <el-breadcrumb-item v-if="searchForm.city">{{ searchForm.city }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      
      <!-- 搜索和筛选区域 -->
      <div class="filter-section card">
        <div class="filter-header">
          <h3 class="filter-title">筛选条件</h3>
          <el-button type="text" @click="resetFilters">重置筛选</el-button>
        </div>
        
        <div class="filter-content">
          <!-- 目的地 -->
          <div class="filter-item">
            <span class="filter-label">目的地</span>
            <div class="filter-options">
              <el-select 
                v-model="searchForm.city" 
                placeholder="请选择城市"
                clearable
                style="width: 200px"
                @change="handleFilterChange"
              >
                <el-option label="全部城市" value="" />
                <el-option label="北京" value="北京" />
                <el-option label="上海" value="上海" />
                <el-option label="杭州" value="杭州" />
                <el-option label="成都" value="成都" />
                <el-option label="厦门" value="厦门" />
                <el-option label="丽江" value="丽江" />
                <el-option label="三亚" value="三亚" />
                <el-option label="西安" value="西安" />
              </el-select>
            </div>
          </div>
          
          <!-- 入住日期 -->
          <div class="filter-item">
            <span class="filter-label">入住日期</span>
            <div class="filter-options">
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="入住日期"
                end-placeholder="退房日期"
                :format="'yyyy-MM-dd'"
                :value-format="'yyyy-MM-dd'"
                :picker-options="pickerOptions"
                style="width: 350px"
              />
            </div>
          </div>
          
          <!-- 价格区间 -->
          <div class="filter-item">
            <span class="filter-label">价格区间</span>
            <div class="filter-options">
              <el-radio-group v-model="priceRange" @change="handlePriceChange">
                <el-radio-button label="">全部</el-radio-button>
                <el-radio-button label="0-300">¥300以下</el-radio-button>
                <el-radio-button label="300-500">¥300-500</el-radio-button>
                <el-radio-button label="500-800">¥500-800</el-radio-button>
                <el-radio-button label="800-10000">¥800以上</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          
          <!-- 房型 -->
          <div class="filter-item">
            <span class="filter-label">房型</span>
            <div class="filter-options">
              <el-radio-group v-model="searchForm.roomType" @change="handleFilterChange">
                <el-radio-button label="">全部房型</el-radio-button>
                <el-radio-button label="标准间">标准间</el-radio-button>
                <el-radio-button label="大床房">大床房</el-radio-button>
                <el-radio-button label="家庭房">家庭房</el-radio-button>
                <el-radio-button label="套房">套房</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          
          <!-- 评分筛选 -->
          <div class="filter-item">
            <span class="filter-label">最低评分</span>
            <div class="filter-options">
              <el-rate 
                v-model="searchForm.minRating" 
                :max="5" 
                :show-text="true"
                :texts="['不限', '3分+', '3.5分+', '4分+', '4.5分+']"
                @change="handleFilterChange"
              />
            </div>
          </div>
        </div>
      </div>
      
      <!-- 排序和列表 -->
      <div class="list-section">
        <!-- 排序栏 -->
        <div class="sort-bar card">
          <div class="sort-left">
            <span class="sort-label">排序方式：</span>
            <el-radio-group v-model="searchForm.sortBy" @change="handleSortChange">
              <el-radio-button label="default">综合排序</el-radio-button>
              <el-radio-button label="price-asc">价格从低到高</el-radio-button>
              <el-radio-button label="price-desc">价格从高到低</el-radio-button>
              <el-radio-button label="rating">评分最高</el-radio-button>
              <el-radio-button label="reviews">评价最多</el-radio-button>
            </el-radio-group>
          </div>
          <div class="sort-right">
            <span class="result-count">
              共 <span class="count-highlight">{{ pagination.total }}</span> 套民宿
            </span>
          </div>
        </div>
        
        <!-- 民宿列表 -->
        <div class="homestay-list" v-loading="loading">
          <template v-if="homestayList.length > 0">
            <div 
              v-for="homestay in homestayList" 
              :key="homestay.id"
              class="list-item card"
              @click="goDetail(homestay.id)"
            >
              <div class="item-image">
                <img :src="homestay.images[0]" :alt="homestay.name" />
                <div class="item-tags">
                  <span v-if="homestay.isHot" class="tag hot-tag">热门</span>
                  <span v-if="homestay.hostType === '超赞房东'" class="tag host-tag">超赞房东</span>
                </div>
                <button 
                  class="favorite-btn" 
                  @click.stop="toggleFavorite(homestay.id)"
                >
                  <span>🤍</span>
                </button>
              </div>
              <div class="item-content">
                <div class="item-header">
                  <h3 class="item-title">{{ homestay.name }}</h3>
                  <div class="item-rating">
                    <el-rate 
                      v-model="homestay.rating" 
                      disabled 
                      :max="5"
                      :show-text="false"
                    />
                    <span class="rating-value">{{ homestay.rating }}分</span>
                    <span class="review-count">({{ homestay.reviews }}条评价)</span>
                  </div>
                </div>
                <div class="item-location">
                  <span>📍</span>
                  <span class="location-text">{{ homestay.location }}</span>
                </div>
                <div class="item-features">
                  <span 
                    v-for="(feature, index) in homestay.features.slice(0, 5)" 
                    :key="index"
                    class="feature-tag"
                  >
                    {{ feature }}
                  </span>
                </div>
                <div class="item-info">
                  <span class="info-item">
                    <span>🛏️</span>
                    {{ homestay.roomType }}
                  </span>
                  <span class="info-item">
                    <span>🪵</span>
                    {{ homestay.bedCount }}床
                  </span>
                  <span class="info-item">
                    <span>👥</span>
                    可住{{ homestay.maxGuests }}人
                  </span>
                  <span v-if="homestay.hasBreakfast" class="info-item">
                    <span>🍳</span>
                    含早餐
                  </span>
                </div>
              </div>
              <div class="item-price-section">
                <div class="price-container">
                  <span class="current-price">
                    ¥{{ homestay.price }}
                    <small>/晚</small>
                  </span>
                  <span v-if="homestay.originalPrice > homestay.price" class="original-price">
                    ¥{{ homestay.originalPrice }}
                  </span>
                </div>
                <el-button 
                  type="primary" 
                  size="medium"
                  class="book-btn"
                  @click.stop="goDetail(homestay.id)"
                >
                  立即预订
                </el-button>
              </div>
            </div>
          </template>
          
          <!-- 空状态 -->
          <div v-else class="empty-state">
            <el-empty description="暂无符合条件的民宿">
              <el-button type="primary" @click="resetFilters">重新筛选</el-button>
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
    </div>
  </div>
</template>

<script>
import { homestayApi } from '@/api'

export default {
  name: 'HomestayList',
  data() {
    const today = new Date()
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    
    return {
      // 加载状态
      loading: false,
      // 搜索表单
      searchForm: {
        city: '',
        minPrice: 0,
        maxPrice: 10000,
        roomType: '',
        minRating: 0,
        sortBy: 'default',
        checkInDate: today.toISOString().split('T')[0],
        checkOutDate: tomorrow.toISOString().split('T')[0]
      },
      // 日期范围选择
      dateRange: [
        today.toISOString().split('T')[0],
        tomorrow.toISOString().split('T')[0]
      ],
      // 价格区间
      priceRange: '',
      // 民宿列表
      homestayList: [],
      // 分页信息
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  computed: {
    // 日期选择限制
    pickerOptions() {
      return {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      }
    }
  },
  watch: {
    // 监听日期范围变化
    dateRange(newVal) {
      if (newVal && newVal.length === 2) {
        this.searchForm.checkInDate = newVal[0]
        this.searchForm.checkOutDate = newVal[1]
      }
    }
  },
  created() {
    // 从URL参数获取初始搜索条件
    this.initFromQueryParams()
  },
  mounted() {
    this.fetchHomestays()
  },
  methods: {
    // 从URL参数初始化搜索条件
    initFromQueryParams() {
      const { query } = this.$route
      
      if (query.city) {
        this.searchForm.city = query.city
      }
      if (query.checkInDate) {
        this.searchForm.checkInDate = query.checkInDate
      }
      if (query.checkOutDate) {
        this.searchForm.checkOutDate = query.checkOutDate
      }
      
      if (this.searchForm.checkInDate && this.searchForm.checkOutDate) {
        this.dateRange = [this.searchForm.checkInDate, this.searchForm.checkOutDate]
      }
    },
    // 获取民宿列表
    async fetchHomestays() {
      this.loading = true
      
      try {
        const params = {
          city: this.searchForm.city || undefined,
          minPrice: this.searchForm.minPrice || undefined,
          maxPrice: this.searchForm.maxPrice !== 10000 ? this.searchForm.maxPrice : undefined,
          roomType: this.searchForm.roomType || undefined,
          minRating: this.searchForm.minRating > 0 ? this.searchForm.minRating : undefined,
          sortBy: this.searchForm.sortBy !== 'default' ? this.searchForm.sortBy : undefined,
          page: this.pagination.page,
          pageSize: this.pagination.pageSize
        }
        
        const res = await homestayApi.getList(params)
        this.homestayList = res.data.list
        this.pagination.total = res.data.total
      } catch (error) {
        console.error('获取民宿列表失败:', error)
        this.$message.error('获取民宿列表失败')
      } finally {
        this.loading = false
      }
    },
    // 处理筛选条件变化
    handleFilterChange() {
      this.pagination.page = 1
      this.fetchHomestays()
    },
    // 处理价格区间变化
    handlePriceChange(val) {
      if (val) {
        const [min, max] = val.split('-').map(Number)
        this.searchForm.minPrice = min
        this.searchForm.maxPrice = max
      } else {
        this.searchForm.minPrice = 0
        this.searchForm.maxPrice = 10000
      }
      this.pagination.page = 1
      this.fetchHomestays()
    },
    // 处理排序变化
    handleSortChange() {
      this.pagination.page = 1
      this.fetchHomestays()
    },
    // 处理分页变化
    handlePageChange(page) {
      this.pagination.page = page
      this.fetchHomestays()
      // 滚动到顶部
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    // 重置筛选
    resetFilters() {
      const today = new Date()
      const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
      
      this.searchForm = {
        city: '',
        minPrice: 0,
        maxPrice: 10000,
        roomType: '',
        minRating: 0,
        sortBy: 'default',
        checkInDate: today.toISOString().split('T')[0],
        checkOutDate: tomorrow.toISOString().split('T')[0]
      }
      this.dateRange = [
        today.toISOString().split('T')[0],
        tomorrow.toISOString().split('T')[0]
      ]
      this.priceRange = ''
      this.pagination.page = 1
      
      this.fetchHomestays()
    },
    // 跳转到详情页
    goDetail(id) {
      this.$router.push(`/homestays/${id}`)
    },
    // 切换收藏
    toggleFavorite(id) {
      const token = localStorage.getItem('token')
      if (!token) {
        this.$message.warning('请先登录')
        this.$router.push({
          path: '/login',
          query: { redirect: this.$route.fullPath }
        })
        return
      }
      
      this.$message.success('收藏状态已更新')
    }
  }
}
</script>

<style scoped lang="scss">
.homestay-list-page {
  background-color: var(--bg-color);
}

/* 面包屑导航 */
.breadcrumb {
  margin-bottom: 20px;
  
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

/* 筛选区域 */
.filter-section {
  padding: 24px;
  margin-bottom: 20px;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-light-color);
}

.filter-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.filter-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16px;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.filter-label {
  width: 80px;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
  padding-top: 4px;
  flex-shrink: 0;
}

.filter-options {
  flex: 1;
}

/* 排序栏 */
.sort-bar {
  padding: 16px 24px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.sort-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.result-count {
  font-size: 14px;
  color: var(--text-secondary);
  
  .count-highlight {
    color: var(--primary-color);
    font-weight: 600;
    font-size: 16px;
  }
}

/* 民宿列表 */
.homestay-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.list-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: var(--box-shadow-hover);
  }
}

.item-image {
  position: relative;
  width: 320px;
  height: 200px;
  flex-shrink: 0;
  border-radius: var(--border-radius);
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
}

.list-item:hover .item-image img {
  transform: scale(1.05);
}

.item-tags {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
  
  .tag {
    padding: 4px 10px;
    font-size: 12px;
    border-radius: 4px;
    font-weight: 500;
    
    &.hot-tag {
      background-color: var(--accent-color);
      color: var(--text-white);
    }
    
    &.host-tag {
      background-color: var(--primary-color);
      color: var(--text-white);
    }
  }
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease;
  
  span {
    font-size: 16px;
  }
  
  &:hover {
    background-color: rgba(255, 107, 107, 0.1);
  }
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.item-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.4;
  
  &:hover {
    color: var(--primary-color);
  }
}

.item-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  
  .rating-value {
    font-size: 14px;
    color: var(--secondary-color);
    font-weight: 500;
  }
  
  .review-count {
    font-size: 12px;
    color: var(--text-light);
  }
}

.item-location {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--text-secondary);
  
  .location-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.item-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feature-tag {
  display: inline-block;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--text-light);
  background-color: var(--bg-light);
  border-radius: 4px;
}

.item-info {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: auto;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-secondary);
  
  span:first-child {
    font-size: 14px;
  }
}

.item-price-section {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  flex-shrink: 0;
  padding: 12px 0;
}

.price-container {
  text-align: right;
}

.current-price {
  font-size: 26px;
  font-weight: bold;
  color: var(--accent-color);
  
  small {
    font-size: 13px;
    color: var(--text-light);
    font-weight: normal;
  }
}

.original-price {
  display: block;
  font-size: 14px;
  color: var(--text-light);
  text-decoration: line-through;
  margin-top: 4px;
}

.book-btn {
  padding: 10px 28px;
  font-size: 14px;
  border-radius: var(--border-radius);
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
  margin-top: 40px;
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1024px) {
  .list-item {
    flex-wrap: wrap;
  }
  
  .item-image {
    width: 100%;
    height: 220px;
  }
  
  .item-content {
    width: 100%;
  }
  
  .item-price-section {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-top: 16px;
    border-top: 1px solid var(--border-light-color);
  }
  
  .price-container {
    text-align: left;
  }
  
  .sort-bar {
    padding: 16px;
    
    .sort-left {
      flex-wrap: wrap;
    }
  }
}

@media screen and (max-width: 768px) {
  .filter-section {
    padding: 16px;
  }
  
  .filter-item {
    flex-direction: column;
    gap: 8px;
  }
  
  .filter-label {
    width: auto;
    padding-top: 0;
  }
  
  .list-item {
    padding: 16px;
    gap: 16px;
  }
  
  .item-image {
    height: 200px;
  }
  
  .item-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .item-title {
    font-size: 16px;
  }
  
  .current-price {
    font-size: 22px;
  }
  
  .sort-bar {
    padding: 12px 16px;
    
    .sort-left {
      width: 100%;
    }
    
    :deep(.el-radio-group) {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      
      .el-radio-button {
        .el-radio-button__inner {
          padding: 8px 12px;
          font-size: 12px;
        }
      }
    }
  }
}

@media screen and (max-width: 480px) {
  .item-image {
    height: 180px;
  }
  
  .item-info {
    gap: 12px;
  }
  
  .info-item {
    font-size: 12px;
  }
}
</style>
