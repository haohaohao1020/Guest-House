<template>
  <div class="homestay-detail-page page-container" v-loading="loading">
    <div class="container">
      <!-- 面包屑导航 -->
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/homestays' }">民宿列表</el-breadcrumb-item>
          <el-breadcrumb-item>{{ homestay.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      
      <!-- 主要内容区域 -->
      <div class="detail-content">
        <!-- 左侧内容 -->
        <div class="main-content">
          <!-- 图片轮播 -->
          <div class="gallery-section card">
            <div class="gallery-main">
              <el-carousel height="400px" :interval="4000">
                <el-carousel-item v-for="(image, index) in homestay.images" :key="index">
                  <img :src="image" :alt="`图片${index + 1}`" class="gallery-image" />
                </el-carousel-item>
              </el-carousel>
            </div>
            <div class="gallery-thumbs">
              <div 
                v-for="(image, index) in homestay.images" 
                :key="index"
                class="thumb-item"
                :class="{ active: currentImageIndex === index }"
                @click="currentImageIndex = index"
              >
                <img :src="image" :alt="`缩略图${index + 1}`" />
              </div>
            </div>
          </div>
          
          <!-- 基本信息 -->
          <div class="info-section card">
            <div class="info-header">
              <h1 class="homestay-name">{{ homestay.name }}</h1>
              <div class="homestay-tags">
                <span v-if="homestay.isHot" class="tag hot-tag">热门推荐</span>
                <span v-if="homestay.hostType === '超赞房东'" class="tag host-tag">超赞房东</span>
                <span 
                  v-for="(tag, index) in homestay.tags" 
                  :key="index"
                  class="tag"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            
            <div class="info-body">
              <!-- 评分和评价 -->
              <div class="rating-section">
                <div class="rating-main">
                  <el-rate 
                    v-model="homestay.rating" 
                    disabled 
                    :max="5"
                    :show-text="false"
                  />
                  <span class="rating-value">{{ homestay.rating }}分</span>
                  <span class="review-count">· {{ homestay.reviews }}条评价</span>
                </div>
              </div>
              
              <!-- 位置 -->
              <div class="location-section">
                <span class="location-icon">📍</span>
                <span class="location-text">{{ homestay.location }}</span>
              </div>
              
              <!-- 房东信息 -->
              <div class="host-section">
                <div class="host-info">
                  <el-avatar :size="40" :src="homestay.hostAvatar">
                    {{ homestay.hostName?.charAt(0) }}
                  </el-avatar>
                  <div class="host-detail">
                    <span class="host-name">{{ homestay.hostName }}</span>
                    <span class="host-type">{{ homestay.hostType }}</span>
                  </div>
                </div>
                <el-button type="primary" plain size="small">
                  联系房东
                </el-button>
              </div>
            </div>
          </div>
          
          <!-- 房型选择 -->
          <div class="room-section card">
            <h3 class="section-title">房型选择</h3>
            <div class="room-list">
              <div 
                v-for="(room, index) in roomTypes" 
                :key="index"
                class="room-item card"
                :class="{ selected: selectedRoomType === index }"
                @click="selectRoomType(index)"
              >
                <div class="room-info">
                  <h4 class="room-name">{{ room.name }}</h4>
                  <div class="room-specs">
                    <span class="spec-item">
                      <span>🛏️</span>
                      {{ room.bedCount }}张床
                    </span>
                    <span class="spec-item">
                      <span>👥</span>
                      可住{{ room.maxGuests }}人
                    </span>
                    <span class="spec-item">
                      <span>📏</span>
                      {{ room.area }}㎡
                    </span>
                  </div>
                  <div class="room-features">
                    <span 
                      v-for="(feature, idx) in room.features" 
                      :key="idx"
                      class="feature-tag"
                    >
                      {{ feature }}
                    </span>
                  </div>
                </div>
                <div class="room-price">
                  <span class="price">¥{{ room.price }}</span>
                  <span class="unit">/晚</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 设施服务 -->
          <div class="facilities-section card">
            <h3 class="section-title">设施服务</h3>
            <div class="facilities-grid">
              <div 
                v-for="(facility, index) in facilitiesList" 
                :key="index"
                class="facility-item"
              >
                <span class="facility-icon">{{ facility.icon }}</span>
                <span class="facility-name">{{ facility.name }}</span>
              </div>
            </div>
          </div>
          
          <!-- 房源描述 -->
          <div class="description-section card">
            <h3 class="section-title">房源描述</h3>
            <div class="description-content">
              <p>{{ homestay.description }}</p>
            </div>
          </div>
          
          <!-- 入住须知 -->
          <div class="rules-section card">
            <h3 class="section-title">入住须知</h3>
            <div class="rules-content">
              <div class="rules-item">
                <h4 class="rules-subtitle">入住时间</h4>
                <p>{{ homestay.checkInTime }}后入住</p>
              </div>
              <div class="rules-item">
                <h4 class="rules-subtitle">退房时间</h4>
                <p>{{ homestay.checkOutTime }}前退房</p>
              </div>
              <div class="rules-item">
                <h4 class="rules-subtitle">房屋守则</h4>
                <ul class="rules-list">
                  <li v-for="(rule, index) in homestay.houseRules" :key="index">
                    {{ rule }}
                  </li>
                </ul>
              </div>
              <div class="rules-item">
                <h4 class="rules-subtitle">取消政策</h4>
                <p>{{ homestay.cancellationPolicy }}</p>
              </div>
            </div>
          </div>
          
          <!-- 用户评价 -->
          <div class="reviews-section card">
            <div class="section-header">
              <h3 class="section-title">用户评价</h3>
              <span class="review-count">{{ reviewPagination.total }}条评价</span>
            </div>
            
            <!-- 评分统计 -->
            <div class="rating-summary">
              <div class="overall-rating">
                <span class="rating-number">{{ homestay.rating }}</span>
                <span class="rating-unit">/5.0</span>
                <el-rate 
                  v-model="homestay.rating" 
                  disabled 
                  :max="5"
                  :show-text="false"
                />
              </div>
              <div class="rating-detail">
                <div class="rating-item">
                  <span class="label">清洁度</span>
                  <div class="bar">
                    <div class="bar-fill" :style="{ width: (cleanlinessRating / 5) * 100 + '%' }"></div>
                  </div>
                  <span class="value">{{ cleanlinessRating }}</span>
                </div>
                <div class="rating-item">
                  <span class="label">沟通</span>
                  <div class="bar">
                    <div class="bar-fill" :style="{ width: (communicationRating / 5) * 100 + '%' }"></div>
                  </div>
                  <span class="value">{{ communicationRating }}</span>
                </div>
                <div class="rating-item">
                  <span class="label">位置</span>
                  <div class="bar">
                    <div class="bar-fill" :style="{ width: (locationRating / 5) * 100 + '%' }"></div>
                  </div>
                  <span class="value">{{ locationRating }}</span>
                </div>
                <div class="rating-item">
                  <span class="label">性价比</span>
                  <div class="bar">
                    <div class="bar-fill" :style="{ width: (valueRating / 5) * 100 + '%' }"></div>
                  </div>
                  <span class="value">{{ valueRating }}</span>
                </div>
              </div>
            </div>
            
            <!-- 评价列表 -->
            <div class="review-list">
              <div 
                v-for="review in reviewList" 
                :key="review.id"
                class="review-item"
              >
                <div class="review-header">
                  <el-avatar :size="48" :src="review.userAvatar">
                    {{ review.userName?.charAt(0) }}
                  </el-avatar>
                  <div class="reviewer-info">
                    <span class="reviewer-name">{{ review.isAnonymous ? '匿名用户' : review.userName }}</span>
                    <span class="review-date">{{ review.createTime }}</span>
                  </div>
                  <el-rate 
                    v-model="review.ratings.overall" 
                    disabled 
                    :max="5"
                    :show-text="false"
                    size="small"
                  />
                </div>
                <div class="review-content">
                  <p>{{ review.content }}</p>
                  <div v-if="review.images && review.images.length > 0" class="review-images">
                    <img 
                      v-for="(img, index) in review.images" 
                      :key="index"
                      :src="img"
                      class="review-image"
                    />
                  </div>
                </div>
                <!-- 房东回复 -->
                <div v-if="review.reply" class="reply-section">
                  <div class="reply-header">
                    <span class="reply-label">房东回复</span>
                    <span class="reply-date">{{ review.reply.createTime }}</span>
                  </div>
                  <p class="reply-content">{{ review.reply.content }}</p>
                </div>
              </div>
            </div>
            
            <!-- 分页 -->
            <div class="review-pagination" v-if="reviewPagination.total > 0">
              <el-pagination
                background
                layout="prev, pager, next"
                :total="reviewPagination.total"
                :page-size="reviewPagination.pageSize"
                :current-page="reviewPagination.page"
                @current-change="handleReviewPageChange"
              />
            </div>
          </div>
        </div>
        
        <!-- 右侧预订栏 -->
        <div class="sidebar">
          <div class="booking-sidebar card sticky">
            <div class="booking-header">
              <div class="price-info">
                <span class="current-price">¥{{ currentPrice }}</span>
                <span class="unit">/晚</span>
                <span v-if="homestay.originalPrice > currentPrice" class="original-price">
                  ¥{{ homestay.originalPrice }}
                </span>
              </div>
              <div class="rating-info">
                <el-rate 
                  v-model="homestay.rating" 
                  disabled 
                  :max="5"
                  :show-text="false"
                  size="small"
                />
                <span class="rating-text">{{ homestay.rating }}分</span>
                <span class="review-count">· {{ homestay.reviews }}条</span>
              </div>
            </div>
            
            <!-- 日期选择 -->
            <div class="date-section">
              <div class="date-label">入住日期</div>
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="入住"
                end-placeholder="退房"
                :format="'yyyy-MM-dd'"
                :value-format="'yyyy-MM-dd'"
                :picker-options="pickerOptions"
                style="width: 100%"
                @change="handleDateChange"
              />
              <div class="nights-info" v-if="nights > 0">
                共 <span class="highlight">{{ nights }}</span> 晚
              </div>
            </div>
            
            <!-- 房客人数 -->
            <div class="guests-section">
              <div class="guests-label">房客人数</div>
              <div class="guests-selector">
                <el-button 
                  :disabled="guestsCount <= 1"
                  @click="guestsCount--"
                >-</el-button>
                <span class="guests-number">{{ guestsCount }}</span>
                <el-button 
                  :disabled="guestsCount >= maxGuests"
                  @click="guestsCount++"
                >+</el-button>
              </div>
              <div class="guests-hint">最多可住{{ maxGuests }}人</div>
            </div>
            
            <!-- 价格明细 -->
            <div class="price-details">
              <h4 class="details-title">费用明细</h4>
              <div class="price-item">
                <span>房费 ({{ nights }}晚)</span>
                <span>¥{{ totalPrice }}</span>
              </div>
              <div class="price-item">
                <span>清洁费</span>
                <span>¥{{ cleaningFee }}</span>
              </div>
              <div class="price-item">
                <span>服务费</span>
                <span>¥{{ serviceFee }}</span>
              </div>
              <div v-if="discount > 0" class="price-item discount">
                <span>优惠折扣</span>
                <span>-¥{{ discount }}</span>
              </div>
              <div class="price-total">
                <span>合计</span>
                <span class="total-price">¥{{ finalTotal }}</span>
              </div>
            </div>
            
            <!-- 预订按钮 -->
            <el-button 
              type="primary" 
              size="large" 
              class="book-button"
              @click="handleBooking"
            >
              立即预订
            </el-button>
            
            <div class="booking-guarantee">
              <div class="guarantee-item">
                <span>🔒</span>
                <span>安全支付</span>
              </div>
              <div class="guarantee-item">
                <span>📝</span>
                <span>免费取消</span>
              </div>
              <div class="guarantee-item">
                <span>☎️</span>
                <span>24小时客服</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { homestayApi } from '@/api'

export default {
  name: 'HomestayDetail',
  data() {
    const today = new Date()
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    
    return {
      // 加载状态
      loading: false,
      // 民宿详情
      homestay: {},
      // 当前图片索引
      currentImageIndex: 0,
      // 选中的房型
      selectedRoomType: 0,
      // 日期范围
      dateRange: [
        today.toISOString().split('T')[0],
        tomorrow.toISOString().split('T')[0]
      ],
      // 房客人数
      guestsCount: 1,
      // 评价列表
      reviewList: [],
      // 评价分页
      reviewPagination: {
        page: 1,
        pageSize: 5,
        total: 0
      },
      // 清洁费
      cleaningFee: 50,
      // 服务费
      serviceFee: 30,
      // 折扣
      discount: 0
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
    },
    // 房型列表
    roomTypes() {
      return [
        {
          name: '标准大床房',
          bedCount: 1,
          maxGuests: 2,
          area: 25,
          price: this.homestay.price || 399,
          features: ['免费WiFi', '空调', '独立卫生间', '24小时热水']
        },
        {
          name: '豪华大床房',
          bedCount: 1,
          maxGuests: 2,
          area: 35,
          price: (this.homestay.price || 399) + 200,
          features: ['免费WiFi', '空调', '独立卫生间', '24小时热水', '浴缸', '阳台']
        },
        {
          name: '家庭双床房',
          bedCount: 2,
          maxGuests: 4,
          area: 40,
          price: (this.homestay.price || 399) + 300,
          features: ['免费WiFi', '空调', '独立卫生间', '24小时热水', '厨房', '洗衣机']
        }
      ]
    },
    // 当前选中房型
    currentRoom() {
      return this.roomTypes[this.selectedRoomType] || this.roomTypes[0]
    },
    // 当前价格
    currentPrice() {
      return this.currentRoom.price
    },
    // 最多可住人数
    maxGuests() {
      return this.currentRoom.maxGuests || this.homestay.maxGuests || 2
    },
    // 入住晚数
    nights() {
      if (this.dateRange && this.dateRange.length === 2) {
        const start = new Date(this.dateRange[0])
        const end = new Date(this.dateRange[1])
        const diff = end.getTime() - start.getTime()
        return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)))
      }
      return 1
    },
    // 房费总价
    totalPrice() {
      return this.currentPrice * this.nights
    },
    // 最终总价
    finalTotal() {
      return this.totalPrice + this.cleaningFee + this.serviceFee - this.discount
    },
    // 评分详情
    cleanlinessRating() {
      return (this.homestay.rating || 4.8) - 0.1
    },
    communicationRating() {
      return (this.homestay.rating || 4.8) + 0.1
    },
    locationRating() {
      return (this.homestay.rating || 4.8) - 0.2
    },
    valueRating() {
      return this.homestay.rating || 4.8
    },
    // 设施列表
    facilitiesList() {
      const facilities = [
        { icon: '📶', name: '免费WiFi' },
        { icon: '❄️', name: '空调' },
        { icon: '📺', name: '电视' },
        { icon: '🚿', name: '独立卫生间' },
        { icon: '🫧', name: '24小时热水' },
        { icon: '🅿️', name: '停车位' },
        { icon: '🍳', name: '厨房' },
        { icon: '🧺', name: '洗衣机' },
        { icon: '🌅', name: '阳台' },
        { icon: '🏊', name: '泳池' },
        { icon: '💪', name: '健身房' },
        { icon: '🍽️', name: '含早餐' }
      ]
      
      // 根据民宿实际设施过滤
      return facilities.filter((f, index) => {
        if (!this.homestay.features) return index < 8
        return this.homestay.features.includes(f.name)
      })
    }
  },
  created() {
    this.fetchHomestayDetail()
  },
  methods: {
    // 获取民宿详情
    async fetchHomestayDetail() {
      this.loading = true
      
      try {
        const id = this.$route.params.id
        const [detailRes, reviewsRes] = await Promise.all([
          homestayApi.getDetail(id),
          homestayApi.getReviews(id, { page: 1, pageSize: this.reviewPagination.pageSize })
        ])
        
        this.homestay = detailRes.data
        this.reviewList = reviewsRes.data.list
        this.reviewPagination.total = reviewsRes.data.total
      } catch (error) {
        console.error('获取民宿详情失败:', error)
        this.$message.error('获取民宿详情失败')
      } finally {
        this.loading = false
      }
    },
    // 选择房型
    selectRoomType(index) {
      this.selectedRoomType = index
      // 重置房客人数
      this.guestsCount = 1
    },
    // 处理日期变化
    handleDateChange() {
      // 日期变化时自动计算价格
    },
    // 评价分页变化
    async handleReviewPageChange(page) {
      this.reviewPagination.page = page
      
      try {
        const id = this.$route.params.id
        const res = await homestayApi.getReviews(id, {
          page: this.reviewPagination.page,
          pageSize: this.reviewPagination.pageSize
        })
        this.reviewList = res.data.list
      } catch (error) {
        console.error('获取评价列表失败:', error)
      }
      
      // 滚动到评价区域
      const reviewSection = document.querySelector('.reviews-section')
      if (reviewSection) {
        reviewSection.scrollIntoView({ behavior: 'smooth' })
      }
    },
    // 处理预订
    handleBooking() {
      // 检查是否登录
      const token = localStorage.getItem('token')
      if (!token) {
        this.$message.warning('请先登录')
        this.$router.push({
          path: '/login',
          query: { redirect: this.$route.fullPath }
        })
        return
      }
      
      // 检查日期
      if (!this.dateRange || this.dateRange.length !== 2) {
        this.$message.warning('请选择入住日期')
        return
      }
      
      // 跳转到预订页面
      this.$router.push({
        path: `/booking/${this.$route.params.id}`,
        query: {
          roomType: this.currentRoom.name,
          checkInDate: this.dateRange[0],
          checkOutDate: this.dateRange[1],
          nights: this.nights,
          guests: this.guestsCount,
          price: this.currentPrice,
          total: this.finalTotal
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.homestay-detail-page {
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

/* 主要内容区域 */
.detail-content {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 图片轮播区域 */
.gallery-section {
  overflow: hidden;
}

.gallery-main {
  width: 100%;
  height: 400px;
  overflow: hidden;
  
  .gallery-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.gallery-thumbs {
  display: flex;
  gap: 8px;
  padding: 12px;
  background-color: var(--bg-light);
  overflow-x: auto;
}

.thumb-item {
  width: 80px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  &:hover {
    border-color: var(--primary-color);
  }
  
  &.active {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(122, 198, 162, 0.3);
  }
}

/* 基本信息区域 */
.info-section {
  padding: 24px;
}

.info-header {
  margin-bottom: 20px;
}

.homestay-name {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.homestay-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  
  .tag {
    display: inline-block;
    padding: 4px 12px;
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
    
    &:not(.hot-tag):not(.host-tag) {
      background-color: var(--primary-light-color);
      color: var(--primary-color);
    }
  }
}

.info-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--border-light-color);
}

.rating-section {
  .rating-main {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .rating-value {
      font-size: 16px;
      color: var(--secondary-color);
      font-weight: 600;
    }
    
    .review-count {
      font-size: 14px;
      color: var(--text-light);
    }
  }
}

.location-section {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  
  .location-icon {
    font-size: 16px;
  }
}

.host-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
}

.host-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.host-detail {
  display: flex;
  flex-direction: column;
  gap: 2px;
  
  .host-name {
    font-size: 15px;
    font-weight: 500;
    color: var(--text-primary);
  }
  
  .host-type {
    font-size: 12px;
    color: var(--primary-color);
  }
}

/* 通用区域标题 */
.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 20px 0;
}

/* 房型选择 */
.room-section {
  padding: 24px;
}

.room-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.room-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid var(--border-light-color);
  
  &:hover {
    border-color: var(--primary-light-color);
  }
  
  &.selected {
    border-color: var(--primary-color);
    background-color: var(--primary-light-color);
  }
}

.room-info {
  flex: 1;
}

.room-name {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-primary);
  margin: 0 0 10px 0;
}

.room-specs {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
  
  .spec-item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: var(--text-secondary);
    
    span:first-child {
      font-size: 14px;
    }
  }
}

.room-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  
  .feature-tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 12px;
    color: var(--text-light);
    background-color: var(--bg-light);
    border-radius: 4px;
  }
}

.room-price {
  text-align: right;
  
  .price {
    font-size: 24px;
    font-weight: bold;
    color: var(--accent-color);
  }
  
  .unit {
    font-size: 13px;
    color: var(--text-light);
  }
}

/* 设施服务 */
.facilities-section {
  padding: 24px;
}

.facilities-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.facility-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: var(--border-radius);
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-light-color);
  }
  
  .facility-icon {
    font-size: 24px;
  }
  
  .facility-name {
    font-size: 14px;
    color: var(--text-secondary);
  }
}

/* 房源描述 */
.description-section {
  padding: 24px;
}

.description-content {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  
  p {
    margin: 0;
  }
}

/* 入住须知 */
.rules-section {
  padding: 24px;
}

.rules-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rules-item {
  .rules-subtitle {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin: 0 0 8px 0;
  }
  
  p {
    font-size: 14px;
    color: var(--text-secondary);
    margin: 0;
    line-height: 1.6;
  }
  
  .rules-list {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      font-size: 14px;
      color: var(--text-secondary);
      padding: 4px 0;
      padding-left: 16px;
      position: relative;
      
      &::before {
        content: '•';
        position: absolute;
        left: 0;
        color: var(--primary-color);
      }
    }
  }
}

/* 用户评价 */
.reviews-section {
  padding: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  .section-title {
    margin: 0;
  }
  
  .review-count {
    font-size: 14px;
    color: var(--text-secondary);
  }
}

.rating-summary {
  display: flex;
  gap: 40px;
  padding: 20px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  margin-bottom: 24px;
}

.overall-rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 120px;
  
  .rating-number {
    font-size: 48px;
    font-weight: bold;
    color: var(--primary-color);
    line-height: 1;
  }
  
  .rating-unit {
    font-size: 14px;
    color: var(--text-light);
    margin-top: 4px;
  }
  
  :deep(.el-rate) {
    margin-top: 8px;
  }
}

.rating-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rating-item {
  display: flex;
  align-items: center;
  gap: 12px;
  
  .label {
    width: 60px;
    font-size: 13px;
    color: var(--text-secondary);
  }
  
  .bar {
    flex: 1;
    height: 8px;
    background-color: var(--border-light-color);
    border-radius: 4px;
    overflow: hidden;
    
    .bar-fill {
      height: 100%;
      background-color: var(--primary-color);
      border-radius: 4px;
      transition: width 0.3s ease;
    }
  }
  
  .value {
    width: 40px;
    text-align: right;
    font-size: 13px;
    color: var(--text-primary);
    font-weight: 500;
  }
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.review-item {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border-light-color);
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.review-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.reviewer-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  
  .reviewer-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
  }
  
  .review-date {
    font-size: 12px;
    color: var(--text-light);
  }
}

.review-content {
  p {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.8;
    margin: 0 0 12px 0;
  }
}

.review-images {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.review-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }
}

/* 房东回复 */
.reply-section {
  margin-top: 12px;
  padding: 12px 16px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  border-left: 3px solid var(--primary-color);
}

.reply-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  
  .reply-label {
    font-size: 13px;
    font-weight: 500;
    color: var(--primary-color);
  }
  
  .reply-date {
    font-size: 12px;
    color: var(--text-light);
  }
}

.reply-content {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

.review-pagination {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

/* 右侧预订栏 */
.sidebar {
  .sticky {
    position: sticky;
    top: 84px;
  }
}

.booking-sidebar {
  padding: 24px;
}

.booking-header {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-light-color);
}

.price-info {
  margin-bottom: 8px;
  
  .current-price {
    font-size: 28px;
    font-weight: bold;
    color: var(--accent-color);
  }
  
  .unit {
    font-size: 14px;
    color: var(--text-light);
  }
  
  .original-price {
    font-size: 16px;
    color: var(--text-light);
    text-decoration: line-through;
    margin-left: 8px;
  }
}

.rating-info {
  display: flex;
  align-items: center;
  gap: 8px;
  
  .rating-text {
    font-size: 14px;
    color: var(--secondary-color);
    font-weight: 500;
  }
  
  .review-count {
    font-size: 12px;
    color: var(--text-light);
  }
}

/* 日期选择 */
.date-section {
  margin-bottom: 20px;
  
  .date-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 10px;
  }
  
  .nights-info {
    margin-top: 10px;
    font-size: 13px;
    color: var(--text-secondary);
    
    .highlight {
      color: var(--primary-color);
      font-weight: 500;
    }
  }
}

/* 房客人数 */
.guests-section {
  margin-bottom: 20px;
  
  .guests-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 10px;
  }
}

.guests-selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  
  .el-button {
    width: 32px;
    height: 32px;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .guests-number {
    font-size: 18px;
    font-weight: 500;
    color: var(--text-primary);
  }
}

.guests-hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-light);
}

/* 价格明细 */
.price-details {
  margin-bottom: 24px;
  padding: 16px;
  background-color: var(--bg-light);
  border-radius: var(--border-radius);
  
  .details-title {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin: 0 0 16px 0;
  }
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 12px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &.discount {
    color: var(--accent-color);
  }
}

.price-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-light-color);
  
  span:first-child {
    font-size: 15px;
    font-weight: 500;
    color: var(--text-primary);
  }
  
  .total-price {
    font-size: 22px;
    font-weight: bold;
    color: var(--accent-color);
  }
}

/* 预订按钮 */
.book-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  border-radius: var(--border-radius);
  margin-bottom: 20px;
}

/* 预订保障 */
.booking-guarantee {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.guarantee-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  
  span:first-child {
    font-size: 14px;
  }
}

/* ==================== 响应式适配 ==================== */
@media screen and (max-width: 1200px) {
  .detail-content {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    order: -1;
    
    .sticky {
      position: static;
    }
  }
}

@media screen and (max-width: 768px) {
  .gallery-main {
    height: 280px;
  }
  
  .facilities-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  
  .rating-summary {
    flex-direction: column;
    gap: 20px;
  }
  
  .overall-rating {
    flex-direction: row;
    gap: 20px;
    min-width: auto;
  }
  
  .room-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .room-price {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .info-body {
    .host-section {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
  }
}

@media screen and (max-width: 480px) {
  .gallery-main {
    height: 220px;
  }
  
  .gallery-thumbs {
    padding: 8px;
    
    .thumb-item {
      width: 60px;
      height: 45px;
    }
  }
  
  .facilities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .homestay-name {
    font-size: 20px;
  }
}
</style>
